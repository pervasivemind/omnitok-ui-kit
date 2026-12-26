# Changelog: @omnitok/ui (v3 channel)

The v3 line is published on the `pkg-v3` branch with a `v3.x.y` tag per
release. The `pkg` branch (0.2.x) is unchanged and is what the other
consumer repos still follow.

## 3.2.8 (2026-12-26): the published package gives npm nothing to prepare

Same components and same build as 3.2.7. Only the published `package.json`
changes: it no longer carries `scripts` or `devDependencies`.

- **3.2.7 could not be installed by the apps.** npm prepares a git dependency
  whose manifest has a `build` script: it installs all the devDependencies of
  the kit inside the install of each app. That has always happened (with 3.2.6
  every app install also installed Vite, Vitest and ESLint of the kit, to
  build nothing). With the tools of 3.2.7 that inner install crashes npm 10.8
  on Node 20, the image the apps build with (`Cannot read properties of null
  (reading 'edgesOut')`), and `npm ci` fails with "git dep preparation
  failed". No app moved to 3.2.7.
- The "tools do not travel in the package" of the 3.2.7 notes was wrong for
  this reason: they did not travel in `dist`, but npm installed them.
- `.github/scripts/consumer-manifest.mjs` writes the published manifest and
  fails if a field an app needs is missing. `publish-pkg.sh` no longer needs
  `jq`.

## 3.2.7 (2026-12-24): tools up to date, names for screen readers

No visual change and the same 41 exports. Built with the new tools, the
package differs from 3.2.6 in one import of the type declarations (`JSX` now
comes from `react`) and in the lines below.

- The five controls without visible text say their name in the language of
  the app: the close button of `Modal` and `SidePanel`, the dismiss button of
  `Alert` and `Toast`, and the `Breadcrumb` navigation. They were fixed in
  English ("Close", "Dismiss", "Breadcrumb"). New keys `common.close`,
  `common.dismiss` and `breadcrumb.ariaLabel` in es, en and pt. Without an
  `I18nProvider` they are in Spanish, like the rest of the kit.
- `MultiSelect`: the keyboard handler lists the filtered options among its
  dependencies (the lint warned of it; no visible effect found).
- `Alert`: the icon of the dismiss button is hidden from screen readers.

Tools and release (nothing of this travels in the package):

- Vite 7, Vitest 5, ESLint 9 (flat config in `packages/core`), typescript-eslint
  8, vite-plugin-dts 4, wrangler 4.177 and a regenerated lockfile. `pnpm audit`
  goes from 119 advisories (5 critical, 57 high) to 4 moderate, all in build
  tools or in the MCP library. What ships (`pnpm audit --prod`) had none in the
  package before or after.
- The lint runs again: the old config named a Storybook plugin that left with
  the Storybook in 3.2.1. First tests of the kit (`tests/`, outside `src/` so
  they do not travel): accessible names in three languages and the list of
  exports. New `typecheck` script.
- CI: actions pinned to a commit, Node 22, and audit, lint, typecheck and test
  before the build. A pull request to `v3` runs the same checks without
  secrets. The wrangler that deploys the MCP Worker is the one of the lockfile.
- A published version is never rewritten: `.github/scripts/publish-pkg.sh`
  pushes without force and fails if the tag of the version exists with other
  content. A change of `packages/core/src` without a version bump is an error
  (it was a warning).
- `@storybook/mcp` is pinned to 0.2.1 exactly. 0.2.2 already answers
  differently (a third tool, a shorter component page): changing what agents
  read is a decision of its own.

## 3.2.6 (2026-12-04): SQL in `CodeEditor`, with the clauses apart

- `language="sql"` loads Prism's SQL grammar. Before, `sql` was not in the
  grammar map and the editor drew SQL with the JavaScript rules: only the
  UPPERCASE words got a colour (Prism's "constant"), all the same magenta as
  the numbers, and lowercase SQL got none.
- SQL clauses (SELECT, FROM, WHERE, GROUP BY, ORDER BY, HAVING, QUALIFY,
  WINDOW, JOIN, ON, WITH, UNION, LIMIT, VALUES) are a token of their own,
  `clause`: dark magenta, bold, on a soft background. The other keywords stay
  violet and semibold; functions are amber, numbers and NULL wine. Weight
  carries the difference as well as hue, for red-green colour blindness
  (Pablo, 2026-12-04, decision SQL1b).
- The editor carries `data-language`; the SQL colours are scoped to
  `[data-language='sql']`, so JSON, JavaScript and the rest look as before.
- Prism's own `Prism.languages.sql` is not modified: the editor derives its
  grammar from it.

## 3.2.5 (2026-11-11): Omnitok's wordmark in "Powered by"

- The "POWERED BY omnitok" mark (`BrandHeader`, `LoginPage` hero) draws
  the official wordmark (`assets/omnitok-logo.svg`) in white on the primary
  violet `#4D4A9D`, instead of the word "omnitok" typed in the display font
  on a white pill. Same badge as the Ventis POC.

## 3.2.4 (2026-10-26): Modal focus contract, chart series

- `Modal` keeps the focus inside while open: it moves to the first control
  (or the dialog), Tab and Shift+Tab wrap inside it, and closing returns
  the focus to what had it before. The dialog is labelled by its title
  (`aria-labelledby`). Before, it handled Escape only (QA look v3, F14).
  New `useFocusTrap(active, ref)` in `utils` for other overlays.
- `chart.1..8` are the BI series palette (violet, action pink, amber,
  blue, teal, orange, purple, olive) instead of the Recharts defaults.

## 3.2.1 (2026-10-25): the package carries its source

No component changes. The package now ships `src/` next to `dist/`, so the
one Storybook of the platform (`tools/storybook` in the BI monorepo,
published at ui-kit-v3.omnitok.cloud) reads each component's props from
the exact commit the apps install. This repo no longer builds a Storybook
of its own; the MCP Worker serves that site. The `pkg-v3` commit message
names the `v3` commit it was built from.

## 3.2.0 (2026-10-25): only the v3 look is left

Breaking within the 3.x line on purpose: the only consumer of `pkg-v3` is
the BI monorepo, migrated in the same change. Decided by Pablo on
2026-10-25 ("retira los antiguos"; D39 to D42 all A).

Removed:

- `Header` and `NotificationMenu` (the v3 shell uses `BrandHeader`).
- `KanbanBoard`, `DraggableCard`, `SortableList` and their dependencies
  (`@dnd-kit/*`, `@hello-pangea/dnd`).
- `Layout`'s pre-v3 shape: `logo`, `logoCollapsed`, `systemName`,
  `collapsibleSidebar`, `headerTitle`, `user`, `userMenuItems`,
  `onUserClick`, `showNotifications`, `notificationMenu`, `showSearch`,
  `searchValue`, `onSearchChange`, `headerActions`. `brandHeader` is now
  required. `Sidebar` loses `logo`, `logoCollapsed`, `systemName`,
  `collapsible` and `frame` (always the framed rail).
- `LoginPage` `variant` (`gradient`, `centered`): the split screen is the
  only layout.
- `Button` variants `accent`, `neutral`, `violet`, `rose`, `teal`.
- `Badge` variants `accent`, `violet`, `rose`, `teal`.
- `Checkbox` `variant`, `Pagination` `variant`, `MultiSelect` `tagColor`
  and the per-option `color`: each draws its single v3 colour.
- `ConfirmModal` `confirmVariant="accent"`.
- The auxiliary colours `violet`, `rose`, `teal` from the preset and the
  CSS (`--color-violet*`, `--color-rose*`, `--color-teal*`). The code
  editor keeps its syntax hues in `--omni-code-*`.

Changed:

- `Button ghost` is one quiet style for every variant (D40): ink text at
  rest, violet tint on hover. `variant="danger" ghost` also rests in ink and
  turns red on hover (D41).

Migration:

| Before | After |
|---|---|
| `variant="neutral"` (filled) | `variant="secondary"` (D39) |
| `variant="neutral" ghost`, `variant="primary" ghost` | `ghost` |
| `variant="accent"` | `variant="primary"` |
| `<Badge variant="accent" / "violet">` | `variant="primary"` |
| `<Badge variant="teal">` | the status it means (`success` for enabled) |
| `text-teal`, `bg-rose-50`, ... | the v3 token for what it means (`success`, `error`, `primary`) |
| `<LoginPage variant="split">` | `<LoginPage>` |

## 3.1.3 (2026-10-25): one secondary grey that passes everywhere

- `neutral-500`, `muted` and `--omni-muted` move from `#667085` to `#5B6478`
  (decision D37). The old value gave 4.36:1 on the violet tint and 4.49:1 on
  `neutral-100`, under the 4.5:1 floor, so tinted surfaces needed a second
  grey; `#5B6478` gives 5.93:1 on white, 5.49:1 on canvas and 5.20:1 on the
  violet tint. `muted-on-tint` keeps its name and now has the same value.
  No API change; secondary text gets slightly darker everywhere.
- `DESIGN.md` (repo root) approved as written (D38).

## 3.1.2 (2026-10-24): tabs wrap instead of truncating

- `Tabs` (not `fullWidth`): when the tabs do not fit, they wrap onto
  another line. Before, they shrank until each label was cut to a letter
  or two ("R.", "Au..."). Wrapping instead of a horizontal scroller on
  purpose: a scroller also clips vertically, which cuts the active pill's
  shadow, the focus ring and the underline mark. `fullWidth` is unchanged
  (the tabs share one row). No prop changes; story `Narrow (wraps, never
  truncates)`. (There is no 3.1.1 release: the repo's pre-commit hook
  bumps the patch on every commit that touches `packages/core/src`.)

## 3.1.0 (2026-10-24): the approved v3 look, inside the components

The look approved on 2026-10-24 now lives in the components themselves.
A consumer that upgrades gets it without extra CSS. Any stylesheet that
restyled kit components from outside (the review layers of the BI
portal, for example) should be removed after the upgrade, not kept on top.

### Tokens (tailwind preset and `styles.css`)

- `neutral` is a cool grey scale. `neutral-500` (#667085) is the lightest
  grey allowed for text; `neutral-400` is for icons and borders only.
- `accent.DEFAULT` is `#E0156D` (white text 4.67:1). The bright identity
  pink `#FF177B` moved to `accent.light`.
- `success`, `warning`, `error` and `info` are the reference palette and
  gain a `soft` tint (badges, alerts). `violet`, `rose` and `teal` DEFAULTs
  carry white text at 4.5:1 or more.
- New: `primary.soft`, `primary.ink`, `primary.line`, `control` (input
  border), font size `2xs` (11 px, the floor for functional text),
  shadows `card`, `card-hover`, `menu` and `modal` redefined.
- New CSS variables: `--omni-selected` (selected tab and page),
  `--omni-gradient-action` and `--omni-shadow-action` (primary button),
  `--omni-focus`, `--omni-muted-on-tint`, `--omni-accent-fill`,
  `--omni-accent-ink`, `--omni-violet-soft`, `--omni-violet-ink`.
- Shell tint (a host may override these with a tenant theme that already
  passed a contrast check): `--omni-sb-bg` (may be a gradient),
  `--omni-sb-accent`, `--omni-sb-accent-ink`, `--omni-sb-badge`,
  `--omni-header-bg`.
- Base layer: focus ring, `::selection`, `accent-color`, thin scrollbars and
  `tabular-nums` on tables and `[data-kpi]`.

### Components

- **Button**: new `secondary` variant (quiet violet). `primary` is the
  pink-to-violet action gradient. Radius 12, type scale 11/12/13/14 px.
- **Input, Select, MultiSelect, Textarea**: radius 10, `border-control`,
  12 px labels, disabled fields grey instead of translucent.
- **Checkbox, Radio**: 18 px.
- **Tabs** (`default` variant): a track of bordered buttons; the selected
  one is filled with `--omni-selected` and carries a check. **Pagination**:
  the current page uses `--omni-selected`.
- **Card**: the header is white with a line under it. It used to be a
  coloured band with white text: a header that relied on white text needs
  its own colour removed.
- **Badge, Alert**: tint behind, dark tone in front. Alert's title is a
  `<p>`, no longer an `<h5>`.
- **Modal, SidePanel**: white header, Nunito Sans title. Modal radius 18.
  **ConfirmModal**: the cancel button uses `secondary`.
- **Toast**: radius 12, menu shadow; the title is a `<p>`.
- **Sidebar**: reads the shell tint variables; captions at 11 px.
- **SidebarAccount** (new): version, extra rows, language buttons, sign out
  and the person, for the foot of the sidebar; `collapsed` for the 64 px
  rail.
- **BrandHeader**: reads `--omni-header-bg`.
- **Header** (light): 56 px high (was 64).
- **LoginPage**: `split` redesigned (customer brand on the left over the
  sidebar colour, form on the right). New props `brandText`, `heroTitle`,
  `heroDescription`, `poweredBy` and `idPrefix`. The submit button uses
  `primary` (was `accent`). Field ids stay `email` and `password` unless
  `idPrefix` is set. Spanish copy: "Iniciar sesión".
- **SortableList, DraggableCard, KanbanBoard**: white surfaces with the
  card shadow, no gradient bars; dragging lifts (shadow and ring) without
  rotating. DraggableCard's header is white like Card's.
- **FileDropzone**: 1 px dashed border, `#FAF9FD` fill, radius 14, violet
  hover.
- **CodeEditor**: radius 10, `border-control`, readable line numbers and
  comments.
- **Table**: white header with 11 px uppercase captions and a line under
  it. It used to be a `primary` band with white text.

### Stories

New: Radio, Textarea, Breadcrumb, BrandHeader, SidebarAccount,
`Layout/Shell v3` TenantTint, LoginPage SplitTenantWordmark and
SplitWithError.
