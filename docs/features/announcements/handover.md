# announcements: handover

Branch `feature/announcements` · brief: [brief.md](brief.md)

## Summary

Announcements gives team leads one place for updates. The prototype covers reading them: a side-menu entry, a list, and a drawer that shows one announcement. It runs on 14 invented announcements. Posting and pinning are not built. The version handed over is **v1 drawer**.

- Type, lint and theme-colour checks passed on this version.
- A temporary automated test, run on the wider v2 drawer, showed that View opens the message, Esc closes it and focus returns to View. v1 differs in drawer width. No visual check in a browser is recorded.
- The screenshots do not show the feature: the screenshot tool does not sign in to this app.
- No shared preview link yet: the first attempt timed out.
- This work builds on the `chore/adopt-protolane` branch. Until that is merged, a pull request to the main branch also contains the kit setup.
- Kit and setup problems met on the way: starting from a non-main branch left the unsaved brief behind, and tests failed during setup under the local Node version because browser storage was unavailable.

## Screens

### `/app/announcements`

On this branch's preview (or the app run locally), sign in and open `/app/announcements`.

![/app/announcements](handover/1-app-announcements.png)

### `/app/discussions`

On this branch's preview (or the app run locally), sign in and open `/app/discussions`.

![/app/discussions](handover/2-app-discussions.png)

## Decisions

- Announcements has its own side-menu entry and list, laid out like Discussions.
- The table shows Title, Author, Audience, Published At (named to match Created At) and Pinned.
- Pinned announcements come first, then newest, 10 per page. Proposed during the build and not explicitly confirmed.
- Titles are bold and pinned ones carry a small Pinned label. This is now a design rule, and Discussions titles are bold to match.
- An announcement opens in a drawer, chosen over its own page and a dialog, because people read an announcement and go back to the list. The separate page was removed, so a single announcement has no link of its own.
- The narrower drawer (v1) was restored after trying a wider one (v2, still saved), because the wide one left too much empty space.
- Comments are left out until the question below is answered.

## Engineering tasks

From `apps/react-vite/prototype/ledger.json`; the `ledger` check stays red until each is done (the harden skill walks them).

- [ ] Build GET /announcements/:announcementId returning { data: Announcement }, 404 { message } when it does not exist; Announcement as in GET /announcements. Replaces the stand-in `apps/react-vite/prototype/fakes/announcements/get-announcement.ts`, used by `/app/announcements`. Announcements have no table or API yet.
- [ ] Build GET /announcements returning { data: Announcement[]; meta: { page, total, totalPages } }, 10 per page, pinned first, then newest; Announcement { id; createdAt; publishedAt; title; body: markdown; pinned: boolean; team: { id, name } | null (null = everyone); author: { id, firstName, lastName } }. Replaces the stand-in `apps/react-vite/prototype/fakes/announcements/list-announcements.ts`, used by `/app/announcements`. Announcements have no table or API yet.

## Proposed contracts

In `apps/react-vite/src/types`; the fakes are typed against them.

### GET /announcements/:announcementId

```
{ data: Announcement }, 404 { message } when it does not exist; Announcement as in GET /announcements
```

### GET /announcements

```
{ data: Announcement[]; meta: { page, total, totalPages } }, 10 per page, pinned first, then newest; Announcement { id; createdAt; publishedAt; title; body: markdown; pinned: boolean; team: { id, name } | null (null = everyone); author: { id, firstName, lastName } }
```

## Open questions

- Can members comment on an announcement?
- Who sees what? The list currently shows every team's announcements.
- Is the team name enough for "who it went to", or do leads need the list of people?
- Who may post and pin?
- Does an announcement need its own link?
- Should the Pinned column go, now that the label sits beside the title?
- The design rule says records open on their own page. Should it allow a drawer for announcements, or should every record use one?

## Not designed

- Email or push notifications (out of scope).
- Scheduling (out of scope).
- Posting, editing, deleting and pinning. The goal of posting to a team or everyone is not met yet.
- Comments.
- A list of the people an announcement went to.
- Dark mode: shared parts of the app use light colours and no dark mode switch was found.
