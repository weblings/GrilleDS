# Select hideLabel

Id: 2026-11-30-select-hide-label

`Grille-sar.4`. Select takes `hideLabel`. The label is clipped like FileTrigger's inline label and stays the
accessible name. Consumer: Splat32's camera pickers, which sit above their picture with no visible label.

- With the label out of the FieldList grid the field switches to `display: block; padding: 0`, or the trigger
  would keep the control column's position.

## Verification

- Test: the trigger's accessible name includes the label. `npm test` (212), typecheck and lint pass.
- Review screenshot Select / label hidden: full-width trigger, no label text.

## Lessons

- none
