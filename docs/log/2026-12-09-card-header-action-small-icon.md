# Card, Header action, small icon button

Id: 2026-12-09-card-header-action-small-icon

Grille-4lk, Grille-whf, Grille-9nz. Shipped in 0.2.3-dev.8.

- `Card`: div with `popup-bg-hover` fill, `radius-md`, `space-lg` padding.
- `Header` takes `action`: a 24px flex row, title left and action right. Without it the header is unchanged.
- Small icon buttons size `.ui-icon` to `--ui-size-icon` with no overhang, so stock 32px icons need no padded copy. Icons with `size="sm"` are untouched.
- Verified: typecheck, lint, 317 tests. Review screenshots not run, so the fixtures in `Card.fixture.tsx` are unseen.
- Lessons: none
