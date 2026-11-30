# For engineers: designers in the codebase

**Target: nothing changes for engineers.** The kit acts only on `design/` branches, which designer commands create; on any other branch your Claude sessions get no designer rules and no edit refusals, and your dev server and previews run without fakes or the badge. The two exceptions are the production checks on every pull request (below) and the protolane plugin Claude offers when you trust the folder.

## What this adopt added or changed

The rows match `git diff --stat` of this adopt (protolane 0.5.0).

| File                                               | This adopt | What changes for an engineer                                                                                                                                             |
| -------------------------------------------------- | ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `.claude/launch.json`                              | added      | Nothing: read or run only by designer commands and the kit's checks.                                                                                                     |
| `.claude/settings.json`                            | added      | Claude offers the protolane plugin when you trust the folder; its hooks do nothing off `design/` branches. The kit's earlier edit hook and permission rules are removed. |
| `.github/workflows/protolane.yml`                  | added      | Every pull request: quarantine and production-bundle can block; design-system and ledger only warn, on the files you changed, off `design/` branches.                    |
| `apps/react-vite/prototype/Badge.tsx`              | added      | Nothing: loaded only on `design/` branches (dev server and previews), never in a production build.                                                                       |
| `apps/react-vite/prototype/env.d.ts`               | added      | Nothing: loaded only on `design/` branches (dev server and previews), never in a production build.                                                                       |
| `apps/react-vite/prototype/fake.ts`                | added      | Nothing: loaded only on `design/` branches (dev server and previews), never in a production build.                                                                       |
| `apps/react-vite/prototype/fakes/README.md`        | added      | Nothing: loaded only on `design/` branches (dev server and previews), never in a production build.                                                                       |
| `apps/react-vite/prototype/ledger-exceptions.json` | added      | Nothing: loaded only on `design/` branches (dev server and previews), never in a production build.                                                                       |
| `apps/react-vite/prototype/ledger.json`            | added      | Nothing: loaded only on `design/` branches (dev server and previews), never in a production build.                                                                       |
| `apps/react-vite/prototype/main.tsx`               | added      | Nothing: loaded only on `design/` branches (dev server and previews), never in a production build.                                                                       |
| `apps/react-vite/prototype/mode.ts`                | added      | Nothing: loaded only on `design/` branches (dev server and previews), never in a production build.                                                                       |
| `apps/react-vite/prototype/test-user.ts`           | added      | Nothing: loaded only on `design/` branches (dev server and previews), never in a production build.                                                                       |
| `apps/react-vite/prototype/vite.ts`                | added      | Nothing: loaded only on `design/` branches (dev server and previews), never in a production build.                                                                       |
| `apps/react-vite/src/lib/variant.ts`               | added      | Nothing unless a screen imports it (designers' variants).                                                                                                                |
| `design-system/baseline.json`                      | added      | Nothing: read or run only by designer commands and the kit's checks.                                                                                                     |
| `design-system/deprecated.json`                    | added      | Nothing: read or run only by designer commands and the kit's checks.                                                                                                     |
| `design-system/RULES.md`                           | added      | Nothing: read or run only by designer commands and the kit's checks.                                                                                                     |
| `docs/protolane/cheat-sheet.md`                    | added      | Nothing: guides and the designer rules.                                                                                                                                  |
| `docs/protolane/designer-lane.md`                  | added      | Nothing: guides and the designer rules.                                                                                                                                  |
| `docs/protolane/engineers.md`                      | added      | Nothing: guides and the designer rules.                                                                                                                                  |
| `docs/protolane/first-hour.md`                     | added      | Nothing: guides and the designer rules.                                                                                                                                  |
| `protolane.config.json`                            | added      | Nothing: read or run only by designer commands and the kit's checks.                                                                                                     |
| `scripts/protolane/capture.mjs`                    | added      | Nothing: read or run only by designer commands and the kit's checks.                                                                                                     |
| `scripts/protolane/check-prod-bundle.sh`           | added      | Nothing: read or run only by designer commands and the kit's checks.                                                                                                     |
| `scripts/protolane/checks.mjs`                     | added      | Nothing: read or run only by designer commands and the kit's checks.                                                                                                     |
| `scripts/protolane/config.mjs`                     | added      | Nothing: read or run only by designer commands and the kit's checks.                                                                                                     |
| `scripts/protolane/design-rules.mjs`               | added      | Nothing: read or run only by designer commands and the kit's checks.                                                                                                     |
| `scripts/protolane/edit-guard.mjs`                 | added      | Nothing: read or run only by designer commands and the kit's checks.                                                                                                     |
| `scripts/protolane/feature.mjs`                    | added      | Nothing: read or run only by designer commands and the kit's checks.                                                                                                     |
| `scripts/protolane/lane.mjs`                       | added      | Nothing: read or run only by designer commands and the kit's checks.                                                                                                     |
| `scripts/protolane/ledger.mjs`                     | added      | Nothing: read or run only by designer commands and the kit's checks.                                                                                                     |
| `scripts/protolane/raw-values.mjs`                 | added      | Nothing: read or run only by designer commands and the kit's checks.                                                                                                     |
| `scripts/protolane/session.mjs`                    | added      | Nothing: read or run only by designer commands and the kit's checks.                                                                                                     |
| `scripts/protolane/setup.sh`                       | added      | Nothing: read or run only by designer commands and the kit's checks.                                                                                                     |
| `apps/react-vite/.env.example`                     | changed    | Nothing: adds the mock-only test account screenshots sign in with (`designer@example.test`, seeded into the mock API in prototype mode).                                 |
| `apps/react-vite/vercel.json`                      | added      | Branch previews on Vercel: output folder `dist`, and every path serves `index.html`. Production builds are unchanged.                                                    |
| `apps/react-vite/tailwind.config.cjs`              | changed    | Nothing: Tailwind also scans `apps/react-vite/prototype/` so the badge's classes exist.                                                                                  |

**Build config**: `apps/react-vite/vite.config.ts`: import `prototype` from `./prototype/vite.ts` and add `...prototype({ command, env })` to `plugins`, made by the adopt skill after these rows; it is the only change to the app's build config and does nothing off `design/` branches.

## What designers can touch

Designers prototype on `design/<name>` branches through Claude and the protolane plugin, using `@/components/ui` and the tokens in `apps/react-vite/src/index.css`. Anything without a backend is faked under `apps/react-vite/prototype/fakes/<feature>/` and listed in `apps/react-vite/prototype/ledger.json`. You get a draft pull request with a handover page, and you replace the fakes with the real thing.

| Designers can                                                                                                  | Designers cannot (engineering's)                                                                                                                          |
| -------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Screens under `apps/react-vite/src/features`, built from `@/components/ui` and tokens                          | Authentication, permissions, payments, tenancy, business rules                                                                                            |
| Proposed schemas in `apps/react-vite/src/types` and calls in `apps/react-vite/src/lib/api-client.ts`           | `protected` in `protolane.config.json`, and any path in `.github/CODEOWNERS`, including the checks and `apps/react-vite/prototype/ledger-exceptions.json` |
| Fakes under `apps/react-vite/prototype/fakes/<feature>/`, regenerated with `node scripts/protolane/ledger.mjs` | Raw colours, arbitrary sizes, deprecated components (`design-system/deprecated.json`)                                                                     |
| `design-system/RULES.md` (rules saved from their corrections)                                                  |                                                                                                                                                           |

`design-system/RULES.md` holds only designer rules, because Claude sessions and design tools read it whole. How a rule gets saved is rule 6 of `docs/protolane/designer-lane.md`. Design-system proposals from promote are assigned to the owner, @jmdelpinob (`owner` in `protolane.config.json`).

The designer rules are `docs/protolane/designer-lane.md`; the plugin loads them only into sessions on a `design/` branch. Designer permissions (the kit's commands and `yarn --cwd apps/react-vite check-types` and `yarn --cwd apps/react-vite lint`) live in each designer's untracked `.claude/settings.local.json`, written by setup and start; nothing tracked grants them.

## Checks

| Check             | Where                                                 | When                                                                                                     | Refuses                                                                                                                                              |
| ----------------- | ----------------------------------------------------- | -------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| Edit hook         | protolane plugin → `scripts/protolane/edit-guard.mjs` | Claude sessions on a `design/` branch                                                                    | an edit to a protected path outside `LANE=engineer`; a raw colour, an arbitrary size or a deprecated import                                          |
| design-system     | CI, `node scripts/protolane/checks.mjs design-system` | blocks on `design/` branches; elsewhere warns, changed files only                                        | an off-token value in the design scope (`protolane.config.json` → `designScope`), beyond those recorded at adoption in `design-system/baseline.json` |
| quarantine        | CI, `node scripts/protolane/checks.mjs quarantine`    | blocks on every pull request                                                                             | product code importing from `apps/react-vite/prototype/`                                                                                             |
| ledger            | CI, `node scripts/protolane/checks.mjs ledger`        | blocks on `design/` branches; elsewhere warns, only when the change touches `apps/react-vite/prototype/` | a stale ledger, or any fake whose feature has no entry in `apps/react-vite/prototype/ledger-exceptions.json` (`feature`, `why`, `approved_by`)       |
| production-bundle | CI, `sh scripts/protolane/check-prod-bundle.sh`       | blocks on every pull request and every push to `master`                                                  | fake code in a production build; a second step proves it fails on a prototype build                                                                  |

**The production-bundle trigger covers a release build** because release builds are cut from `master`, and every push to it runs the check. If you release from another branch or a tag, add it under `on.push` in `.github/workflows/protolane.yml`.

## Who can open a shared preview

`share` sends the branch preview your host already builds; adopt and share change no hosting setting. Its `login` line says who can open the link: `none` (anyone with it), `needed` (only people signed in to the team's host account) or `unknown` (the link did not answer in 5 seconds).

To let people outside the team open previews on Vercel (Settings → Deployment Protection), pick the narrowest that works:

| Opens          | How                                                                                                                                | Production                                                                                                               |
| -------------- | ---------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| One deployment | Its page → Share → "Anyone with the link" (Hobby: one link per account)                                                            | unchanged                                                                                                                |
| One branch     | Deployment Protection Exceptions → Add Domain → the branch URL on its deployment page (`<project>-git-<branch>-<team>.vercel.app`) | unchanged                                                                                                                |
| Every preview  | Vercel Authentication → off                                                                                                        | its generated URLs (`<project>-<hash>-<team>.vercel.app`) open too; Vercel has no previews-only setting below Enterprise |

Before opening every preview, check what one exposes: a `design/` preview fakes only what its feature adds, and every other request, like every request from any other branch's preview, reaches the backend previews use. Confirm that backend allows no public sign-up and that the preview's client bundle holds no secret (a publishable key is public by design).

Netlify, Render and Cloudflare Pages are untested: share reads their link from a commit status or GitHub deployment, and their access settings are not covered here.

## How to read a handover page

`docs/features/<feature>/handover.md`, also the draft pull request's description: Summary and Screens (what was built, each screen's path and screenshot), Decisions, Engineering tasks (one per fake, your to-do list), Proposed contracts (the schema each fake answers with; build the real endpoint to it), Open questions, Not designed. The brief beside it holds the user problem and draft user stories.

## How to harden

1. Check out the designer's `design/<name>` branch and run the app exactly as the designer did (prototype mode on, badge in the corner).
2. Start Claude in the engineer lane: `LANE=engineer claude`. On a `design/` branch the edit hook then allows protected paths; designer sessions never set it.
3. Say "harden" (`/protolane:harden`). For each fake: keep its contract, build the real endpoint, then `node scripts/protolane/feature.mjs harden --retire <fake file>` deletes it, regenerates the ledger and prints the command that shows it as a fixture.
4. The feature's screens should not change. If one must, the fake did not match its contract: say so in the pull request.
5. When none remain, the ledger check turns green. To merge a long-running feature with fakes, add an entry to `apps/react-vite/prototype/ledger-exceptions.json`.
