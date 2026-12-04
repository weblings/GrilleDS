# ProgressBar

Id: 2026-12-04-progress-bar

`Grille-sar.28`. New `ProgressBar` on React Aria's ProgressBar: a 6px pill track (`control-bg`) with a `primary-bg`
fill, determinate only. It fills the width it is given (`flex: 1; width: 100%`). Consumer: Splat32's export progress
in the activity list and Library, which drew its own `role="progressbar"` div.

- Props: `label` (required, the accessible name), `value`, `minValue` (0), `maxValue` (100), `valueText`
  (mapped to React Aria's `valueLabel`, otherwise screen readers hear the percentage).
- No new tokens. The fill width is an inline `style` from React Aria's `percentage`, so it needs no CSS variable.
- Shipped in [[2026-12-04-release-0-2-3-dev-4]] (GitHub prerelease, not on npm).

## Verification

- Tests cover the role, name, value attributes, custom-range fill width and axe. Build, 288 tests, typecheck, lint and the link check pass on the combined wave tree. Review screenshots of the five fixtures were viewed, and the bar fills its row.

## Lessons

- none
