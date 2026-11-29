# polls: handover

Branch `feature/polls` · brief: [brief.md](brief.md)

## Summary

Polls is for team leads who decide things today by counting replies in a discussion. The prototype covers reading polls: a Polls entry in the menu, a list showing each question, its author, closing date, vote total and an "Open" marker, and a results view with votes and percentages per option. All poll data is fake.

Creating a poll and voting are not built or designed yet, so the goal of asking a quick poll with a few options and a closing date is only shown through ready-made examples.

The screenshots on this page may show the sign-in page instead of Polls, because the kit cannot sign in to this app yet. Sign in and open each screen to see it.

## Screens

### `/app/polls`

On this branch's preview (or the app run locally), sign in and open `/app/polls`.

![/app/polls](handover/1-app-polls.png)

### `/app/polls/poll-13`

On this branch's preview (or the app run locally), sign in and open `/app/polls/poll-13`.

![/app/polls/poll-13](handover/2-app-polls-poll-13.png)

## Decisions

- "View" opens a poll on its own page. This is the "v1 page" version, restored after the "v2 drawer" version was saved. The reason was not recorded.
- Two other ways of opening a poll are still in the prototype for comparison: a side drawer (add `?variant=b` to the list's address) and a pop-up window (`?variant=c`). They are not the chosen design.
- Anonymous voting and notifications are left out, as asked in the brief. No reason was recorded.

## Engineering tasks

From `apps/react-vite/prototype/ledger.json`; the `ledger` check stays red until each is done (the harden skill walks them).

- [ ] Build GET /api/polls/:pollId returning { data: Poll } with the same Poll as GET /api/polls; 404 when there is no such poll. Replaces the stand-in `apps/react-vite/prototype/fakes/polls/get-poll.ts`, used by `/app/polls/:pollId`. Polls have no table or API yet.
- [ ] Build GET /api/polls returning { data: Poll[] (newest first, 10 per page); meta: { page, total, totalPages } } where Poll { id; createdAt: ms; question; closesAt: ms; author: { id, firstName, lastName }; options: { id, label, votes: integer }[] }. Replaces the stand-in `apps/react-vite/prototype/fakes/polls/get-polls.ts`, used by `/app/polls`. Polls have no table or API yet.

## Proposed contracts

In `apps/react-vite/src/types`; the fakes are typed against them.

### GET /api/polls/:pollId

```
{ data: Poll } with the same Poll as GET /api/polls; 404 when there is no such poll
```

### GET /api/polls

```
{ data: Poll[] (newest first, 10 per page); meta: { page, total, totalPages } } where Poll { id; createdAt: ms; question; closesAt: ms; author: { id, firstName, lastName }; options: { id, label, votes: integer }[] }
```

## Open questions

- How does a team lead create a poll: where it starts, how many options are allowed, and how the closing date is picked?
- How do people vote, can they change their vote, and who is allowed to vote?
- Who can see a poll and its results, and are results visible before it closes?
- The prototype decides whether a poll is open from the viewer's own clock. Engineering should decide how closing is enforced.
- Can the drawer and pop-up options be removed?
- Who asked for this feature?

## Not designed

- Anonymous voting.
- Notifications.
- Creating, editing, closing or deleting a poll.
- Casting or changing a vote.
