# Beads Dolt sync locked on dev; trial beads closed

Id: 2026-12-11-beads-dolt-locked

`Grille-ecp`, `Grille-jwq`. PR #30 merged the trial branch to dev
(`34fd27b`, CI package + review green). Task state syncs via the public
Dolt remote (`refs/dolt/data`); `.beads/issues.jsonl` is a passive export.

- `Grille-ecp` (spike): closed GO. Proven: seeding, credential-free
  bootstrap, propagation both ways, claim race LWW, same-bead conflict
  exit-2 halt + manual resolution, offline queueing, memories sync,
  backup/restore. Credential is the muse-vm-beads GitHub App (Contents RW,
  GrilleDS only, 1h tokens) fenced from main/dev by ruleset; negative push
  rejected GH013.
- `Grille-jwq` (Ember wrapper): closed. `scripts/bd-sync.ps1` committed and
  canary-verified both directions; daily pull timer on Andrew's machine,
  hourly sync on the Muse VM; upstream report on gastownhall/beads#6472.
- Remaining: rollout decision for RockyRoad, Aurora, RockyRoadImport,
  Splat32 (per repo: App install, rulesets, bd 1.4.0 migration, audit,
  seed). Trial branch `muse/beads-dolt-remote-trial` deletable after this
  cleanup merges.

## Lessons

- agent-coordination: cross-replica claims settle last-write-wins;
  same-bead conflict halts sync and blocks queued work.

## Verification

- PR #30 checks: package success, review success.
- `bd sync` exit 0 on dev after merge, both clones' stats identical.
