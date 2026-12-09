# Refresh icon viewBox

Id: 2026-12-09-refresh-icon-viewbox

Grille-sar.38. Shipped in 0.2.3-dev.9.

- The Vidstack replay glyph spans x 6..26, y 4.5..26.7 of the 32 grid, so it drew about 10px in a 16px small-icon-button box. `refreshIcon` now uses viewBox `4.5 4.1 23 23`, about 15px there.
- The crop lives in `scripts/vendor-icons.mjs` (`viewBoxes`), so a regeneration keeps it. The paths are unchanged and still match media-icons.
- Elsewhere the icon draws about 4% larger than the 32 grid would (24px layout box plus overhang).
- Verified: typecheck, lint, tests. Not seen rendered.
- Lessons: none
