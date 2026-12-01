# MessageArea above a Modal

Id: 2026-11-30-message-area

`Grille-sar.8`. New `MessageArea`: a strip that stays clickable, visible to screen readers and in the Tab cycle
while a Modal is open, and that insets the modal overlay by its height. Consumer: Splat32's join requests, which
relied on React Aria's `data-react-aria-top-layer`, a z-index and a `body:has()` rule.

- `data-react-aria-top-layer` exempts the area from `ariaHideOutside` and from the focus restore, so clicks and
  screen readers reach it. It does not put it in the modal's Tab cycle: the containment handler wraps Tab at the
  modal's edges.
- Tab is bridged by zero-size tab stops (`src/topLayer.tsx`, `FocusEdge`) at both ends of the modal and the area,
  rendered only while both are on screen. A stop redirects only when focus arrives from inside its own region. No
  React Aria internals, global listeners or monkeypatching.
- The area writes `--ui-message-area-height` on `<html>` (ResizeObserver) and the overlay pads its top by it plus
  the gutter. Apps touch no React Aria attributes.
- Known limits: the redirect target comes from a plain tabbable selector with no visibility check; one area and one
  modal are tracked, and an unmounting element clears the slot even if another replaced it. A screen reader may
  briefly announce an empty element as focus passes a stop.

## Verification

- Tests: clickable with a modal open, not aria-hidden while the page behind is, Tab and Shift+Tab cycle between the
  modal and the area, height variable set and cleared (offsetHeight stubbed), no stops without a modal, axe. The
  Modal describe checks no stops without an area. Typecheck, tests and lint pass on the staged snapshot.
- Review: only the new fixture changed. Screenshot viewed: the area is above the scrim and the modal centres below.

## Lessons

- components.md: "`data-react-aria-top-layer` keeps an element reachable by pointer and screen reader, not by Tab"
