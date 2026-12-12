# Capture tool tokens

Id: 2026-11-30-capture-tool-tokens

`Grille-sar.20`. Four tokens for values Splat32's capture tool hardcoded, each in its existing group:
`color.surface.media` (#14171a, behind video), `size.font.display-sm` (40) and `size.font.display-lg` (64), and
`size.control.touch` (44).

- The 140px countdown stays app-owned (used once, sized to the screen), per the owner decision on the bead.
- Grille has no light theme, so the media surface is dark-only.
- The Tokens page lists all four with no viewer change.

## Verification

- `npm run build:tokens` emits `--ui-color-surface-media`, `--ui-size-font-display-sm`, `--ui-size-font-display-lg`,
  `--ui-size-control-touch`. Typecheck, tests and lint pass on the staged snapshot.

## Lessons

- none
