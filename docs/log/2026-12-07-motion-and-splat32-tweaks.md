# Motion tokens and Splat32 tweaks

Id: 2026-12-07-motion-and-splat32-tweaks

Grille-sar.29 (from Splat32-ua7). Shipped in 0.2.3-dev.5, see [[2026-12-07-release-0-2-3-dev-5]].

- Motion tokens: duration fast and move, easing fast and move. Chevrons use fast, only without reduced motion. Switch stays at 0.2s. No spring token, as nothing here takes a gesture.
- ProgressBar without a value sweeps, timed off the page clock. Holding the sweep to the end of its pass is left to the consumer, whose text changes with it.
- Dialog close button on the title row, muted neutral empty ActionList message, webLinkIcon.
- Not built: a Disclosure header holding a thumbnail and buttons (proposed to wait for a second consumer).
- Verified: build, typecheck, lint, tests (--maxWorkers=2, as the default run hit worker start timeouts), review screenshots of the close-button dialogs. Review runs with reduced motion, so the sweep and chevron timing were not watched.
- Lessons: none
