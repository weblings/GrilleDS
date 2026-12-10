# Card buttons, SegmentedControl fill, Disclosure heading, Spinner icon size

Id: 2026-12-09-card-buttons-and-small-fixes

Grille-sar.40, Grille-sar.41, Grille-sar.42, Grille-sar.43. Shipped in 0.2.3-dev.10.

- Card: secondary Buttons inside take `control-bg-hover` (`control-bg-active` on hover) since `control-bg` is nearly the card colour. Ghost Buttons take `text-secondary` for contrast. Primary and strong are unchanged.
- SegmentedControl `fill`: width 100% and items `flex: 1 1 0` with `space-md` side padding.
- Disclosure: `.ui-disclosure-heading` is `display: flex`, so it shrinks to the 16px trigger.
- Spinner `size="icon"`: 15px with a 2.5px border. The 24px slot Splat32 centres it in is the consumer's layout, not part of the spinner.
- Verified: typecheck, lint, tests. Not seen rendered.
- Lessons: none
