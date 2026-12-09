# Switch: row layout and description line

Id: 2026-12-08-switch-row-and-description

Grille-sar.35. Shipped in 0.2.3-dev.7, see [[2026-12-08-release-0-2-3-dev-7]].

- `layout="row"` fills the container with the label at the start and the track at the end. `description` adds a muted xs line under the label, in both layouts.
- The description sits inside the `<label>`, so `aria-labelledby` points at the label text only and `aria-describedby` at the description. Otherwise the description is read as part of the name.
- Ids come from React's `useId`: the boundary check allows only `react-aria-components` in `src`.
- Verified: typecheck, lint, 317 tests, build, review (camera rows fixture). Not tried in Splat32.
- Lessons: none
