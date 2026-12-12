# Icons: repeat-on and live

Id: 2026-12-08-icons-repeat-on-and-live

Grille-sar.37. Shipped in 0.2.3-dev.7, see [[2026-12-08-release-0-2-3-dev-7]].

- `repeatOnIcon`: Vidstack media-icons 0.10.0 `raw/repeat-on.svg` paths, unchanged, on a padded `-2 -2 36 36` viewBox (ink about 61%).
- `liveIcon`: the owner's broadcast mark from Zest Free `misc/rss.svg` (`Live_Modified.svg` in the Splat32 mock), transforms baked, two evenodd paths on a square 42.76 viewBox.
- THIRD_PARTY_NOTICES: repeat-on under Vidstack, live under Zest Free (MIT text, no new block).
- The icon count is asserted in `src/ui.test.tsx`, `scripts/icon-svg.test.mjs` and `scripts/vendor-icons.test.mjs`: all now 35.
- Review: `liveIcon` reads a little small and light beside the others in Buttons. Left as is for the owner to judge.
- Verified: typecheck, lint, 317 tests, build (35 svg files), review screenshots.
- Lessons: "Adding an icon means updating three icon-count tests that a name grep misses" (packaging-release.md).
