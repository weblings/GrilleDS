# SegmentedControl

Id: 2026-11-30-segmented-control

`Grille-sar.2`. New `SegmentedControl`: a controlled single choice with per-item `isDisabled` and no panels, on
React Aria's ToggleButtonGroup. Consumer: Splat32's Capture/Corners step switch, which sits in a toolbar beside
other controls.

- Props: `label` (the group's accessible name), `items` (`{ id, label, isDisabled? }`), `selectedKey`, `onChange(id)`.
- React Aria renders it as `radiogroup` with `radio` items: arrow keys move between items, Space selects.
- Selected, unselected and disabled read as three states: a raised pill, secondary text, and `text-disabled` at 0.6.
- Shares its CSS with the Tabs segmented variant (`Grille-sar.3`).

## Verification

- Tests (6): group name and selected state, `onChange` with the id, disabled item not selectable, re-press does not
  fire `onChange`, arrow keys skip the disabled item, axe. Typecheck, tests and lint pass on the staged snapshot.
- Review screenshot "with a disabled item" viewed: three distinct states.

## Lessons

- components.md: "React Aria's ToggleButtonGroup reports a re-press of the selected item as a selection change"
