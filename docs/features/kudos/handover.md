# kudos: handover

Branch `design/kudos` · brief: [brief.md](brief.md)

## Summary

Kudos lets team members thank a colleague in public. It is a working prototype with a list of the team's kudos, a Give Kudos form (choose a teammate, write a message) and a page for each kudos showing the message and who cheered. The data is fake: kudos and cheers are not stored by a real service yet.

## Screens

### `/app/kudos`

On this branch's preview (or the app run locally), sign in and open `/app/kudos`.

![/app/kudos](handover/1-app-kudos.png)

### `/app/kudos/kudos-1`

On this branch's preview (or the app run locally), sign in and open `/app/kudos/kudos-1`.

![/app/kudos/kudos-1](handover/2-app-kudos-kudos-1.png)

## Decisions

- A kudos opens on its own full page, not in a drawer, because people link to a kudos.
- The drawer (option B) and a pop-up (option C) were also tried. They are still in the prototype as switchable options, with the full page (option A) shown by default. Engineering should build the full page only; the other two are not to be shipped.
- The drawer is saved as the version "v2 drawer". The full page is saved as "v1 page" and was restored afterwards.
- Cheers are the only reaction.

## Engineering tasks

From `apps/react-vite/prototype/ledger.json`; the `ledger` check stays red until each is done (the harden skill walks them).

- [ ] Build POST /kudos returning takes { toId, message }, returns Kudos from the signed-in user. Replaces the stand-in `apps/react-vite/prototype/fakes/kudos/create-kudos.ts`, used by `/app/kudos`. Kudos have no table or API yet.
- [ ] Build GET /kudos returning { data: Kudos[] newest first, meta: { page, total, totalPages } }, 10 per page, own team only. Replaces the stand-in `apps/react-vite/prototype/fakes/kudos/get-kudos-list.ts`, used by `/app/kudos`. Kudos have no table or API yet.
- [ ] Build GET /kudos-recipients returning { data: KudosPerson[] }, the team without the signed-in user. Replaces the stand-in `apps/react-vite/prototype/fakes/kudos/get-kudos-recipients.ts`, used by `/app/kudos`. The prototype team has no teammates to thank. The real GET /users may be enough instead.
- [ ] Build GET /kudos/:kudosId returning { data: Kudos & { cheers: Cheer[] oldest first } }, 404 when it is not the team's. Replaces the stand-in `apps/react-vite/prototype/fakes/kudos/get-kudos.ts`, used by `/app/kudos/:kudosId`. Kudos and cheers have no table or API yet.

## Proposed contracts

In `apps/react-vite/src/types`; the fakes are typed against them.

### POST /kudos

```
takes { toId, message }, returns Kudos from the signed-in user
```

### GET /kudos

```
{ data: Kudos[] newest first, meta: { page, total, totalPages } }, 10 per page, own team only
```

### GET /kudos-recipients

```
{ data: KudosPerson[] }, the team without the signed-in user
```

### GET /kudos/:kudosId

```
{ data: Kudos & { cheers: Cheer[] oldest first } }, 404 when it is not the team's
```

## Open questions

- How does someone cheer a kudos? The prototype shows cheer counts and who cheered, but has no control for adding or removing a cheer.
- Do managers need anything beyond browsing the same list as everyone else? Managers not seeing thanks is part of the problem, and no manager-specific view was designed.

## Not designed

- Reactions other than cheers.
- Notifications.
- Leaderboards.
- Adding or removing a cheer.
