import assert from "node:assert/strict";
import { test } from "node:test";
import { registerProfile } from "./profile.mjs";

function profileRoute() {
  let handlers;
  const calls = [];
  const app = {
    get(path, ...chain) {
      assert.equal(path, "/profile");
      handlers = chain;
    },
  };
  registerProfile(app, async (url, options) => {
    calls.push({ url, options });
    return { status: 200 };
  });
  return {
    calls,
    async request(session) {
      const [guard, handler] = handlers;
      const req = { session };
      let status;
      let next;
      const res = { sendStatus(value) { status = value; } };
      guard(req, res, () => { next = handler(req, res); });
      await next;
      return status;
    },
  };
}

test("a missing user ID stops the request before the upstream call", async () => {
  const route = profileRoute();
  assert.equal(await route.request({}), 401);
  assert.equal(route.calls.length, 0);
});

test("a valid session sends its user ID to the upstream service", async () => {
  const route = profileRoute();
  assert.equal(await route.request({ userId: "demo-user" }), 200);
  assert.equal(route.calls[0].url.searchParams.get("userId"), "demo-user");
});

test("the upstream call receives a three-second deadline", async (t) => {
  const { signal } = new AbortController();
  const timeout = t.mock.method(AbortSignal, "timeout", () => signal);
  const route = profileRoute();
  await route.request({ userId: "demo-user" });
  assert.equal(timeout.mock.callCount(), 1);
  assert.deepEqual(timeout.mock.calls[0].arguments, [3000]);
  assert.equal(route.calls[0].options.signal, signal);
});
