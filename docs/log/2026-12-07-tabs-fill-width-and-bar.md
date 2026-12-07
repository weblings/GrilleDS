# Tabs: fill width and a bar with a dividing line

Id: 2026-12-07-tabs-fill-width-and-bar

Grille-sar.30. Shipped in 0.2.3-dev.6, see [[2026-12-07-release-0-2-3-dev-6]].

- Splat32's pick: joined tabs sharing the strip (`fillWidth`), the selected one no taller, and a line under the bar.
- The line needed the bar itself, so `TabBar` replaces the app's own surface-raised markup.
- Verified: build, typecheck, lint, 296 tests, review screenshots. Not tried in Splat32.
- Lessons: none
