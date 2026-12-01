# Button touch size and fill

Id: 2026-11-30-button-touch-fill

`Grille-sar.11`. Button takes `size="touch"` (44px tall from `size.control.touch`, a 44x44 square with `icon`) and
`fill` (grows to share a flex row). Consumer: Splat32's phone layouts.

- `touch` joins the existing size union beside `action` rather than a new axis. `fill` is a separate boolean
  because it composes with any size.
- Fill is `flex: 1; min-width: 0`, not `width: 100%`, so two buttons split a row evenly.

## Verification

- Test checks the touch size, the icon square and `data-fill`. Typecheck, tests and lint pass on the staged
  snapshot. Fixture Button / touch and fill (360px box): Cancel and Save split the row at 44px, and a 44x44 icon
  button sits beside a filling button.

## Lessons

- none
