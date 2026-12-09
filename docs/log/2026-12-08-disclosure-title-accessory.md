# Disclosure: a control beside the title

Id: 2026-12-08-disclosure-title-accessory

Grille-sar.36. Shipped in 0.2.3-dev.7, see [[2026-12-08-release-0-2-3-dev-7]].

- `titleAccessory` renders in a new `.ui-disclosure-header` row as a sibling of the heading, so it is its own tab stop, does not toggle the panel, and stays out of the heading's name.
- Accordion: the pill background moved from the trigger to the header so the accessory sits inside the same pill, after the chevron. Existing accordion fixtures show no change.
- Verified: typecheck, lint, 317 tests, build, review screenshots (both variants, plus unchanged existing ones).
- Lessons: none
