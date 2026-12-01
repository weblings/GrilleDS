# Menu keyboard open from a trigger

Id: 2026-11-30-menu-keyboard-open

`Grille-49w`. Opening a MenuTrigger with ArrowDown now focuses the first item and ArrowUp the last. Follow-up from
`Grille-sar.7`.

- React Aria's MenuTrigger passes `autoFocus: focusStrategy || true` to the Menu through `MenuContext`. Grille's
  Menu defaulted `autoFocus={true}` and passed it explicitly, which overrode the strategy.
- Menu now defaults to `true` only outside a MenuTrigger. An explicit `autoFocus` still wins, and a click open and
  controlled Popover + Menu uses behave as before.

## Verification

- Test: ArrowDown on the trigger focuses the first item, ArrowUp the last. It failed with the old default. No
  existing test changed. Typecheck, tests and lint pass on the staged snapshot. No visual change, so no review run.
- Enter and Space were not tested separately: they take the same `first` path as ArrowDown in React Aria.

## Lessons

- components.md: "A wrapper that passes a React Aria prop explicitly overrides what a trigger supplies through context"
