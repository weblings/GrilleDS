# downloadIcon

Id: 2026-12-03-download-icon

`Grille-sar.21`. `downloadIcon` is back, from Vidstack media-icons 0.10.0 `raw/download.svg`, generated
by `scripts/vendor-icons.mjs` into `src/icons/download.ts`. Consumer: the Download button on Splat32's
calibration pattern page.

- First added for Aurora in v0.2.2-dev.1 and dropped in dev.2 when Aurora no longer needed it.
- Exported from `src/icons/index.ts`, written to `dist/icons/download.svg`, listed in THIRD_PARTY_NOTICES.
- Icon-count tests go 28 to 29. Version bumped to 0.2.3-dev.3.

## Open

- Released in v0.2.3-dev.3 (GitHub prerelease, not on npm). The bead stays open until it is on npm.
- Splat32 then drops `web/src/pattern/downloadIcon.ts` and `downloadIcon.LICENSE` (Splat32-04e.14).

## Verification

- Build, 261 tests, typecheck, lint and the link check pass. `dist/icons/download.svg` was written.
- `npm run review` was not run. The path data is checked against the media-icons raw file by test.

## Lessons

- none
