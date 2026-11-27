Request: "a one-page website for a local game jam" (invented event; plain HTML/CSS; no accounts, payments or analytics).
Planning generated: `plan/PROJECT.md` (spec), `CLAUDE.md` (agent rules), `plan/prompts/` (2 step prompts), `plan/status.js` and `plan/STATUS.html` (status page).
Step 01 then built: `index.html` and `styles.css`. Step 02 (browser checks) is still `todo`.
The status page opens from `plan/STATUS.html` in any browser, no server needed.
The [screenshot](../../docs/assets/status-page.png) uses illustrative step states (done, doing, todo), not this folder's `status.js`.
Not included: the `/next` command file (`.claude/skills/next/SKILL.md`). The run that made these files was not allowed to write under `.claude/`; the template is in [SKILL.md](../../skills/prompter-mastermind/SKILL.md).
