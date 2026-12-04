# Tabs: joined look

Id: 2026-12-04-tabs-joined

`Grille-sar.22`, for Splat32's capture tool (view tabs attached to the toolbar below).

- `variant="joined"` on Tabs: equal-width tabs, rounded tops, 2px gap, flared foot, dimmed strip, no panel divider or padding. Ported from the Splat32 mock without its absolute-positioned tools or private `--tab-height`.
- New `actions` prop (same name as Drawer and Toast) renders controls at the right of the strip, outside the tablist, in a flex strip wrapper (`.ui-tab-strip`). Only rendered for joined.
- Height is `--ui-size-control-touch` (44px, the mock used 40px). Strip colour and flare are `--ui-tabs-strip` and `--ui-tabs-flare`, set on the root.
- The bar under the strip is app markup and must be `color.surface.raised`. The first tab has a flat left edge, so the strip must touch the container's left edge. Both are in the prop comment.
- Narrow: a container query on the strip (480px) shrinks tab padding and action gaps. Library-owned, so no viewport breakpoint. The tablist clips at the strip edge as a last resort so it never covers the actions.
- Disabled tabs keep the `data-unavailable` look on the strip colour. Tooltips are unchanged.
- Focus ring is inset in this variant, since the list clips and the selected tab meets the bar.
- Fixtures: `joined with actions`, `joined disabled and tooltips`, `joined narrow`, each with a surface-raised bar.

## Open

- Shipped in [[2026-12-04-release-0-2-3-dev-4]] (GitHub prerelease, not on npm).
- Very long labels are clipped at the strip edge, no ellipsis (it would clip the flare).
- Tab height is 44px (`size.control.touch`), not the mock's 40px. Owner call.
- In the 300px narrow fixture the last tab is clipped at the strip edge, beside the actions. It never overlaps them. Owner call on scrolling instead.

## Verification

- `src/Tabs.test.tsx` (20 tests): variant attribute, strip and actions placement, actions focusable outside the tablist, no wrapper for other variants, disabled tab and axe.
- Build, 292 tests, typecheck, lint and the link check pass. The three joined fixtures were rendered at 3x and the foot at 8x: the flare matches the mock's CSS, and a keyboard-focused disabled tab shows an unclipped inset ring with its tooltip.
- Grille has one (dark) theme, so the bead's "both themes" line was dropped from its acceptance.

## Lessons

- none
