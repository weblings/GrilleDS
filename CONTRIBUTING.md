# Contributing to Grille

Grille is the React design-system library (React Aria components, design tokens, Cosmos
fixtures) that Aurora installs from npm as `@weblings_things/grille`. This file covers the workflow
around the code. Coding agents: the full rules are in [AGENTS.md](AGENTS.md).

## Tasks: beads, not TODO lists

All task tracking goes through [`bd` (beads)](https://github.com/gastownhall/beads) — no
markdown TODOs or checkboxes. Issues live in a local Dolt DB replica and sync through the
public Dolt remote (`refs/dolt/data` on this repo). Pin bd **1.4.0**; other versions must
not touch the store. Reading needs no credential: a fresh clone bootstraps the full task
graph from the public remote. Writing (claim/close/sync push) needs GitHub write access
to this repo — contributors without it can still read everything, and propose task changes
in a PR or issue for a maintainer to apply.

```sh
bd bootstrap                # fresh clone: clone the DB from the Dolt remote
bd sync                     # pull + push task state (session start/end, after claim/close)
bd ready                    # find available work
bd show <id>                # details + dependencies before editing
bd update <id> --claim      # claim work, then bd sync and verify assignee is still you
bd create --title="..." --description="..." --type=task|bug|feature --priority=2
bd close <id> --reason="..."  # only when the work is actually complete
bd export -o .beads/issues.jsonl   # passive export, before git add-ing task state
```

Beads are a public record, including history and `bd remember` memories: never put
secrets, tokens, or personal data in a bead. Never run `bd import --reinit-local`, never
export with `--include-memories`/`--all` for staging, never `bd sync --sandbox` or force
push. If `bd sync` exits 2 (merge conflict), stop and ask a maintainer — conflicts are
resolved by an operator, never auto-resolved. Windows: embedded `bd sync` currently
fails (Error 1105); use `scripts/bd-sync.ps1` there (needs bd 1.4.0 + standalone dolt
2.6.0+; point it at them with `-BdBin`/`-DoltBin` or `BD_BIN`/`DOLT_BIN` env vars).
Full protocol: [AGENTS.md](AGENTS.md).

## Version + changelog

The version's single truth is `version` in `package.json` (currently `0.2.3`).
`CHANGELOG.txt` is hand-written, newest first, one `vX.Y.Z:` header per release with `- `
bullets in consumer terms (what Aurora sees, not how it was built; prefix internal items
with `Dev -`). Bump both together in a "Version X.Y.Z; ..." commit, only when asked.

## Release

A version commit publishes nothing. Pushing the tag runs the Release workflow
(`.github/workflows/release.yml`), which attaches the tarball to a GitHub release.
Publishing to npm is manual until Grille-4kh automates it: the owner downloads the
release asset and runs `npm publish ./weblings_things-grille-X.Y.Z.tgz` (needs 2FA).

- Tag the version commit (`git tag vX.Y.Z <commit>`), then push the branch and the tag.
  The tag must match `package.json`'s version or the workflow fails.
- **Never re-tag or replace a release asset.** Consumers' lockfiles record its integrity
  hash. To fix a bad release, cut a new version (as dev.4 replaced the unpublished dev.3).
- Verify with `gh release view vX.Y.Z` and, once published, `npm view @weblings_things/grille version`.
  npm versions cannot be reused either.

## Quality gates

Before finishing, all of these must pass:

```sh
npm run build       # tokens + vite + tsc + assets
npm test            # vitest, including the fixture-per-export guard
npm run typecheck
npm run lint        # stylelint + UI-boundary check
```

Every new component export needs a Cosmos fixture (`npm run dev` to view it).

## Pre-commit doc checks

Activate once per clone:

```sh
git config core.hooksPath .beads/hooks
```

`docs/check-lessons.sh`, `docs/check-links.py` and `docs/check-close.py` are the doc-lint
checks; they join the pre-commit hook in Grille-x08.7. Until then, run them by hand after
touching docs. `--no-verify` bypasses the hook.

## Docs

[docs/README.md](docs/README.md) is the map. In short:

- `docs/planning/` — active plans; `docs/archive/` — shipped or abandoned ones, kept as history.
- `docs/lessons/` — non-obvious gotchas, each entry with `Tags:`/`Applies-when:` lines; filing
  rules in [docs/lessons/README.md](docs/lessons/README.md).
- `docs/log/` — dated file plus a `docs/log/INDEX.md` row when a milestone closes or pauses.
- Cite other docs as `[[id]]` (each doc has an `Id:` line under its H1), not by path.
  [docs/_ids.md](docs/_ids.md) maps ids to current paths; it's generated, don't hand-edit.
