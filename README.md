<p align="center">
  <a href="https://weblings.github.io/GrilleDS/">
    <img src="docs/images/catalog.png" alt="Grille buttons, icons, form fields, tabs, messages and color tokens" width="720" />
  </a>
</p>

# Grille

- Shared design tokens and React components for the weblings projects, across web, XR and mobile
- Components wrap [React Aria](https://react-spectrum.adobe.com/react-aria/), so keyboard and screen reader behavior comes built in

**[Browse the components and tokens](https://weblings.github.io/GrilleDS/)** (no install needed). Pick one from the sidebar.

## Install

```sh
npm install @weblings_things/grille
```

Importing `fonts.css` ships Inter. Its SIL OFL text is in `dist/files/LICENSE-Inter.txt`; add it to your own third-party notices, because bundlers list JS modules only.

Each release is also a tarball on [GitHub Releases](https://github.com/weblings/GrilleDS/releases). 0.2.0 is available only there.

React 19 is a peer dependency. It's optional, so projects that only use tokens don't need it.

## Use

```ts
import '@weblings_things/grille/fonts.css';
import '@weblings_things/grille/tokens.css';
import '@weblings_things/grille/ui.css';
import { Button, Select } from '@weblings_things/grille';
```

Import components from Grille, never from `react-aria-components` directly. The wrappers are the
stable API.

| Export | Contents |
|---|---|
| `.` | React components and `mountIsland` |
| `./tokens` | Token values as JS constants, with no React |
| `./tokens.css` | Tokens as `--ui-*` CSS variables |
| `./tokens.json` | DTCG source, for other generators |
| `./ui.css` | Component skin |
| `./fonts.css` | Inter 400, 600 and 700 |
| `./icons/<name>.svg` | Each icon as a plain SVG, for pages without React |
| `./xr` | XR tokens and filled icons together, no React |
| `./xr/tokens` / `./xr/tokens.json` | Tokens as plain values: dimensions as px numbers, durations as ms |
| `./xr/icons` / `./xr/icons.json` | Every icon's filled paths and viewBox, keyed by kebab name |
| `./xr/icons/<name>-filled.svg` | Each icon as a filled-path SVG, for renderers without stroke support |

### CSS layers

`ui.css` declares `@layer reset, app, ui;`, so import order doesn't matter. These layer names are
part of the API:

- Put your CSS reset in `@layer reset`. An unlayered reset overrides the skin.
- `@layer app` rules can't override `ui`. Only unlayered rules can.

### Gallery and player pieces

`RadioGroup`/`Radio` rows carry a name, tag, detail and disabled reason. `MediaCard` is the cover
card (overlay badges, title/date/meta lines, overflow slot, selected ring); `Badge`, `LiveMark`,
`StatePill`, `KindTag` and `UnseenDot` are its marks. `Button shape="pill"` with
`isPressed`/`defaultPressed`/`onPressedChange` is the action/toggle pill. `ProgressRing` is the
determinate ring (with a frozen paused state), `Skeleton` the loading placeholder, and `SplitPane`
the resizable preview pane. A neutral `Toast` (`tone="neutral"`) is the symbol-free one-line pill
with inline actions; `autoHidePolicy="opt-in"` keeps it until dismissed.

### Dropdown triggers

A trigger with `aria-expanded="true"` shows its chevron flipped. `Select` does this on its own. For
your own trigger, set `aria-expanded` and render `<Icon icon={chevronDownIcon} />` as a direct child
of the button.

### Tooltips

`<TooltipTrigger><Button>Save</Button><Tooltip>Saves <b>everything</b></Tooltip></TooltipTrigger>`. The
first child must be focusable (a button, link or input); hover and keyboard focus show the tooltip
and Esc hides it. `Tooltip` content is any ReactNode, so bold text and short lists work. Tooltips
are not read for non-focusable elements, so don't wrap part of a menu row in a `TooltipTrigger`.

A menu row takes `tooltip` instead: `<MenuItem id="x" tooltip={title} tooltipOnlyWhenTruncated>`. It
opens on hover and when the row is reached with the arrow keys, adds no focusable element, and with
`tooltipOnlyWhenTruncated` shows only when the label is cut off. A submenu row hides it while its
flyout is open. `description` is screen-reader text only and never shows a tooltip by itself.

An explanation that touch users must reach takes `InfoTooltip` instead: an info button that shows its
content on hover and keyboard focus, and pins it open on tap or click until a second press, an outside
press, or Escape. `<InfoTooltip label="About export quality">Detailed renders every frame.</InfoTooltip>`

### Badges and live dots

`Button` and a tab take a `badge`: `{ count: 3, label: '3 unread' }` for a count pill (capped at
`99+`, zero draws nothing) or `{ dot: true, label: 'Unread' }` for a dot. On a button it overlays the
top-end corner; on a tab it sits after the label. The label (or count) joins the accessible name. A
tab also takes `live` for a leading red dot, read as ", Live". `Badge` renders the same pill or dot
standalone.

### Menus in popovers

A `MenuTrigger` may nest inside a `Popover` or `DialogTrigger` — a job-actions menu inside a details
popover. Picking an action closes only the inner menu; the outer popover stays until Escape or an
outside press, and Escape closes one level at a time. `MenuItem` and `SubmenuItem` take an `icon`
(leading slot; give every row one or none) and `tone="danger"` for destructive rows.

### Long submenus

A `SubmenuItem` flyout scrolls inside its popup once it is taller than `maxHeight` (px as a number, or
any CSS length; default the `--ui-size-submenu-max-height` token, 480px) or the space left on screen.
Group items with `<MenuSection title="Custom">`: the heading is sticky while the list scrolls, is
skipped by the arrow keys, and labels the group for screen readers.

### Adding React to a non-React page

`mountIsland(el, node)` renders React into one element and returns a function that removes it, so a
page can convert one piece at a time.

### Icons without React

Each icon also ships as `dist/icons/<name>.svg` (kebab-case: `chevron-down.svg`, `x-mark.svg`),
with the same paths as `Icon`. Copy the files you need into the page's folder:

```html
<img src="icons/chevron-down.svg" width="16" height="16" alt="">
```

The files have no width or height, so size them with CSS or attributes. They use `currentColor`,
but an `<img>` can't inherit it and draws black. To color an icon, use it as a CSS mask, or paste
the `<svg>` inline:

```css
.chevron {
    width: 16px;
    height: 16px;
    background: currentColor;
    mask: url(icons/chevron-down.svg) center / contain no-repeat;
}
```

The files draw at the glyph's own box. `Icon` draws 4px past the layout box on each side
(`--ui-size-icon-overhang`); a page that wants the same optical size should do likewise.

### XR (spatial) consumers

`./xr/tokens` gives every token as a plain value — dimensions as px numbers, durations as
milliseconds, references resolved — so a spatial panel never parses CSS. `./xr/icons` gives every
icon as filled paths (stroked artwork converted at build time; `fillOnly: false` marks one that still
needs stroke support), and `./xr/icons/<name>-filled.svg` the same as files. Icons are enumerated
from the package exports, so new icons appear on the next build. Geometry and state rules for
porting components to a ray-driven panel are in `docs/xr-reference.md`.

## Develop

```sh
npm install
npm run dev        # component playground
npm test
npm run lint
npm run typecheck
```

Tokens live in `tokens/tokens.json`. `npm run build` generates the CSS and TS outputs.

During 0.x, a minor version may break the API and a patch may not.

## License

MIT. Inter is under the SIL Open Font License, included at `dist/files/LICENSE-Inter.txt`.
