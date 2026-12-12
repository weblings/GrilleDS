# MessageRow: warning tone

Id: 2026-12-08-message-row-warning

Grille-sar.34. Shipped in 0.2.3-dev.7, see [[2026-12-08-release-0-2-3-dev-7]].

- Owner decision (on the bead): add `tone="warning"`. The 2026-11-17 no-warning call (Grille-83g.1) was Aurora's, which keeps amber for its graph-problem mark. The tone is opt-in, so Aurora is unaffected.
- Warning mark is `warningIcon`, border and mark in `--ui-color-text-warning`, message text stays default. The JSDoc says what each tone is for.
- Verified: typecheck, lint, 317 tests, build, review screenshots. Error and notice fixtures unchanged.
- Lessons: none
