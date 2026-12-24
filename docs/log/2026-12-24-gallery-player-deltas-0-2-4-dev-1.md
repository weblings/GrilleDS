# Gallery/player deltas: Grille-bq9 wave, version 0.2.4-dev.1

Id: 2026-12-24-gallery-player-deltas-0-2-4-dev-1

Status: built 2026-12-24 on `muse/grille-bq9-gallery-deltas` off `main` (babd46b), version set to
0.2.4-dev.1 in package.json/CHANGELOG. Not tagged, not released, not on npm; no PR or merge.

## What landed

- Grille-bq9.1 RadioGroup/Radio rows; .2 neutral/success Toast pill with auto-hide policy;
  .3 state icons (loader-play, queue-list, sort asc/desc, retry, repeat-square, filled variants);
  .4 ProgressRing with frozen state.
- Grille-bq9.5 Button pill shape, pressed/toggle, lg/xl sizes; .6 Badge/LiveMark/StatePill/
  KindTag/UnseenDot; .7 MediaCard; .8 SplitPane.
- Grille-bq9.9 Skeleton; .10 SearchField hideLabel/clearable/collapsible; .11 Select rich options
  and SegmentedControl accessory/disabledReason; .12 success tone + MessageRow strip.
- Grille-bq9.13 Menu icon/danger slots and tested menu-in-popover nesting; .14 InfoTooltip;
  .15 Tabs/Button badge slots and tab live dot; .16 XR token/icon export (`./xr`) and
  [[xr-reference]] spec.
- Four parallel batch worktrees (P0/P1/P1/P2) merged by the coordinator. Two batches independently
  created a `Badge` component with different APIs (label pill vs count/dot); integration unified
  them into one discriminated `Badge` (children label, or count/dot) sharing the `ui-badge` class,
  count geometry scoped by `data-count`/`data-dot`.

## Verification

- Merged tree: `npm test` 477/477 (30 files), `npm run typecheck`, `npm run lint` (stylelint +
  UI boundary), `npm run build` all pass; build writes 53 icon SVGs and the XR export
  (90 tokens, 53 filled icons, state icons auto-included).
- `npm run review -- --base origin/main` fixture screenshots eyeballed for the new surfaces
  (MediaCard, RadioGroup, state icons, Button pill/toggle, Badge, ProgressRing, SearchField,
  SegmentedControl, Popup nesting). Not covered: real-device/touch, XR runtime (uikit) rendering,
  Quest geometry — consumer gates.
- Not run: `npm publish` (agents never do), tagging, release workflow.

## Lessons

- [[lesson-agent-coordination]] — parallel batches creating the same component name.
