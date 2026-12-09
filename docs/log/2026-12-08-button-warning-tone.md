# Button: warning outline

Id: 2026-12-08-button-warning-tone

Grille-sar.33. Shipped in 0.2.3-dev.7, see [[2026-12-08-release-0-2-3-dev-7]].

- `tone="warning"` draws a 1px inset box-shadow in `--ui-color-text-warning` on secondary and ghost, so the size is unchanged and the outline-based focus ring does not cover it. Primary and strong ignore it.
- Disabled and soft-disabled dim it with the rest. Hover and pressed set only the background, so it stays.
- Verified: typecheck, lint, 317 tests, build, review screenshots. Hover and focus seen only by reading the CSS.
- Lessons: none
