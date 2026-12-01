# MenuTrigger and DialogTrigger

Id: 2026-11-30-menu-dialog-trigger

`Grille-sar.7`. New `MenuTrigger` and `DialogTrigger` (`src/Trigger.tsx`) open a Menu or a Dialog from a Grille
Button with no open state, ref or `aria-expanded` of the app's own. Consumer: Splat32's camera tile menu, info
popovers and calibration list.

- Props: `trigger`, children, `placement`, `offset`, `crossOffset`, `aria-label`. Uncontrolled by default, with
  `isOpen` / `defaultOpen` / `onOpenChange` for control.
- They render their own `AriaPopover` with the `ui-popover` skin, not Grille's `Popover`. Inside a React Aria
  trigger the anchor, open state and focus return come from context, which `Popover`'s controlled props and
  trigger-press workaround would fight.
- Fixtures: Popup / MenuTrigger, Popup / DialogTrigger (both open by default).

## Open

- Menu's `autoFocus={true}` default overrides React Aria's modality focus strategy, so opening a MenuTrigger
  with ArrowUp does not land on the last item. Filed as `Grille-49w`.

## Verification

- Tests: `aria-expanded` false/true, an action closes and returns focus, Escape closes and returns focus, a second
  trigger click closes, axe on the open dialog. `npm test` (212), typecheck and lint pass.
- Review screenshots of both fixtures checked: pressed trigger, popover below it in the `ui-popover` skin.

## Lessons

- components.md: "Focus returns to a React Aria trigger a tick after its popup unmounts; assert it with `waitFor`"
