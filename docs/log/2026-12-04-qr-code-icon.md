# qrCodeIcon

Id: 2026-12-04-qr-code-icon

`Grille-sar.26`. New `qrCodeIcon` in `src/icons/qrCode.ts`, for Splat32's Show pattern button.

- Source: the owner's fusion of Zest Free `file-system/tile.svg` and `misc/rss.svg`, then reweighted by
  eye. This replaces the OpenMoji E1D8 source first named in the bead, so no CC BY-SA terms apply.
- 35 grid: tile lines 3.54 (about the arrow shaft's share of its box), corner strokes 2.65, small grid
  inset 0.5 so its corner gap matches the large tiles.
- Rejected: arrow-weight corners (tiles lost focus), half-weight corners (too thin when small), outlined
  small squares (muddy at 20px).
- `viewBox="-4 -4 43 43"`, not `tight`: the art fills 75% of the box, 17.9px at md and 14.9px at sm.
  Others fill 54 to 70%. The unpadded 35 box (92%, 22px) and a 39 box (82%) looked oversized in buttons.

## Open

- Closed at the owner's request before a release. Shipped in [[2026-12-04-release-0-2-3-dev-4]] (GitHub prerelease, not on npm). Splat32 stillimports `qrCodeIcon` in place of its `qrIcon` placeholder.

## Verification

- Build, 263 tests, typecheck, boundary lint, CSS lint and the link check pass. `dist/icons/qr-code.svg` was written.
- Sizes were compared in a 2x screenshot of the built `Button` and `Icon`. `npm run review` was not run.

## Lessons

- Judge a new icon's size inside a real `Button` beside other icons
