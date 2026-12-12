# Tabs: leading status replaces the indicator

Id: 2026-12-09-tabs-status-replaces-indicator

Grille-sar.44, Grille-sar.45. Shipped in 0.2.3-dev.11.

- `TabItem.status` (`icon`, optional `tone` error or warning, required `label`) draws the icon at Icon size sm before the label, with a `space-sm` gap. With `dotIcon` it is a 6px dot. The label is visually hidden text after the tab name, so it reads "Capture, Live".
- A first try put the label on the Icon (`role="img"`), but a tab's children are presentational, so the name dropped it. Hidden text works.
- `TabItem.indicator` (the corner dot, Grille-sar.32, shipped dev.7) and its CSS, tests and fixtures are removed. A breaking removal for dev.7 to dev.10, and the owner said Splat32 no longer uses it. `.ui-tab` loses the `position: relative` the dot needed.
- Verified: typecheck, lint, 317 tests (axe on the named tab). Not seen rendered.
- Lessons: none
