# Tooltip className and isQuiet fade

Id: 2026-12-11-tooltip-classname-quiet

`Grille-sar.51`. Splat32's player Details tooltip must fade with the control bar that opened it;
the mock sets `data-tip-quiet` on the root and styles `:root[data-tip-quiet] .ui-tooltip` with
opacity 0 and a `--ui-motion-duration-move` transition, because Tooltip had no hook. Both halves
of the ask are now in `src/Tooltip.tsx`: `className` is appended after `ui-tooltip` on the
rendered element for consumer styling, and `isQuiet` sets `data-quiet`, which `src/styles/ui.css`
fades to opacity 0 with the move motion tokens (transition only under
`prefers-reduced-motion: no-preference`, matching the spinner and switch rules). `isQuiet` keeps
the tooltip mounted and announced; it only changes opacity, as the mock did. Splat32 can adopt
either hook and drop the root attribute.

## Verification

- `tsc --noEmit`: clean. `node scripts/check-ui-boundary.mjs`: `src boundary ok`.
  `stylelint src/styles/ui.css`: clean.
- vitest cannot start in this checkout (`rolldown-binding.wasi.cjs` missing — pre-existing
  environment issue). Verified instead two ways: the new `ui.test.tsx` case (consumer class
  appended, `data-quiet` set, `ui-tooltip` preserved), and a throwaway jsdom run of the real
  component (transpiled with the repo's typescript, run from a temp dir, deleted after)
  confirming the standalone tooltip renders with class `ui-tooltip tip-custom` and
  `data-quiet="true"`. CI still runs the suite. The fade itself is opacity-only CSS under the
  existing motion tokens; it was not seen rendered in a browser.

## Lessons

- none
