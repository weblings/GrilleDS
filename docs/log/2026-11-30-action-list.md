# ActionList

Id: 2026-11-30-action-list

`Grille-sar.17`. New `ActionList` and `ActionListItem`: a plain styled list whose rows carry a name, an optional
detail or warning, and an optional action. Rows are not clickable. Consumer: Splat32's found boards, PC webcams and
uncalibrated cameras lists.

- Named for rows that carry buttons, to avoid implying selection (ListBox) or clashing with React Aria's `List`.
- A `warning` is a flush warning StatusMessage that replaces the detail. An `empty` slot replaces the list and
  centres in the container.

## Verification

- Tests: rows with and without an action, warning over detail, Tab reaches each button and no row click fires, the
  empty slot, axe. Typecheck, tests and lint pass on the staged snapshot. Review: ActionList fixtures viewed.

## Lessons

- none
