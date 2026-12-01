# Standalone fields

Id: 2026-11-30-standalone-fields

`Grille-sar.5`. A Select, TextField or FileTrigger outside a FieldList now sits inline (label then control) with no
app overrides. Consumer: Splat32's toolbars, camera headers and its address row. FieldList layouts are unchanged.

- The subgrid columns and vertical padding moved under `:where(.ui-field-list) .ui-field`. `:where()` keeps
  specificity at one class, so later single-class rules (SearchField columns, Select `hideLabel`) still win.
- A standalone TextField fills the remaining width of a flex row. A Select is `flex: none` unless `fullWidth`, or a
  filling neighbour squeezes its trigger onto two lines.
- SearchField and Slider keep the old grid layout when standalone.
- A TextField directly in a Dialog loses the FieldList's 10px vertical padding, so such dialogs are about 20px
  shorter. The owner judged it an improvement. Aurora checks its dialogs on upgrade: `Aurora-edux`.

## Verification

- Review against 5940177: every FieldList fixture Unchanged. New fixtures for a toolbar row, a TextField beside a
  Button and a standalone hidden-label Select. Before/after of TextField in a Dialog and Modal / Name effect viewed.
- Typecheck, tests and lint pass on the staged snapshot. No CSS-layout test: jsdom applies no stylesheet.

## Lessons

- none
