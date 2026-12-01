# TextField isDisabled

Id: 2026-11-30-textfield-disabled

`Grille-sar.9`. TextField takes `isDisabled`, passed to React Aria, for both the input and the textarea. Consumer:
Splat32's board address field while an address is being added.

- The input dims to opacity 0.4 with a not-allowed cursor, the same as Select's disabled trigger. The label is not
  dimmed, as with Select.

## Verification

- Test: the input is disabled and typing does not call `onChange`. `npm test` (212), typecheck and lint pass.
- Review screenshot Fields / TextField, disabled matches Select / disabled.

## Lessons

- none
