# Zest icons drawn at their layout box

Id: 2026-12-01-zest-icons-tight

`Grille-sar.10`. circledInfo, circledExclamation, warning and squareChat now set `tight`, so they draw at their
layout box with no overhang. Consumer: Splat32's chip, info button and message marks, which zeroed the overhang in
app CSS. Approach D, chosen by the owner after a spike.

- Spike finding: Zest's icons fill about 0.86 to 0.94 of their viewBox against 0.44 to 0.66 for Vidstack, so the
  one global overhang that makes Vidstack read at text weight drew these about 22px tall beside 12px text.
- Rejected: dropping the overhang for every icon in a text Button (lightens Vidstack icons), an opt-in
  `size="text"`, and a per-icon ink scale on all 27 icons.
- squareChat was checked by screenshot beside the other three: without `tight` it was the one oversized mark.
- No CSS or API change. Vidstack icons and dotIcon are unchanged. Callout and StatusMessage already drew icons at
  the layout box.
- Not covered, left to the app unless a new bead: the `.rec` dot box, the `.shell-info` icon-only button and the
  48px `.cue-lead` display icon.
- Aurora sees smaller MessageRow marks and icons in buttons; `Aurora-edux` covers the check.

## Verification

- Review against 573c880: changed fixtures are the Icon fixtures, every MessageRow row (smaller mark), and the
  dialog hint marks. Callout, StatusMessage, Button, Select and Disclosure fixtures Unchanged. New fixtures show the
  icons beside 12, 13 and 15px text, in buttons and as MessageRow marks. Screenshots viewed.
- Test: the four icons carry `tight` and `data-tight`, dotIcon does not. Typecheck, 256 tests and lint pass.

## Lessons

- css-tokens.md: the tight-artwork entry no longer says no shipped icon uses `tight`.
