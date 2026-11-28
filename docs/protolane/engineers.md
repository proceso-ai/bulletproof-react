# For engineers: designers in the codebase

Designers prototype on `feature/<name>` branches through Claude and the protolane plugin, using `@/components/ui` and the tokens in `apps/react-vite/src/index.css`. Anything without a backend is faked under `apps/react-vite/prototype/fakes/<feature>/` and listed in `apps/react-vite/prototype/ledger.json`. You get a draft pull request with a handover page, and you replace the fakes with the real thing.

## What designers can touch

| Designers can                                                                                                  | Designers cannot (engineering's)                                                                               |
| -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| Screens under `apps/react-vite/src/features`, built from `@/components/ui` and tokens                          | Authentication, permissions, payments, tenancy, business rules                                                 |
| Proposed schemas in `apps/react-vite/src/types` and calls in `apps/react-vite/src/lib/api-client.ts`           | The paths in `.github/CODEOWNERS`, including the checks and `apps/react-vite/prototype/ledger-exceptions.json` |
| Fakes under `apps/react-vite/prototype/fakes/<feature>/`, regenerated with `node scripts/protolane/ledger.mjs` | Raw colours, arbitrary sizes, deprecated components (`design-system/deprecated.json`)                          |
| `design-system/RULES.md` (rules saved from their corrections)                                                  |                                                                                                                |

What enforces it:

| Check             | Where                                                        | Refuses                                                                                                                                                       |
| ----------------- | ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Edit hook         | `.claude/settings.json` → `scripts/protolane/edit-guard.mjs` | an edit to a CODEOWNERS path outside `LANE=engineer`; a raw colour, an arbitrary size or a deprecated import                                                  |
| design-system     | CI, `node scripts/protolane/checks.mjs design-system`        | an off-token value anywhere in the design scope (`protolane.config.json` → `designScope`), beyond those recorded at adoption in `design-system/baseline.json` |
| quarantine        | CI, `node scripts/protolane/checks.mjs quarantine`           | product code importing from `apps/react-vite/prototype/`                                                                                                      |
| ledger            | CI, `node scripts/protolane/checks.mjs ledger`               | a stale ledger, or any fake whose feature has no entry in `apps/react-vite/prototype/ledger-exceptions.json` (`feature`, `why`, `approved_by`)                |
| production-bundle | CI, `sh scripts/protolane/check-prod-bundle.sh`              | fake code in a production build; a second step proves it fails on a prototype build                                                                           |

## How to read a handover page

`docs/features/<feature>/handover.md`, also the draft pull request's description: Summary and Screens (what was built, each screen's path and screenshot), Decisions, Engineering tasks (one per fake, your to-do list), Proposed contracts (the schema each fake answers with; build the real endpoint to it), Open questions, Not designed. The brief beside it holds the user problem and draft user stories.

## How to harden

1. Check out the branch and run the app exactly as the designer did (prototype mode on, badge in the corner).
2. Start Claude in the engineer lane: `LANE=engineer claude`. Designer sessions never set it.
3. Say "harden" (`/protolane:harden`). For each fake: keep its contract, build the real endpoint, then `node scripts/protolane/feature.mjs harden --retire <fake file>` deletes it, regenerates the ledger and prints the command that shows it as a fixture.
4. The feature's screens should not change. If one must, the fake did not match its contract: say so in the pull request.
5. When none remain, the ledger check turns green. To merge a long-running feature with fakes, add an entry to `apps/react-vite/prototype/ledger-exceptions.json`.
