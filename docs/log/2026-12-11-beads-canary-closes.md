# Canary closes recorded: claim race, conflict, offline queue, sync propagation

Id: 2026-12-11-beads-canary-closes

`Grille-28a`, `Grille-g4c`, `Grille-h05`, `Grille-ybo`. Throwaway canaries for
`Grille-ecp`, closed on Muse VM replicas and merged into this clone by Dolt
pull. Recorded here because the refreshed `.beads/issues.jsonl` export carries
their closes into git for the first time.

- `Grille-h05` (claim race VM replica A vs B): closed, "Claim race test
  complete: later claim won LWW". Assignee muse-vm-b.
- `Grille-g4c` (canary conflict: A title) and `Grille-28a` (offline-queued
  bead from B): both closed, "Conflict+offline canary complete".
- `Grille-ybo` (sync propagation VM to Ember): claimed on Muse VM, seen
  IN_PROGRESS on Ember after pull, noted and closed by Ember (plain close
  refused on assignee muse-vm; closed with bd's suggested `--force`
  override, assignee unchanged).
- `Grille-8w2` (jwq wrapper round-trip canary): created and pushed by the
  Ember wrapper, confirmed and closed on Muse VM. Its close reached this
  clone's export via the Dolt pull merged with the trial branch tip.

The same commit adds `scripts/bd-sync.ps1`, the Ember-side sync wrapper for
`Grille-jwq` (standalone Dolt pull/push with surfaced exit codes).

## Verification

- `bd140 show` on each bead: CLOSED with the close reasons above.
- `bd140 stats` after pull: 151 total.
- Pre-commit close gate and doc checkers run on this commit.

## Lessons

- bd dolt push on Windows ignores shell credentials; push the embeddeddolt dir with standalone dolt
- Verify the fetched SHA before importing or seeding, not just fetch success
