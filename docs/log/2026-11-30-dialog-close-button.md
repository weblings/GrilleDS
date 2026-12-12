# Dialog close button

Id: 2026-11-30-dialog-close-button

`Grille-sar.12`. Dialog takes `hasCloseButton`: a small ghost icon Button with `slot="close"`, `xMarkIcon` and
`aria-label="Close"` in the top corner. Consumer: Splat32's Add camera popup, which positioned its own x button.

- The title pads its end by the small icon button size, so it never runs under the button.
- Meant for titled dialogs: without a title the button can overlap content (noted on the prop).

## Verification

- Tests: the modal keeps its named dialog and heading and the button closes it; no button unless asked.
  Typecheck, tests and lint pass on the staged snapshot. Review: Modal / Close button viewed.

## Lessons

- none
