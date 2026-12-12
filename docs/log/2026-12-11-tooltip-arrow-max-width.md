# Tooltip arrow and maxWidth

Id: 2026-12-11-tooltip-arrow-max-width

`Grille-sar.53`. New `showArrow` and `maxWidth` props on `src/Tooltip.tsx`. `showArrow` renders
React Aria's `OverlayArrow` with a 12x6 triangle in the popup fill/border colours, rotated by
`data-placement` in `src/styles/ui.css`; RAC's `useOverlayPosition` supplies the along-axis
offset (`arrowProps`), so the arrow stays aligned with the trigger when the tooltip shifts to
stay on screen near a pane edge, with `arrowBoundaryOffset={8}` keeping it off the corners.
`maxWidth` (px) applies an inline `max-width`; omitted, the `--ui-size-tooltip-max-width` token
(260px) applies as before. Splat32's `.tip-narrow` workaround (150px) becomes `maxWidth={150}`.
Ships in 0.2.3-dev.14.

## Verification

- `tsc --noEmit`: clean. `node scripts/check-ui-boundary.mjs`: `src boundary ok`.
  `stylelint src/styles/ui.css`: clean.
- vitest cannot start in this checkout (`@rolldown/binding-wasm32-wasi` missing — pre-existing).
  The new `ui.test.tsx` cases (arrow and 150px max-width when asked, no arrow by default) were
  verified by reimplementation: a throwaway jsdom render of the real component confirmed
  `maxWidth: 150px` and the arrow element with RAC's absolute positioning (`top: 100%`, computed
  along-axis offset). No chromium is available here, so the arrow's alignment, rotation and
  wrapping were not observed in a real browser; check in Cosmos (`arrow and max-width` fixture).

## Lessons

- React Aria's OverlayArrow anchors to the overlay edge; the overlay supplies the along-axis offset
