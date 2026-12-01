# Button ref

Id: 2026-11-30-button-ref

`Grille-sar.6`. Button's props type now accepts `ref?: Ref<HTMLButtonElement>`, so a Popover `triggerRef` can
point at the button itself. Consumer: Splat32's capture tool, which wrapped each trigger in a span.

- No runtime change: React 19 passes `ref` as a plain prop, and `...rest` already carried it to React Aria's Button.

## Verification

- Test: a `createRef` reaches the button element. `npm test` (212), typecheck and lint pass.

## Lessons

- none
