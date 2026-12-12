# Slider hideLabel, hideOutput and compact

Id: 2026-12-11-slider-compact-hidden-label-output

`Grille-sar.50`. Splat32's player puts a volume Slider in a bar beside a mute button with no room
for the label or value; the mock hides both with clip-path and fixes the track at 80px
(`.player-volume`). New `hideLabel`, `hideOutput` and `compact` props on `src/Slider.tsx`, wired
as `data-label-hidden`, `data-output-hidden` and `data-compact` exactly like Select's `hideLabel`.
The CSS hides the label and value with the same `position: absolute` + `clip-path: inset(50%)`
rule Select uses, so both stay in the accessibility tree (the label stays the accessible name,
the value stays announced); `compact` pins `.ui-slider-track` to 80px, mirroring the mock.
A boolean was chosen over a width value to match `fullWidth`'s boolean pattern; the 80px literal
follows the `.ui-switch-track` precedent rather than a new token.

## Verification

- `tsc --noEmit`: clean. `node scripts/check-ui-boundary.mjs`: `src boundary ok`.
  `stylelint src/styles/ui.css`: clean.
- vitest cannot start in this checkout (`rolldown-binding.wasi.cjs` missing — pre-existing
  environment issue). Verified instead two ways: the new `ui.test.tsx` case (flags set, output
  kept, slider named by the hidden label), and a throwaway jsdom run of the real component
  (transpiled with the repo's typescript, run from a temp dir, deleted after) confirming
  `getByRole('slider', { name: 'Volume' })` resolves through the hidden label. CI still runs
  the suite.

## Lessons

- none
