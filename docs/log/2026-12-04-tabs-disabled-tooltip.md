# Tabs: disabled tab and tooltip per tab

Id: 2026-12-04-tabs-disabled-tooltip

`Grille-sar.23` and `Grille-sar.24`, for Splat32's capture tool (Calibrate disabled while recording, one-sentence tooltip per view).

- `TabItem` gains `isDisabled` and `tooltip`. React Aria's `isDisabled` is not used, so the tab stays focusable and reachable by tooltip.
- Tabs owns selection when uncontrolled (first enabled tab by default) and refuses a change to a disabled tab, controlled or not. `onSelectionChange` is not called for it.
- `aria-disabled="true"` is set through a callback ref, because React Aria drops it as a prop. `data-unavailable` carries the look (dimmed, `not-allowed`, no hover or press on an unselected tab).
- Tooltip is the existing `Tooltip` in standalone mode (state context), rendered inside the Tab. Open on hover (400ms), keyboard focus (immediate), or a touch tap of the selected or a disabled tab (tap again, blur or 4s closes). Esc closes it via a keydown listener on the tab element, since `Tab` takes no `onKeyDown`.
- Description: the tab's `aria-describedby` points at a span wrapping the content inside the tooltip, set only while open. `Tooltip` has no `id` prop, hence the span.
- Quirk: Tab out and Shift+Tab back returns to the disabled tab, not the selected one. Arrowing onto a disabled tab does not select it, and arrowing on selects the next tab.
- Quirk: tapping a disabled tab on touch does not move the selection, and a tapped tooltip also auto-closes after 4s since no global outside-tap listener is allowed.
- Fixtures: `disabled tab`, `disabled tab segmented`, `tooltips`. The Splat32 mock (under `Splat32/Splat32/docs/mocks/capture-tool`) was not compared.

## Open

- Shipped in [[2026-12-04-release-0-2-3-dev-4]] (GitHub prerelease, not on npm). Splat32 then drops its `.views.locked` CSS and its `.ui-tab` query for tooltips.
- An unselected disabled tab is dimmed twice (text-disabled colour and 0.6 opacity), so it reads very faint in dark mode. Owner call.
- `aria-describedby` is set by an effect after focus, so whether a screen reader announces it on arrival is untested.

## Verification

- `src/Tabs.test.tsx` (16 tests): aria-disabled and axe, click, arrows, Enter, Space, controlled and uncontrolled, default selection, hover, focus, Esc, tooltip on the disabled tab, touch tap (emulated pointer events), accessible description id.
- Not tested: real screen reader output, real touch devices (jsdom pointer events only), visual look (see review page).
- Build, 288 tests, typecheck, lint and the link check pass on the combined wave tree. `npm run review` screenshots of the three new fixtures were viewed.

## Lessons

- none. The React Aria `Tab` gaps (drops `aria-disabled`, no `onKeyDown`, render props hold no state) are recorded in `src/Tabs.tsx` comments.
