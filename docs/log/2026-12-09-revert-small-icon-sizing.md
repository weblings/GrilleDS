# Revert small icon button sizing

Id: 2026-12-09-revert-small-icon-sizing

Grille-sar.39. Shipped in 0.2.3-dev.10.

- Owner disliked the smaller menu dots, info icon and Dialog close x. The `.ui-icon[data-size="md"]` rule in small icon buttons (Grille-whf, dev.8) is removed, so they use the default icon box again.
- `refreshIcon` is back on `0 0 32 32` (Grille-sar.38 crop, dev.9): with the default box the crop would draw about 23px. The `viewBoxes` override in `vendor-icons.mjs` is removed too, so the paths and viewBox match media-icons again.
- Header action and Card are unchanged.
- Verified: typecheck, lint, tests. Not seen rendered.
- Lessons: none
