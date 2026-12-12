# Component lessons

Focus, ARIA, popups, events and test queries for Grille's React Aria components. Seeded from
Aurora and RockyRoad (origin line on each entry). See [`README.md`](README.md) for filing rules.

---

## A non-modal panel hears Esc only with focus inside, and a host's document-level key listeners still fire from it
Tags: drawer, keyboard, focus, events
Applies-when: placing a Grille Drawer (or any non-modal panel) beside a host that listens for keys on `document`

A Drawer takes focus on its own non-input container when it opens, so a host's document-level
shortcut (a canvas's Delete/Backspace) skips only inputs and contenteditable and fires from the
drawer. The Drawer closes on Esc only through its own `onKeyDown`, so after a click elsewhere Esc
does nothing.

**Fix:** the host disables its key handling while focus is inside the panel (`onFocus`/`onBlur` on
a wrapper) and adds its own window Esc handler that yields to open menus and popups. The library
should not assume it owns the document's keys.

Origin: Aurora components.md — React Flow's Delete and Backspace fire from a drawer, and Grille's Drawer hears Esc only with focus inside.

---

## React Aria popups on a host that captures pointer or keyboard need explicit workarounds
Tags: react-aria, popover, menu, focus, keyboard
Applies-when: a Menu, Popover or Autocomplete opens over a host surface (canvas, editor) that handles pointer and keys itself

A pointer-anchored Popover (a 0x0 fixed div as `triggerRef`) works, with these gaps:

- Host key handlers at the document (Delete/Backspace) act under an open menu. Stop propagation for
  those keys only; stopping all keys also swallows Esc.
- The anchor is not focusable, so focus ends on `body` after close. Refocus the element that was
  active on open.
- The Popover does not follow a moved anchor, so key it on the pointer coordinates.
- Modal popovers (the default) need two clicks to select underneath and block wheel zoom. Use
  `isNonModal`, which then leaves a pane drag not dismissing the menu.
- A shortcut that opens a search field must call `preventDefault`, or the keypress is typed into it.

**Fix:** apply per gap as above; check each in a real browser, not jsdom.

Origin: Aurora components.md — React Aria popups on the React Flow canvas need five workarounds.

---

## Disabling the focused control drops focus to body, and focus() on a disabled control does nothing
Tags: focus, disabled, aria, keyboard
Applies-when: a control is disabled while busy and the design also returns focus to it

Disabling the focused trigger moves `activeElement` to `body`, and `focus()` on the disabled
trigger leaves focus where it was. Keyboard and screen-reader users lose their place until they
Tab back in; focus does not return when the control is re-enabled.

**Fix:** accept the loss for short waits, or use `aria-disabled="true"` and ignore clicks and keys
in the handlers. That keeps focus, but the control stays in the tab order and every input path must
be blocked by hand.

Origin: Aurora components.md — Disabling the focused control drops focus to body, and focus() on a disabled control does nothing.

---

## An ARIA pattern that commits a value on every interaction needs adapting when the commit callback has side effects
Tags: aria, listbox, select, callbacks
Applies-when: wrapping a reference interaction pattern around an `onSelect`/`onChange` that is not a cheap value assignment

The APG collapsible-listbox keyboard model is "select follows focus": each arrow press moves the
cursor and commits the option. Implemented literally it fires `onSelect` per arrow press, while a
consumer's callback may switch a device or hit a REST endpoint before the user has decided.

**Fix:** verify the real spec, then diverge deliberately. Keep `aria-activedescendant` moving live
(screen readers still announce "option 3") but fire `onSelect` and set `aria-selected` only on an
explicit commit (Enter, Space, click, Tab-out).

Origin: Aurora components.md — An ARIA pattern that commits a value on every interaction needs adapting when the commit callback has real side effects.

---

## A shared component's value-matching can silently assume every option value is a string
Tags: types, dataset, select, silent-failure
Applies-when: a reusable component compares option values against a DOM-derived value

`dataset.value` is always a string, so `options.find(o => o.value === btn.dataset.value)` never
matches a numeric option (`5 === "5"`). Clicking did nothing, with no error, until the first
caller with a non-string value appeared.

**Fix:** normalize explicitly (`String(o.value) === btn.dataset.value`), or avoid the round trip
through the DOM by keying on index. Add a numeric-valued case to the component's tests.

Origin: Aurora components.md — A shared component's internal value-matching can silently assume every caller's option value is a string.

---

## `stopPropagation()` on a popover trigger splits "close on outside click" from "close sibling popovers"
Tags: events, popover, outside-click, stopPropagation
Applies-when: implementing close-on-outside-click or close-sibling-popovers

A trigger's own click handler that stops propagation keeps the click from a single `document`
listener, forcing a separate sibling-closing mechanism. Without it, one bubble-phase document
listener with a containment check handles both, because the target's own handler has already run
and updated its state.

**Fix:** remove the `stopPropagation()` and use one bubble-phase document listener; capture phase
would see stale state.

Origin: RockyRoad desktop-dom.md — stopPropagation() on a popover trigger silently splits "close on outside click" and "close sibling popovers" into two unrelated problems.

---

## `getByRole` misses react-aria submenus; locate flyouts by attribute
Tags: testing, playwright, react-aria, submenu
Applies-when: a browser check drives a Grille `SubmenuItem` or reads output of a rebuilt backend

The open submenu's `role=menu` is not reachable by `getByRole('menu', { name })` (the check timed
out although the DOM had it). Separately, a browser check against a built app runs the binary as it
stands, so it can silently test a stale build.

**Fix:** select the flyout with `[role=menu][aria-label="..."]`, and rebuild before any check that
depends on a changed API.

Origin: Aurora webui-testing.md — A browser check against the built app needs a rebuilt binary, and `getByRole` misses react-aria submenus.

---

## Pressing a popover's trigger blur-closes it, then the trigger's toggle reopens it
Tags: react-aria, popover, focus, toggle, non-modal
Applies-when: a non-modal Popover has a trigger that toggles it open and closed

React Aria's popover closes on blur. In Chrome a press focuses the trigger, so `onOpenChange(false)`
fires first and the trigger's `onClick` toggle then sees closed and reopens. Safari does not focus
buttons on click, so it hides the bug.

**Fix:** record whether the last `pointerdown` (capture, on `document`) landed inside `triggerRef`
and ignore the close while it did. Tab out still closes. jsdom with `userEvent.click` reproduces it.

Origin: Grille-uqg.1 — Aurora editor menus flashed back open when their trigger was clicked.

---

## A menu row can't host a `TooltipTrigger`; drive `Tooltip` through its state context
Tags: react-aria, tooltip, menu, focus, testing
Applies-when: a tooltip must show for an element that is not its own focusable trigger, such as a menu row

Wrapping part of a menu row in `TooltipTrigger` + `Focusable` nests a tab stop inside the
`menuitem`, React Aria warns, and the tooltip never opens on arrow-key focus. jsdom also reports
`scrollWidth` 0, so a truncation check always says "fits" there.

**Fix:** render `Tooltip` inside `TooltipTriggerStateContext.Provider` with a hand-made `{ isOpen,
open, close }` state and `triggerRef` set to the row, opened from the row's `isFocusVisible` /
`isHovered` render props. Stub `scrollWidth` in tests and check truncation in a real browser.

Origin: Grille-cou — Aurora's long Open ▸ titles showed their full title only on hover.

---

## A test that starts a React Aria keyboard drag must end it, or every later test in the file breaks
Tags: react-aria, drag-and-drop, testing, jsdom
Applies-when: a test starts a drag (click on a `slot="drag"` button) and finishes without dropping or cancelling

React Aria's drag manager is module-global. A drag left open captured keys and focus, so 13 unrelated later tests (tabs, popovers, tooltips) failed. In jsdom, `focus()` on a drag handle inside a Tree row lands on the row, and a virtual `click()` starts the drag. Moving to a drop target and dropping did not work there (no layout).

**Fix:** end the test with `userEvent.keyboard('{Escape}')` and wait for `[data-dragging]` to go.

Wait one `requestAnimationFrame` (inside `act`) before the Escape: the drag session attaches its key listeners in a rAF, so an Escape sent as soon as the drop indicators render can be lost. That raced on a fast machine and passed on CI by timing luck, with the same 13-test cascade.

---

## Focus returns to a React Aria trigger a tick after its popup unmounts; assert it with `waitFor`
Tags: react-aria, popover, menu, dialog, focus, testing, jsdom
Applies-when: a test checks that focus goes back to a MenuTrigger or DialogTrigger button after Escape or an action

Grille-sar.7 (2026-11-30): with React Aria's MenuTrigger and DialogTrigger, the popup is gone from the DOM before
focus moves back to the trigger, so an `expect(document.activeElement).toBe(button)` right after the menu disappears
fails although the behaviour is correct.

**Fix:** `await waitFor(() => expect(document.activeElement).toBe(button))`.

---

## React Aria's ToggleButtonGroup reports a re-press of the selected item as a selection change
Tags: react-aria, toggle-button-group, segmented-control, controlled, onChange
Applies-when: wrapping ToggleButtonGroup with single selection as a controlled component that calls an app `onChange`

Grille-sar.2 (2026-11-30): with `selectionMode="single"` and `disallowEmptySelection`, pressing the already-selected
item still calls `onSelectionChange` with the same key, so a wrapper that forwards it fires the app's `onChange`
for a choice that did not change.

**Fix:** compare the new key with the current `selectedKey` and call `onChange` only when it differs.

---

## Vitest returns empty CSS for a stylesheet import unless `test.css.include` names it
Tags: vitest, css, testing, reduced-motion, vite-config
Applies-when: a test must read the text of `src/styles/ui.css`, e.g. to check a rule sits inside a media query

Grille-sar.15 (2026-11-30): a test importing `ui.css?raw` or `?inline` got an empty string, because vitest skips CSS
processing by default. `node:fs` is banned in `src/` by the boundary check, so reading the file directly was not an
option either.

**Fix:** set `test: { css: { include: [/styles\/ui\.css/] } }` in `vite.config.ts`, then import `?inline`.

---

## A wrapper that passes a React Aria prop explicitly overrides what a trigger supplies through context
Tags: react-aria, context, menu, menu-trigger, autofocus, defaults
Applies-when: a Grille wrapper gives a React Aria prop a default value and the component can also sit inside a React Aria trigger

Grille-49w (2026-11-30): Menu defaulted `autoFocus={true}`. React Aria merges context props under explicit ones,
and `mergeProps` skips only `undefined`, so the `first`/`last` strategy MenuTrigger sets on a keyboard open was lost.

**Fix:** leave the prop `undefined` when the trigger's context is present (`useContext(MenuContext) !== null`) and
apply the wrapper's default only outside it.

---

## `data-react-aria-top-layer` keeps an element reachable by pointer and screen reader, not by Tab
Tags: react-aria, modal, focus, focus-scope, top-layer, tab-order
Applies-when: something outside an open Modal must stay usable while the modal's focus containment is active

Grille-sar.8 (2026-11-30): the attribute exempts an element from `ariaHideOutside` and from FocusScope's focusin
restore, so clicks and `focus()` work there. FocusScope's Tab handler still wraps at the modal's own edges and never
moves focus out.

**Fix:** bridge with zero-size tab stops at both ends of each region, rendered only while both exist, that move
focus to the other region when focus arrives from inside their own. See `src/topLayer.tsx`.

---

## React Aria's OverlayArrow anchors to the overlay edge; the overlay supplies the along-axis offset
Tags: react-aria, tooltip, popover, arrow, overlay
Applies-when: adding an arrow to a Tooltip or Popover that must follow the trigger when the overlay shifts

Grille-sar.53: `OverlayArrow` (react-aria-components) only sets `position: absolute`, the placement
side at `100%` and a `-50%` translate on the placement axis. The along-axis `left`/`top` come from
the `arrowProps` context that `useOverlayPosition` fills (`arrowOffsetLeft`/`Top`, respecting
`arrowBoundaryOffset`), and RAC measures the arrow element itself for its size.

**Fix:** render `<OverlayArrow>` as a child of the RAC Tooltip/Popover and style placement rotation
from its `data-placement`; do not hand-measure trigger and overlay rects.
