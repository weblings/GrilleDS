# Tabs: indicator dot

Id: 2026-12-08-tabs-indicator

Grille-sar.32. Shipped in 0.2.3-dev.7, see [[2026-12-08-release-0-2-3-dev-7]].

- `TabItem.indicator` (`tone` error, warning or accent, required `label`) draws a 6px dot at the tab's top right.
- The dot is a real span: joined tabs use both pseudo-elements for the flares. It is absolutely positioned, so `.ui-tab` is now `position: relative` in every variant. Tab sizes and existing fixtures are unchanged.
- The label is visually hidden text in the tab, so the name reads "Capture, Live". `aria-describedby` is already the tooltip's.
- A 1px ring in each variant's tab fill keeps the dot apart from the tab. No accent token exists, so accent is `control-accent` (white).
- Review: the dot sits tight in the joined tab's corner and overlaps the default pill's edge. Left as is for the owner to judge.
- Verified: typecheck, lint, 317 tests (axe on the named tab), build, review screenshots.
- Lessons: none
