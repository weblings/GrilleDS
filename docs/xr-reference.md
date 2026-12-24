# XR reference: geometry and states

Id: xr-reference
Status: evergreen reference for spatial ports of Grille (pmndrs/uikit-style panels). Values are the
web components' geometry at 1x; token names resolve through the XR token export, never by parsing CSS.

## Consuming the export

- `@weblings_things/grille/xr/tokens` (or `./xr/tokens.json`): tokens as plain values. Dimensions are
  numbers in px at 1x, durations are milliseconds, colours are hex/`rgba()` strings with references
  resolved, the shadow carries numeric parts, and `flat` mirrors every leaf by dotted path
  (`flat['size.radius.md']`).
- `@weblings_things/grille/xr/icons` (or `./xr/icons.json`): every icon keyed by kebab name with its
  viewBox and **filled** paths, plus a filled SVG per icon at `./xr/icons/<name>-filled.svg`.
  Stroked artwork is converted to filled outlines at build time; `fillOnly: false` marks an icon that
  still needs stroke support. Icons are enumerated from the package exports, so a new icon under
  `src/icons` — including state icons such as `loader-play`, `queue`, `sort`, `retry` and `loop` when
  they land — appears with no list to update.
- Scale the whole panel as one unit. Do not scale individual values: spacing, radii and type were
  tuned against each other at 1x. A common starting point is 1px = 1 unit in panel-local space, with
  the panel sized in metres by the app.

## Shared rules

### Ray states

Every interactive element has five looks, driven by the ray, not by a pointer position alone:

| State | Look |
|---|---|
| Rest | Token fill for the element (below). |
| Hover (ray over) | The web `data-hovered` fill: one step up the control ramp (`color.control.bg` → `bg-hover` → `bg-active`; primary and strong have their own ramps). Ghost elements gain the `color.control.bg` fill and default text colour. |
| Pressed (trigger held on it) | The `bg-active` step. Press fires on release over the same element, as a click does; sliding off cancels. |
| Focus | A `size.focus-ring-width` (2) ring in `color.focus.ring`, offset `size.focus-ring-offset` (2) outside the element; inset by the ring width where a container clips (joined tabs, segmented items, scroll viewports). In XR, focus means the element the ray or thumbstick navigation would act on; keep exactly one focused element per panel. |
| Disabled | The rest colours at 40% opacity (switch 50%, unavailable tab 60%), no hover or pressed change, no press. |

### Fake-disabled (soft-disabled)

An element that looks disabled but must explain itself: rest colours at 40% opacity and no hover or
pressed fill, **but** it still takes ray hover, focus and press. Press (or a dwell/hover) shows the
reason as a tooltip or message; it never runs the action. Use this when the user can fix the blocker
elsewhere; use hard disabled only when there is nothing to explain. The reason must be reachable
without a second input device.

### Scroll capture

A scrollable region captures the ray while the trigger is held or the thumbstick is deflected over
it: content follows, hover states inside freeze (no flicker as rows pass under a still ray), and
release ends capture without firing the row under the ray. Scrolling never moves panel focus. Rows
that are also pressable distinguish a scroll drag from a press by movement: past a small threshold
(about `size.space` md, 8 units) the gesture is a scroll, not a press.

### Text truncation and ASCII

- One line, clipped with an ellipsis, is the default for titles and row labels; the full text is
  available by hover/focus tooltip only when actually truncated.
- Prefer ASCII in generated or fallback text (`...` over `…`, `-` over `–`) unless the font atlas is
  known to carry the glyph: a missing glyph in XR is a blank box, not a fallback font. User content
  is shown as-is.
- Measure before truncating; never truncate by character count. Keep the last visible character
  whole and leave `size.space.sm` (6) between text and any trailing mark.

### Cover mask

Media covers (thumbnails, previews) are clipped to a rounded rectangle: `size.radius` md (8) for a
card cover, `size.radius.lg` (12) for a hero cover, all four corners when the cover is inset, top
corners only when it bleeds to the card edge. The mask clips the image, never the badges or pills
overlaid on it. A missing or loading cover shows `color.surface.media` with a centred spinner/ring
(below), not a transparent hole. Overlay text sits on `color.scrim.bg` or a solid pill, never bare
on the image.

## Components

### Card

Padding `size.space.lg` (10), radius `size.radius` md (8), fill `color.popup.bg-hover` on a page
surface. A secondary button inside a card steps up one ramp (`color.control.bg-hover`, hover
`bg-active`) so it stays visible against the card; ghost text inside a card is
`color.text.secondary`. The whole card may be one press target (ray hover lifts the fill one step);
inner controls then take precedence and the card itself does not also fire.

### Badge and live dot

Count pill: 16 tall (`size.space.xl`), at least 16 wide, side padding `size.space.xs` (4), radius
`size.radius.pill` (20), font `size.font.xs` (12) semibold, fill `color.text.error` with
`color.text.on-primary` text; warning and neutral tones swap the fill (`color.text.warning`,
`color.control.bg-hover` with default text). Counts cap at `99+` unless the app sets another cap; a
zero count draws nothing. Dot: an 8 (`size.space` md) circle in the same tones. On a button the
badge overlays the top-end corner, overhanging by about a third; in a tab or row it sits inline
after the label with `size.space.sm` (6) gap. A **live dot** is the error dot leading the label
(`size.space.sm` gap), read as ", Live" after the name. Badges never take the press and never clip:
leave clearance where a container clips its overflow.

### Pills

Two kinds, told apart by fill, not shape (both radius `size.radius.pill`, 20):

- **Action pill**: filled (`color.primary.bg` for the main action, `color.control.bg` otherwise),
  pressable, hover/pressed walk its ramp. Height follows the button sizes: 31 default, 44 touch.
  Side padding `size.tab.pad-x` (20) for tab-shaped pills, `size.control.pad-x` (12) for
  button-shaped ones.
- **State pill**: thin outline (1 unit, `color.border.default`), transparent fill, not pressable —
  it reports (queued, rendering with a percent, live with elapsed time). A live state pill carries
  the live dot and title-case text ("Live 01:23"), never all-caps. If a state can be acted on, the
  action is a separate action pill beside it, not the pill itself.

Selected tab/segmented pills use `color.primary.bg` with `color.text.on-primary`; unselected use
`color.control.bg`; segmented items sit in a `color.surface.page` trough with 2-unit gaps and
padding, radius `size.radius` md outside and `size.radius.sm` (6) per item.

### Sort dropdown

A button showing the current order with a chevron, opening a menu (below). The trigger keeps its
width when the label changes; the chevron flips while open. Direction (ascending/descending) is a
separate small toggle beside the dropdown — a lines-and-arrow glyph — not a menu row, and flipping
it does not reopen the menu. The menu lists orders only; the current one carries a check. Filtering
is a different control and a different glyph (funnel); do not merge sort and filter into one menu.

### Slider

Track height 4 (8 for a full-width slider), radius half the height, fill `color.control.bg`, filled
portion `color.strong.bg` up to the thumb. Thumb: 16 circle, `color.text.default`, centred on the
track; the ray target is the full 20-tall track band, wider than the thumb. Default track width
`size.slider.track-width` (120); compact 80; full-width stretches. Dragging captures the ray (scroll
capture rules); the value readout (`size.font.xs`, `color.text.secondary`) updates live, and the
change commits on release. Hover grows nothing — the thumb fill is already the affordance — but the
track band shows the focus ring when focused.

### Switch

Track 35x20, radius 10, padding 2; knob 16 circle, `color.text.default`, travelling 15. Off:
`color.control.bg` track. On: `color.strong.bg`. Label `size.font.sm` (13) with an optional muted
description line (`size.font.xs`, `color.text.muted`) under it; row layout puts label start, track
end. The whole row is the press target. Disabled: 50% opacity, no press. Animate track colour and
knob over 200ms unless reduced motion is preferred.

### Menu and popover

Popover: fill `color.popup.bg`, 1-unit `color.popup.border`, radius `size.radius.sm` (6), padding
`size.popup.pad` (4), shadow `shadow.popup` (in XR, a soft dark offset plane or none — never a
hard-edged copy). Offset from its anchor 8, flipping to stay in view. Menu rows: padding
`size.space.sm` (6) by `size.control.pad-x` (12), radius `size.radius.sm`, font `size.font.sm`;
focused/hovered row fill `color.popup.bg-hover`; disabled row text `color.text.disabled`. A leading
icon slot is 16 (`size.icon`) wide with `size.space` md (8) gap, glyph muted; a danger row is
`color.text.error` including its icon. A check slot (`size.icon-sm`, 12) is reserved on every row of
a selectable menu. Section headings are sticky, 28 (`size.menu.heading-height`) tall,
`size.font.xs` semibold uppercase `color.text.secondary` on the popover fill. Separators are 1-unit
`color.popup.border` with `size.space.xs` (4) margins. A submenu flyout opens beside its row
(chevron `color.text.disabled` at the row end), scrolls past `size.submenu.max-height` (480) or the
space available, and Escape closes one level at a time. A menu may nest inside a popover (a job menu
inside a details popover): selecting closes only the inner menu; the outer popover stays until
Escape or an outside press.

### Spinner and ring

Spinner: 14 circle, 2-unit ring in `color.border.default` with the top arc `color.text.default`,
rotating once per second; icon size 15 with a 2.5 ring so it can replace an icon button in place.
Reduced motion: no rotation, the arc still reads as busy beside its label. Progress ring (the
determinate form): same ring, arc length is the fraction done, starting at the top and sweeping
clockwise; a percent, when shown, is centred text at `size.font.xs`, never inside the arc's path.
An indeterminate ring and a determinate ring never share a slot in the same state — pick by whether
a real fraction exists.

### Toast

Note only: a toast is transient and bottom-centred over its panel — padding `size.space` md (8) by
`size.space.xl` (16), radius `size.radius` md, popover fill/border/shadow, `size.font.sm`, one line
where possible, no icon. Success toasts auto-hide; a warning toast carries actions and stays until
dismissed. In XR a toast must not steal ray focus or block the panel behind it, and anything the
user must act on is a message row or dialog, not a toast.

### Scrollbar

Thin and quiet: a 4-unit track with no fill, thumb radius 2 in `color.control.bg-hover`, hover
`color.control.bg-active`, inset 2 from the container edge. The thumb's length is the visible
fraction (minimum 24); it appears on hover/scroll of its region and fades at rest, but its space is
always reserved so content never reflows. The ray can drag the thumb directly; dragging captures
like scrolling. No arrow buttons, no track press paging in XR — thumbstick and drag cover it.
