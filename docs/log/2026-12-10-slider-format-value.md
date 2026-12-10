# Slider: formatValue

Id: 2026-12-10-slider-format-value

Grille-sar.47. Shipped in 0.2.3-dev.12.

- `Slider.formatValue` (`(value) => string`) drives the visible `SliderOutput` (header or inline) and the thumb's `aria-valuetext`, so `${v}×` reads as "2×".
- React Aria's `useSliderThumb` sets `aria-valuetext` after merging props, so a prop on `SliderThumb` is overwritten. A layout effect writes it onto the input (via `inputRef`) after every commit instead.
- Fixtures: "Slider, formatted value" and "Slider, full width, formatted value". Test covers both layouts.
- Verified: typecheck, Slider tests. Full `ui.test.tsx` has one failure, the icon count (expects 35, gets 37), from the uncommitted icon edits already in the tree. Lint was not completed (stalled). Not seen rendered.
- Lessons: none
