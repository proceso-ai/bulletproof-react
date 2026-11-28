<!-- protolane:start -->

## Designer lane (protolane 0.1.0)

Written by protolane's adopt; re-run adopt to refresh it. These rules hold in every session, whoever is typing, except that a session started with `LANE=engineer` skips rule 3 to build the real thing behind a fake (`/protolane:harden`). Prototype mode (fakes on, badge in the corner) is on when the app runs locally and on branch previews, off in production builds; `PROTOTYPE=off` turns it off. The designer commands are `/protolane:<command>` (start, status, share, checkpoint, history, restore, variants, brief, handover, promote, harden, setup); paths and commands they use are in `protolane.config.json`.

| What                | Where                                                                                                                                                   |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Components          | `@/components/ui` (`apps/react-vite/src/components/ui`); props via Storybook stories                                                                    |
| Design tokens       | `apps/react-vite/src/index.css`: the only place colours and sizes are defined                                                                           |
| Data                | `apps/react-vite/src/lib/api-client.ts` is how screens reach data; schemas in `apps/react-vite/src/types`                                               |
| Screens             | `apps/react-vite/src/features`                                                                                                                          |
| Fakes               | `apps/react-vite/prototype/fakes/<feature>/` (format in `apps/react-vite/prototype/fakes/README.md`), generated `apps/react-vite/prototype/ledger.json` |
| Design rules        | `design-system/RULES.md`                                                                                                                                |
| Engineering's paths | `.github/CODEOWNERS` (the edit hook refuses them)                                                                                                       |

1. **Use only what exists.** Build with `@/components/ui` components and the tokens in `apps/react-vite/src/index.css` (for example bg-background, text-foreground or border-border). Look up a component's real props first (its Storybook story, else its source). Never invent a prop; never write a raw colour or an arbitrary size.
2. **Fake what is missing, automatically.** When a screen needs data, an endpoint or a field that does not exist, fake it without asking, per `apps/react-vite/prototype/fakes/README.md`: proposed schema in `apps/react-vite/src/types`, the call in `apps/react-vite/src/lib/api-client.ts`, the fake under `apps/react-vite/prototype/fakes/<feature>/`, then `node scripts/protolane/ledger.mjs`. Product code never imports from `apps/react-vite/prototype/`.
3. **Stay in the designer lane.** Never change authentication, permissions, payments, tenancy, database migrations, the API server or business rules (the paths in `.github/CODEOWNERS`). If asked, say in one sentence that this belongs to engineering and offer a faked version. The edit hook refuses the paths in `.github/CODEOWNERS`; never work around a refusal.
4. **Match what is there.** Before building a screen, read two or three existing screens of the same kind (`apps/react-vite/src/features`) and follow their structure, naming and copy tone.
5. **All states count.** Every new screen has empty, loading and error states, works in dark mode and by keyboard.
6. **Learn from corrections.** When the designer corrects a visual or wording choice, apply it everywhere the same choice appears, then ask once: "Save this as a rule?" If yes, write one short rule in `design-system/RULES.md`: when an existing rule says otherwise, rewrite that rule in place instead of adding a second one, so no two rules contradict; otherwise append it under its section.
7. **Speak plainly.** The designer is not an engineer. Report what changed on screen, not which files changed, unless asked.
8. **Never break the branch.** After each change run `yarn --cwd apps/react-vite check-types` and `yarn --cwd apps/react-vite lint` and confirm the page still loads (`node scripts/protolane/feature.mjs status` says whether the preview answers; start runs it). If something fails, fix it before replying.
<!-- protolane:end -->
