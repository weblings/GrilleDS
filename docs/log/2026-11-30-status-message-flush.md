# StatusMessage flush

Id: 2026-11-30-status-message-flush

`Grille-sar.18`. StatusMessage takes `flush`, which drops its 4px top margin. Consumer: Splat32, which reset the
margin in camera labels, toasts and list boxes.

- An opt-out, not a new default: every in-repo placement is a StatusMessage fixture that relies on the margin, and
  moving the spacing to contexts would have changed all of them.

## Verification

- Test checks `data-flush`. `npm test` (212), typecheck and lint pass. Review: all six existing StatusMessage
  fixtures Unchanged, StatusMessage / flush has no gap above the text.

## Lessons

- agent-coordination.md: "Parallel agents' `npm run review` runs overwrite one shared review-out; the coordinator
  views the screenshots"
- agent-coordination.md: "`git apply --cached --unidiff-zero` with a filtered `-U0` patch can land hunks at the wrong lines"
