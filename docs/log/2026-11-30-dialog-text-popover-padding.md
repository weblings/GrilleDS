# Dialog body text and popover dialog padding

Id: 2026-11-30-dialog-text-popover-padding

`Grille-sar.13`. A paragraph directly in a Dialog is font-sm with no margin, and an md gap to the next one. A Dialog
in a Popover gets md/lg padding, an md gap and a 260px max width (`--ui-dialog-popover-max-width`). Consumer:
Splat32's info popovers and modal notes, which added their own classes.

- Every rule is scoped to dialogs with no direct-child Menu, so Menu-in-Popover fixtures stay Unchanged. A first
  unscoped version shrank "Menu with a description", which is a Dialog holding a paragraph and a Menu.
- In a modal the md paragraph gap is a negative margin against the modal's xl gap on all dialog children.
- Paragraphs in an app's modal dialogs drop from the inherited body size to font-sm. Aurora checks this on
  upgrade (`Aurora-edux`).

## Verification

- Review: all Popup Menu fixtures and StatusMessage / in a modal Unchanged; Popup / Dialog text and DialogTrigger
  viewed. CSS only, no test (jsdom applies no stylesheet). Typecheck, tests and lint pass on the staged snapshot.

## Lessons

- none
