# Common brief template (Grille)

Copy into the coordinator's scratchpad as the common brief, fill every `<...>`, and delete lines that
do not apply. Each spawn prompt names its beads and says "Read the common rules first and follow them
exactly: <path>". Edit the copy mid-run: agents spawned later pick the change up. Keep this in step
with `docs/lessons/agent-coordination.md`; a lesson that says "put X in every brief" edits this file.

---

## Common rules for every <epic> agent (Windows, Git Bash)

- Repo: D:/Users/Andrew/Documents/Coding/Grille, branch <branch>. Share the tree, no worktree. Use the uppercase D:/ path for npm and vitest.
- Read your bead from `.beads/issues.jsonl` (grep the id). DESIGN and ACCEPTANCE are the spec. Do NOT run any `bd` command. Put drafted bead notes and follow-up beads in your report.
- Do NOT commit, push, tag or stage (no `git add`, `git rm`). Leave changes in the tree. The coordinator verifies, closes and commits.
- Never run `npm install`. If an install or build fails, stop and report, do not retry.
- Build/test lock: wrap EVERY `npm run build`, full `npm test` and `npm run review` in it, released on failure too:
  `set -o pipefail; L=<scratchpad>/build.lock; until mkdir "$L" 2>/dev/null; do sleep 5; done; <cmd> > <scratchpad>/<you>-<step>.log 2>&1; rc=$?; rmdir "$L"; tail -40 <scratchpad>/<you>-<step>.log; (exit $rc)`
  Scoped runs of your own test file, typecheck and lint need no lock.
- A full test failure in another agent's area: re-run once, then report it as theirs. Do not fix, revert, stash or reformat files you did not touch.
- Shared files: add only at your assigned anchor, with small Edit-tool edits after a fresh read.
  - <agent>: tests in `src/<Name>.test.tsx`, export after the `<line>` line in src/index.ts, CSS after the `<rule>` rule in src/styles/ui.css.
- CHANGELOG.txt: one line per bead under "Unreleased:". docs/log/INDEX.md: one row per bead, keep others' rows.
- `npm run review`: at most once, for its summary only. The coordinator opens the screenshots after the wave.
- Off limits: <patching React Aria internals, global key or pointer listeners, ...>. If the acceptance can only be met that way, stop and report options instead of code.
- Node paths: C:/..., never /c/... .
- Edit with the Edit tool. If you must script an edit, read and write bytes (Python `newline=''`) so CRLF files stay CRLF.
- Code comments: 2 lines max. No em dashes or semicolons in prose.
- Progress file: append a timestamped line to <scratchpad>/progress-<bead>.txt at each milestone (spec read, code done, own tests green, gates done).
- Hand back ONCE, after your own runs finish.
- Report: files changed, each acceptance line and how it is met or why not, gate runs with results, untested items, drafted bead text, a short docs/log draft.
