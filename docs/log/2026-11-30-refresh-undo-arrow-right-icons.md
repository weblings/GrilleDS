# Refresh, undo and arrow-right icons

Id: 2026-11-30-refresh-undo-arrow-right-icons

`Grille-sar.19`. Three icons with SVG exports: `refreshIcon` (Vidstack media-icons raw/replay.svg), `undoIcon`
(Zest Free messaging/reply.svg, modified as in Splat32's `Undo_Modified.svg`) and `arrowRightIcon` (arrow-left
mirrored as path data). Consumer: Splat32's capture tool, which defined them locally.

- `scripts/vendor-icons.mjs` gains a rename map (replay becomes refresh).
- Arrow right maps x to 32 - x in the M, C and L commands. It has no transform attribute.
- Undo's 2-unit Zest line read thinner than the arrows (7.1% of the box against 10.4%). Each path is drawn again
  as a 1.05-unit round stroke and the viewBox grows by the same amount, so the weight matches and the size does
  not change. The owner approved it from a side-by-side.
- reply.svg was confirmed to be in zest-free, not Pro. THIRD_PARTY_NOTICES records the modification.
- The icon count is asserted in three places (`ui.test.tsx`, `scripts/icon-svg.test.mjs`,
  `scripts/vendor-icons.test.mjs`); all three move from 24 to 27.

## Verification

- `npm run build` writes 27 SVG files, including arrow-right, refresh and undo. Tests cover the mirror and the
  counts. Typecheck, tests and lint pass on the staged snapshot. Icon fixtures viewed.

## Lessons

- none
