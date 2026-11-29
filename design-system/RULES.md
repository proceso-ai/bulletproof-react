# Design rules

Rules the code cannot express. Read before building a screen; when the designer says "save this as a rule", rewrite the rule it contradicts or append a new one (CLAUDE.md → Designer lane, rule 6). One line each; no two rules may contradict.

Owner: @jmdelpinob (design-system pull requests from promote are assigned here).

## Components

- Build screens from `@/components/ui`: button, confirmation-dialog, dialog, drawer, dropdown, error, field-wrapper, form-drawer, form, input, label, select, switch, textarea, link, md-preview, notification, notifications, spinner, pagination, table.

## Layout

- A list page is a route under `src/app/routes/app/` wrapping `ContentLayout` with a title, a create action in a `FormDrawer` above the list, and a feature `*-list.tsx` built on `Table`.
- A record opens on its own route (`paths.app.<entity>.getHref(id)`) from a `View` link in the last columns; delete is a `ConfirmationDialog` beside it.
- While loading, show a centred `Spinner size="lg"` in an `h-48` box.

## Status and colour

- Colours come from the theme tokens in `src/index.css` (`bg-primary`, `text-muted-foreground`, `bg-destructive`); destructive actions use the `destructive` button variant.
- In tables, vote counts are bold, and items still open show a small `Open` label next to their name.

## Copy

- Column titles are Title Case (`Created At`); buttons and links are one or two words (`View`, `Create Discussion`).
- Dates show through `formatDate`.
