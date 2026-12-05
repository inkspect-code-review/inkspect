// Standalone documentation example. The session has already been authenticated.
export function registerProfile(app, fetch) {
  function requireUser(req, res, next) {
    if (!req.session?.userId) return res.sendStatus(401);
    next();
  }

  async function loadProfile(req, res) {
    const url = new URL("https://profiles.example.invalid/profile");
    url.searchParams.set("userId", req.session.userId);
    const response = await fetch(url, { signal: AbortSignal.timeout(3000) });
    return res.sendStatus(response.status);
  }

  app.get("/profile", requireUser, loadProfile);
}
