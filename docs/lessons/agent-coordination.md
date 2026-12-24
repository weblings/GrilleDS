# Agent coordination lessons

Id: lesson-agent-coordination

Running several agents on Grille beads at once: worktrees, node_modules, verifying and committing their
work. Aurora's `docs/lessons/agent-coordination.md` covers the general method (briefs, progress files,
per-bead commits). See [`README.md`](README.md) for filing rules.

---

## Brief every agent from Grille's common brief template, not from memory of Aurora's method
Tags: subagents, briefs, template, bd, lock, progress, coordinator
Applies-when: about to spawn the first agent of a wave on Grille beads

Grille-sar wave 3 (2026-12-04): this file pointed at Aurora's lessons for the general method, and the routing skill
fired only on verifying or handing off, so the coordinator wrote briefs without either. They told agents to claim,
note and export beads, set no build lock, gave no anchors in shared files and asked for no progress file. The icons
agent finished before a correction message reached it. The rest were redirected mid-run.

**Fix:** before the first spawn, copy `.claude/skills/engineering-hygiene-lessons/brief-common.template.md` to the
scratchpad, fill it, and point every spawn prompt at it. Settle commit authority with the owner first.

---

## Parallel agents must not each run npm install: give every worktree its node_modules before fan-out
Tags: subagents, parallel, worktree, npm-install, windows, node_modules
Applies-when: briefing more than one agent to work in separate worktrees of this repo

Grille-83g wave 1 (2026-11-17): four agents in fresh worktrees each ran `npm install` at once, as the
brief told them. On Windows the installs stalled on the shared npm cache, and each agent retried while
its first install still held `node_modules`, so ten installs piled up and stopped writing. In about 15
minutes no agent ran a single gate, and stopping the stuck processes needed the owner. The code work
itself finished fine.

**Fix:** never brief agents to install. All worktrees share HEAD's lockfile, so the coordinator either
links each worktree's `node_modules` to the main checkout's before fan-out (a junction; `cmd //c mklink /J`
from Git Bash failed with "path not found"; PowerShell `New-Item -ItemType Junction` worked, and the
full gate set then passed inside the worktree), or has agents only edit and runs every gate in the main
checkout per bead (what saved wave 1). Before `git worktree remove`, delete the junction itself
(PowerShell `(Get-Item <wt>\node_modules).Delete()` or `cmd /c rmdir <wt>\node_modules`): `git worktree remove
--force` follows the junction and empties the main checkout's `node_modules` (wave 2 teardown, 2026-11-17;
`npm ci` restored it in 4 min). Tell agents that a
failed install or build means stop and report, never retry while another install may be running.

---

## Worktrees under .claude/ need a hand-made HEAD checkout and a scoped test run in the main checkout
Tags: subagents, worktree, vitest, git, isolation, staging
Applies-when: creating worktrees for agents, or running gates in the main checkout while worktrees exist

Grille-83g wave 1 (2026-11-17): the Agent tool's worktree isolation refused every worktree because git
reported `D:/...` and the tool `d:\...`, and it had based them on an old merge (bd3909c), not HEAD. Worktrees
made with `git worktree add -b wt/<name> .claude/worktrees/<name> HEAD` worked. Two side effects: vitest's
default include also finds `.claude/worktrees/*/src/*.test.tsx`, and `.claude/worktrees/` is not gitignored.

**Fix:** create worktrees yourself at HEAD. In the main checkout run tests as
`npx vitest run --exclude '.claude/**' --exclude '**/node_modules/**'`, and stage by explicit path, never
`git add -A`. Bring an agent's work over with `git diff --binary` in the worktree (after `git add -N` for new
files) and `git apply -3` in the main checkout. Expect `docs/log/INDEX.md` to conflict when two beads each
added a row: keep both rows.

---

## Parallel agents' `npm run review` runs overwrite one shared review-out; the coordinator views the screenshots
Tags: subagents, parallel, review, screenshots, fixtures
Applies-when: briefing more than one agent in the same checkout to run `npm run review`

Grille-sar wave 1 (2026-11-30): four agents ran `npm run review` one after another under a lock, but each run
rebuilds `review-out/`. Two agents found `review-out/img` empty or missing their fixtures and handed back with no
visual check. Separately, review renders head fixture files against the base source, so a fixture file that imports
a new export fails on base and every fixture in it shows as "new", and a new fixture can show as "unchanged".

**Fix:** have agents run review only for its summary, and have the coordinator run it once after the wave and open
each new or changed fixture's PNG. Read "new" for a whole fixture file as a missing base export, not new fixtures.

---

## `git apply --cached --unidiff-zero` with a filtered `-U0` patch can land hunks at the wrong lines
Tags: git, staging, hunks, commits, subagents, git-apply
Applies-when: staging one bead's hunks of a file that other uncommitted beads also changed

Grille-sar wave 1 (2026-11-30): hunks filtered from `git diff -U0` and applied with `git apply --cached
--unidiff-zero` were placed by working-tree line numbers, not index ones. A whole test `describe` landed inside
another block. Typecheck and tests still passed, so only reading `git diff --cached` hunk headers caught it, and two
commits had to be redone from a `git reset --mixed`.

**Fix:** build the staged blob yourself: apply the chosen `-U0` hunks to `git show :<file>` at their old-side
line numbers, bottom first, then `git hash-object -w` and `git update-index --cacheinfo`. Read the staged hunk
headers before committing.

Confirmed again (Grille-sar wave 2, 2026-11-30): a hunk regex for `data-fill` also matched another bead's
`data-fill-height` block, and two beads' CSS rules landed in one hunk because their anchors were adjacent. Match on
text unique to the bead, read the staged lines (`git diff --cached`, not only `--stat`), and split a shared hunk by
lines into the staged blob. Give agents in the same CSS block anchors at least a few rules apart.

---

## Check the branch and the index yourself before the first commit; the session-start git status goes stale
Tags: git, branch, staging, commits, coordinator, owner-work
Applies-when: committing in a session that started a while ago, or after the owner has been working in the same checkout

Grille-sar wave 1 (2026-11-30): the session-start status said `dev`, but the owner had switched to
`feat/0.2.3_Splat32Requests` before the first commit, and the coordinator's summary then named the wrong branch.
The owner had also staged their own release-log update, which would have gone into the first bead's commit.

**Fix:** run `git status -sb` and `git diff --cached --stat` before the first commit of a wave. Report the branch from
that output. Ask the owner about staged work you did not stage yourself before you commit anything.

---

## A `checkout-index` snapshot needs the generated, gitignored files too
Tags: git, staging, snapshot, typecheck, tokens, verification
Applies-when: testing a staged snapshot of this repo outside the main checkout

Grille-sar wave 1 (2026-11-30): a snapshot made with `git checkout-index -a` failed typecheck on
`viewer/Tokens.fixture.tsx`, because `viewer/generated/` and `src/tokens/` come from `build:tokens` and are not
tracked. The staged code was fine.

**Fix:** after `checkout-index`, copy `viewer/generated` and `src/tokens` from the main checkout (or run
`npm run build:tokens` in the snapshot), then link `node_modules`.

---

## Agents sharing a tree put new tests and styles at assigned anchors, not at file ends
Tags: subagents, parallel, staging, hunks, tests, css, briefs
Applies-when: briefing more than one agent that adds tests, styles or exports to the same files

Grille-sar wave 1 (2026-11-30): every agent added to `src/ui.test.tsx` and `src/styles/ui.css`. Edits inside each
component's own describe or rule block stayed separate hunks and could be committed per bead. Additions appended at
the same file end would have merged into one hunk. Full `npm test` runs taken while another agent was mid-edit also
failed transiently and passed on re-run.

**Fix:** in each brief, give a new component its own `src/<Name>.test.tsx` and name the existing rule or export
line its CSS and `index.ts` line go after. Take full test runs under the same lock as build and review, and treat a
failure in another agent's area as theirs: re-run once before reporting it.

---

## An acceptance item an agent marks "my call, not tested" is the coordinator's to test before committing
Tags: subagents, verification, acceptance, screenshots, hand-back, review
Applies-when: a hand-back leaves an acceptance line unverified, or explains a Changed fixture outside its own area

Grille-sar.10 (2026-12-01): the acceptance said to decide squareChat by screenshot. The agent left it out
"untested". A one-run comparison (the icon as is and with `tight` side by side in one fixture) showed it was the one
oversized mark, so it shipped tight. In the same wave the Dialog agent put another fixture's change down to Button
edits; base and head screenshots showed it came from the fields bead.

**Fix:** before committing, check each unverified acceptance line yourself, and attribute Changed fixtures from their
base and head PNGs, not from an agent's reading of the diff.

---

## Read a spike's measurements, not only its recommendation
Tags: spike, subagents, decisions, options, owner
Applies-when: presenting a spike agent's options to the owner for a decision

Grille-sar.10 (2026-11-30): the spike recommended dropping the overhang for every icon in a text Button. Its own ink
table (Zest icons fill about 0.92 of their viewBox, Vidstack 0.44 to 0.66) and screenshot pointed at a smaller fix
it had not listed: the existing `tight` flag on four Zest icons. The owner chose that, with no API or CSS change.

**Fix:** read the spike's data and images before relaying its options, and add any option they support that it
missed. Brief spikes to report raw measurements, not only conclusions.

---

## A stop-and-report gate in the brief keeps a risky bead from building on a bad route
Tags: briefs, subagents, react-aria, focus, gate, design
Applies-when: a bead may need patching a dependency, global listeners or internals to meet its acceptance

Grille-sar.8 (2026-11-30): the brief told the agent to stop and hand back options, with no code, if the only routes
to Tab into a MessageArea meant patching React Aria internals or a global key listener. It checked the route first,
found one on public APIs (zero-size tab stops), and named its trade-offs in the report for the owner.

**Fix:** for a bead whose acceptance may push toward internals, name the routes that are off limits in the brief and
ask for options instead of code if only those remain.

---

## A piped command inside the lock reports the pipe's exit code
Tags: subagents, lock, bash, pipefail, exit-code, briefs
Applies-when: an agent wraps `npm test` or `npm run review` in the build lock and pipes it through `tail` or `grep`

Grille-sar wave 2 (2026-11-30): two agents ran `<cmd> | tail; rc=$?` inside the lock, so `rc` was tail's 0 and
the command's own failure or success went unreported. One also left the lock held and released it by hand.

**Fix:** put `set -o pipefail` in the brief's lock rule, or redirect output to a file and tail it afterwards.

---

## A Python text-mode rewrite turns a CRLF file into LF
Tags: subagents, line-endings, crlf, python, windows
Applies-when: an agent or script rewrites a tracked file with Python or another tool that normalises newlines

Grille-sar wave 4 (2026-12-08): `Switch.tsx`, `Disclosure.fixture.tsx` and `CHANGELOG.txt` came back from agents as LF in
a CRLF working tree, and the Button agent caught the same on `Button.tsx` from a Python text-mode write. autocrlf
hides it in `git diff`, so only `file` or `git ls-files --eol` showed it.

**Fix:** in briefs, have agents edit with the Edit tool, or read and write bytes (`newline=''`). Check `git ls-files --eol`
on touched files before staging.

---

## bd dolt push on Windows ignores shell credentials; push the embeddeddolt dir with standalone dolt
Tags: beads, dolt, sync, windows, credentials, git-remotes
Applies-when: seeding or pushing refs/dolt/data from a Windows clone where `git push` works but `bd dolt push` fails

Grille-ecp seed (2026-12-11): `bd140 dolt push` failed Error 1105 on every route — HTTPS with GCM-cached credentials,
HTTPS with `DOLT_REMOTE_USER`/`DOLT_REMOTE_PASSWORD` filled from `git credential fill`, SSH with no ssh-agent, and with
standalone Dolt 2.6.0 on PATH. The embedded-engine push does not use shell or git credential helpers. Standalone
`dolt push origin main` inside `.beads\embeddeddolt\<Db>` shells out to `git` and succeeded from the owner terminal.

**Fix:** check `bd dolt status` for embedded mode, stage standalone Dolt 2.6.0 side-by-side, and push from the data
directory in a terminal whose `git` auth works. Verify with `git ls-remote origin refs/dolt/data`.

---

## Verify the fetched SHA before importing or seeding, not just fetch success
Tags: beads, dolt, git, fetch, sandbox, ssh, credentials
Applies-when: pulling a remote bead or branch into a clone whose local remote-tracking ref may be stale

Grille-ecp (2026-12-11) was invisible locally for two rounds: the local `origin/muse/beads-dolt-remote-trial` ref was
stale at the dev tip, and a sandboxed fetch failed on SSH port 22 while pipelines hid the failure. Escalated fetches
moved the ref each time, and only an exact `rev-parse` match against the expected SHA cleared the merge/import/seed
gate. The sandbox shell also has a different git credential profile than the owner terminal.

**Fix:** fetch (escalate when SSH is denied), `rev-parse` the remote ref, and stop unless it equals the expected SHA.
Treat sandbox auth failures as environment facts and retry from the owner terminal, not as repo failures.

---

## Cross-replica bead claims settle last-write-wins; verify assignee after sync
Tags: beads, dolt, sync, claims, multi-agent
Applies-when: two clones/agents may claim the same bead inside one sync interval

Grille-h05 race (2026-12-11): both replicas claimed before either synced; both local claims succeeded.
Sync auto-merged with a Notice that assignee/updated_at/started_at settled last-write-wins — the later
claim won, no conflict halt. The loser only learned on its next sync, when the assignee had flipped.

**Fix:** claim protocol is load-bearing: `bd sync` exit 0, claim, `bd sync` immediately, verify the
assignee is still you, only then work.

---

## A same-bead conflict halts all sync behind it until an operator resolves
Tags: beads, dolt, sync, conflicts, multi-agent
Applies-when: two replicas divergently edit the same bead between syncs

Grille-g4c (2026-12-11): divergent title/notes edits made `bd sync` exit 2, nothing pushed, working
set restored, no local work lost — but an unrelated offline-queued bead could not sync until the
conflict was resolved with `bd vc merge origin/main --strategy theirs` (row-level, one side lost).

**Fix:** claim before editing and sync often to avoid divergent edits; on exit 2 stop and alert a
human, never auto-resolve or force.

---

## Parallel batches that share a component name need the name assigned in the brief

Tags: subagents, parallel, naming, merge, coordinator
Applies-when: splitting one epic across parallel worktrees where two beads could claim the same component name

Grille-bq9 wave (2026-12-24): the Badge-family bead and the Tabs/Button badge-slot bead ran in
separate worktrees and each created `src/Badge.tsx` with a different API (label pill vs count/dot),
plus colliding `ui-badge` CSS. Both were internally correct; the coordinator unified them into one
discriminated component at merge, which cost more than assigning the shared name and shape in the
briefs would have.

**Fix:** when fanning out, scan the bead list for shared nouns (Badge, Toast, Card) and assign each
name's owner and API shape in every brief that touches it, or sequence those beads in one batch.
