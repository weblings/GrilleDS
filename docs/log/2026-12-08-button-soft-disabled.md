# Button: soft-disabled

Id: 2026-12-08-button-soft-disabled

Grille-sar.31. Shipped in 0.2.3-dev.7, see [[2026-12-08-release-0-2-3-dev-7]].

- `isSoftDisabled` sets `aria-disabled` and `data-soft-disabled` but not React Aria's `isDisabled`, so the button stays focusable and takes onPress and a Tooltip on hover and focus. `isDisabled` wins if both are set.
- It shares the disabled look. Hover and pressed fills got `:not([data-soft-disabled])` on the existing selectors.
- Verified: typecheck, lint, 317 tests, build, review (soft beside hard for each variant, matching). Not tried in Splat32.
- Lessons: "A Python text-mode rewrite turns a CRLF file into LF" (agent-coordination.md).
