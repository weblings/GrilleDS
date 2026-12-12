# Tabs mountOnlySelected

Id: 2026-11-30-tabs-mount-only-selected

`Grille-sar.1`. Tabs takes `mountOnlySelected` (default false). With it, unselected panels are not mounted and a
tab switch mounts the new one. Consumer: Splat32's Add camera popup, whose board search may only run while its
panel is open.

- The default still force-mounts every panel so each keeps local state.

## Verification

- Test: with the option the hidden panel is absent and switching mounts the new one. The existing test covers the
  default. `npm test` (212), typecheck and lint pass. Fixture Tabs / mount only selected looks like Tabs / default.

## Lessons

- none
