# Agent coordination lessons

Id: lesson-agent-coordination

Running several agents on Grille beads at once: worktrees, node_modules, verifying and committing their
work. Aurora's `docs/lessons/agent-coordination.md` covers the general method (briefs, progress files,
per-bead commits). See [`README.md`](README.md) for filing rules.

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
