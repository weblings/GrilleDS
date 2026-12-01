# Modal size

Id: 2026-11-30-modal-size

`Grille-sar.14`. Modal takes `size="sm"` (340px from the new `size.modal.width-sm` token). The default `md` is
unchanged. Consumer: Splat32's Add camera modal, which narrowed `.ui-modal` with `:has()`.

## Verification

- Test: `data-size` is md by default and sm when set. Typecheck, tests and lint pass on the staged snapshot.
  Review: Modal / Small with close button viewed.

## Lessons

- none
