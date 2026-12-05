# Changelog

Record every code, fix, documentation, configuration, test and maintenance change
under `Unreleased` with its actual date. Use Added/Changed/Fixed/Removed sections
as appropriate. The package's `0.1.0` version is not a claim of a tagged release.

## Unreleased

### 2026-12-05

#### Added

- Add a standalone profile route example for a conversation about review feedback, including the follow-up timeout.

### 2026-11-26

#### Changed

- Document the startup order and how to test installer changes in the README.

- Move detailed Compose configuration, alternate builds and upgrades into the installation guide.

### 2026-11-22

#### Changed

- Update the pinned API and dashboard to include account preferences, device management and invitation controls.

### 2026-11-21

#### Changed

- Document the Check run webhook subscription for GitHub re-runs.

### 2026-11-05

#### Changed

- Document the Checks permission for GitHub App review results.

### 2026-11-04

#### Added

- Optional Inkspect provider setup for all instance AI operations using a Cloud API key (2026-11-04).

- Agent-assisted installation prompt and a step-by-step guide covering GitHub App,
  HTTPS, email, Pubb realtime, model access and verification.

- Initial self-hosted installer and distribution source snapshot with independent setup and automated checks.
- MIT license, contribution and community guidelines, security/support policies,
  issue forms, a pull-request checklist and dependency-update configuration.
- Pull-request title validation matching the review engine's commit notation.

#### Fixed

- Update the pinned checkout action to v7.0.1 (Node.js 24) to remove the
  deprecated Node.js 20 action-runtime warning in distribution CI.

- Expose Pubb settings in the distribution environment template and pass the public
  app key into the UI build while keeping the app secret in server runtime only.

#### Changed

- Replace the host Python installer and duplicated source bundles with pinned
  Docker Compose source builds, containerized setup and automatic worker activation.
- Add existing-checkout and SSH-agent build options, private configuration volume,
  generated instance secrets, and Docker-only installation/verification instructions.
- Rename the project README to Inkspect Code Review and simplify its license text.

- Standardized the initial commit subject and future commit/PR titles as
  `type(scope): short imperative description` (maximum 72 characters).
- Included the approved MIT license and contribution documentation in packaged
  source artifacts; removed the provisional license marker.
