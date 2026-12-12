# Beads Dolt remote seeded from Ember clone

Id: 2026-12-11-beads-dolt-seed

`Grille-ecp` trial, seed step only. The trial bead stays open. Next: VM
bootstrap/pull canary, claim race, conflict and cadence tests (see the bead's
acceptance criteria and notes).

## Identity and migration state

- `BEADS_ACTOR=muse-ember` in the PowerShell profile; `node_id=muse-ember`
  in per-machine `~/.config/bd/config.yaml` (not committed).
- bd 1.4.0 runs side-by-side from `..\beads-v1.4.0\extracted\bd.exe`. This
  store is migrated (schema v74). Global bd 1.3.1 must not touch it. Other
  repos stay on 1.3.1 until their own backup and migrate.
- Pre-migration backup lives outside the repo at
  `..\Grille-beads-backup-2026-12-11\` (export-all plus a Dolt backup sync).

## Seed

- Fetch gate: `origin/muse/beads-dolt-remote-trial` verified at
  `b63b6a939419dc36bb8d8ac67600554ebaa74f0a` before merge, import or seed.
  Fast-forward only. Import of the explicit `.beads/issues.jsonl` applied the
  seeding-approval notes. Stats: 145 total, 7 open, 2 in progress,
  1 blocked, 136 closed, 6 ready. `bd memories` empty before seeding.
- `bd140 dolt remote add origin git+https://github.com/weblings/GrilleDS.git`
  registered the remote in the Dolt DB. Persisting `sync.remote` to
  `.beads/config.yaml` failed with Access denied in both the agent sandbox
  and the owner terminal. Harmless here because `b63b6a9` already commits
  the same value at config.yaml line 74.
- `bd140 dolt push` failed with Error 1105 on every route tried: HTTPS with
  GCM-cached credentials, HTTPS with `DOLT_REMOTE_USER`/`DOLT_REMOTE_PASSWORD`
  filled from `git credential fill`, SSH (no ssh-agent running), and with
  standalone Dolt 2.6.0 on PATH. The embedded-engine push does not pick up
  shell credentials the way `git push` does.
- Seeding completed with standalone Dolt 2.6.0 from the owner terminal:
  `dolt push origin main` inside `.beads\embeddeddolt\Grille`. That route
  shells out to `git`, which authenticated through Credential Manager as the
  earlier probe-branch push had.
- Published refs, verified by `git ls-remote`:
  `refs/dolt/data` at `0455bd085b0734c5b979e8688b8b7aec64bdf8e8` and
  `refs/heads/__dolt_remote_info__` at
  `a4f1853a17634917b69b7498fb3edc4687342a14`.
- Git branches untouched: `main` c0d2abda, `dev` 0f9247e, trial branch
  b63b6a9. In `dolt push origin main`, `main` is the Dolt branch; the target
  ref is `refs/dolt/data`.

## Verification

- `git ls-remote origin "refs/dolt/*" "refs/heads/__dolt_remote_info__"`:
  both refs present, exit 0.
- `bd140 stats` after seeding: 145/7/2/1/136/6, unchanged.
- `git status`: only pre-existing CRLF phantom modifications and untracked
  local files. No tracked content changed by the seed.

## Lessons

- bd dolt push on Windows ignores shell credentials; push the embeddeddolt dir with standalone dolt
- Verify the fetched SHA before importing or seeding, not just fetch success
