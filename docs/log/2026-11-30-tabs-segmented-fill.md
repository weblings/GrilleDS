# Tabs segmented variant and fill-height

Id: 2026-11-30-tabs-segmented-fill

`Grille-sar.3`. Tabs takes `variant="segmented"` (the tab list drawn as a segmented control, no panel divider) and
`fillHeight` (the root fills its parent and the selected panel takes the rest). Consumer: Splat32's Add camera
popup and its view switch, which restyled `.react-aria-Tabs` from app CSS.

- The root now carries `className="ui-tabs"` with `data-variant` and `data-fill-height`, which replaces React
  Aria's default `react-aria-Tabs` class. No consumer source targets that class (Aurora only in built bundles).
- The segmented look is one CSS block shared by selector list with SegmentedControl (`Grille-sar.2`). Hover
  (`control-bg-hover`) was added beyond the mock. The focus ring is inset.
- The segmented trough is `surface-page`, as in the mock, so it shows only on a raised surface.

## Verification

- Tests: data attributes for both options, axe on the segmented variant. Typecheck, tests and lint pass on the
  staged snapshot. Review: the existing Tabs fixtures Unchanged; new segmented and fill-height fixtures viewed.

## Lessons

- none
