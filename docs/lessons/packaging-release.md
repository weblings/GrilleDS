# Packaging and release lessons

Licenses, fonts and the consumer contract of the release tarball. Seeded from Aurora. See
[`README.md`](README.md) for filing rules.

---

## Vite's license output lists JS modules only, so CSS-referenced fonts ship without their license
Tags: vite, licenses, fonts, notices
Applies-when: shipping or importing a stylesheet whose `@font-face` rules pull in font files

`build.license` builds the third-party notices from the JS module graph. Importing a font
stylesheet added six Inter woff/woff2 files (~165 kB) to a consumer's bundle but no Inter or OFL
entry, and the package's `LICENSE-Inter.txt` was not copied.

**Fix:** the library must ship the OFL text with its fonts and document that consumers add it to
their embedded notices by hand when they import the font stylesheet. Ship woff2 only.

Origin: Aurora build-toolchain.md — Vite's license output lists JS modules only, so CSS-referenced fonts ship without their license.

---

## A "Zest Free" label on a vendored icon is not proof, so diff it against the zest-free tree
Tags: icons, licenses, zest, notices
Applies-when: vendoring an icon someone else handed over, or writing its origin comment and notice

Undo and redo were added "from Zest Free ... taken on the owner's word" via SVG Repo, which does not
say Free or Pro. Both turned out to match `packages/zest-pro/.../wysiwyg/undo.svg` and `redo.svg`
(Free has neither), and shipped under a Free notice for weeks.

**Fix:** list `packages/zest-free` in `32pixelsCo/zest-icons` (`gh api .../git/trees/HEAD?recursive=1`)
and compare path data before writing the notice. If the icon is only in `zest-pro`, don't ship it.

---

## npm publishes need 2FA or a granular bypass token, and CI should use trusted publishing instead
Tags: npm, publish, 2fa, tokens, oidc, trusted-publishing
Applies-when: publishing to npm by hand or adding npm publishing to the Release workflow

The first `npm publish` returned `403 Forbidden ... Two-factor authentication or granular access token
with bypass 2fa enabled is required` (and a `401` before login) until the account had 2FA on for
"Authorization and publishing" and `npm login` was rerun. Classic tokens are gone (revoked Dec 2025);
CI write tokens must be granular with Bypass 2FA and last 90 days at most. A published version can
never be reused.

**Fix:** enable 2FA, re-login, publish the GitHub release asset (`npm publish ./weblings_things-grille-X.Y.Z.tgz`)
so npm and GitHub carry the same bytes. For CI use npm trusted publishing (OIDC): npm CLI 11.5.1+, Node 22.14+,
`id-token: write`, no caching, and `repository.url` matching the repo; new configs default to staged
publish and expire if unused for 2 days (Grille-4kh).

Origin: Grille-4ve, first npm publish of @weblings_things/grille 0.2.1.

---

## Adding an icon means updating three icon-count tests that a name grep misses
Tags: icons, tests, svg-export, counts
Applies-when: adding or removing an icon in src/icons

Grille-sar.37 (2026-12-08): the agent grepped for an existing icon's name to find every place an icon is listed. The
count is also asserted in `src/ui.test.tsx` (Icon describe), `scripts/icon-svg.test.mjs` and
`scripts/vendor-icons.test.mjs`, which count rather than list, so the grep missed them and the full run failed.

**Fix:** bump the count in all three, and check `npm run build` reports the new svg file count.

---

## A bead's raw/ filename may not exist in the pinned icon package, so list the tree before writing the origin comment
Tags: icons, licenses, notices
Applies-when: vendoring an icon someone else handed over, or writing its origin comment and notice

Grille-sar.49 cited Vidstack `raw/no-eye.svg`, but the pinned media-icons 0.10.0 tree has no such
file (only `raw/eye.svg`), so a comment claiming it would point nowhere. The outline in
`src/icons/noEye.ts` is the filled outline from `raw/eye.svg`, and the comment says exactly that.

**Fix:** `ls node_modules/<pkg>/raw` for the exact filename before writing the origin comment and
notice; when the named file is absent, cite the file actually used.

Origin: Grille-sar.49.
