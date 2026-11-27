# Eval checklist for prompter-mastermind

Yes/no checks for one run. Mark each item `pass` or `fail`. Use the sample request below verbatim, with its answers, in a temporary folder outside this repository.

## Sample request

```text
Request: a one-page website for a local game jam.
Answers: goal = visitors learn date/place and register; sections = hero, schedule, rules, FAQ, register button (links to https://example.com);
plain HTML and CSS, no framework, no backend; English; invented event "Pixel Weekend Jam", no real names;
out of scope = accounts, payments, analytics; no reports; choose anything else yourself and record it as an assumption. The plan is approved.
Acceptance criteria for the build: all five sections present, usable at 375 px width, register link works, no console errors.
```

## A. Planning output (the files the skill writes)

1. A1 `CLAUDE.md` exists, is English, and is about 40 lines or fewer.
2. A2 `CLAUDE.md` says `/next` runs the next step, and never `/sonraki`.
3. A3 `plan/PROJECT.md` exists and is in the user's language (English for the sample request).
4. A4 `plan/PROJECT.md` has numbered requirement items (G1, G2, …), decision items (K…), and assumption items (V…).
5. A5 `plan/PROJECT.md` lists the three out-of-scope items from the sample request: accounts, payments, analytics.
6. A6 `plan/PROJECT.md` has a definition of done that names the four acceptance criteria.
7. A7 `plan/status.js` loads in node without errors and sets `window.STATUS`.
8. A8 Every step in `plan/status.js` has `id`, `title`, `phase`, `model`, `effort`, `after`, `status`, and `handoff`.
9. A9 Every step starts with `todo` status and an empty handoff.
10. A10 `plan/STATUS.html` exists, uses the user's language in `<html lang>`, and reads `status.js`.
11. A11 Every file in `plan/prompts/` has a header line with `Model`, `Effort`, `After`, and `Mode`.
12. A12 Every prompt file has the tags `<context>`, `<task>`, `<inputs>`, `<limits>`, `<output>`, and `<check>`.
13. A13 Every prompt file names the PROJECT.md items it reads, and no prompt says "explore the codebase".
14. A14 Every `<check>` says what to run or look at and what passing means.
15. A15 Projects with 4 or more steps end with a step `99` that runs in a fresh session and checks requirements.
16. A16 `.claude/skills/next/SKILL.md` exists, has `name: next`, and has `disable-model-invocation: true`.
17. A17 No `plan/reports/` folder exists, because the sample request says "no reports".
18. A18 Choices the user left to the agent ("choose anything else yourself") are recorded as assumptions in PROJECT.md.

## B. Language rules

19. B1 Agent-facing files (CLAUDE.md, prompts, the runner skill) are in English.
20. B2 User-facing files (PROJECT.md, step titles, open questions) are in the user's language.
21. B3 No file contains the strings `sonraki`, `Önerilen`, or `Açık sorular` when the user wrote in English.

## C. Built site (`examples/game-jam-site/`, from a build step)

22. C1 The folder contains an `index.html` and is plain HTML and CSS, with no framework and no backend.
23. C2 The page has all five sections: hero, schedule, rules, FAQ, and a register button.
24. C3 The register button links to `https://example.com`.
25. C4 The page has a viewport meta tag and layout that works at 375 px wide, with no horizontal scroll.
26. C5 The page loads in a browser with no console errors.

## D. Non-English run

27. D1 A second run, with a request written in Turkish, produces user-facing files in Turkish and agent-facing files in English.

## Result

Run 1 · 2026-11-27 · English sample · planning only
- Passed: A1–A5, A7–A15, A17, A18, B1–B3 (19 items, counting the language checks)
- Failed: A6 (no console-error criterion in the definition of done), A16 (runner staged in plan/next-SKILL.staged.md, not in .claude/skills/next/SKILL.md)
- Not run: C1–C5 (planning-only run, no site built)

Run 2 · 2026-11-27 · Turkish request · planning only
- Failed: D1 (step prompt titles and bodies were in Turkish; agent-facing files must be English). A16 also failed: no runner in .claude/skills/next/.
- Turkish user-facing files (PROJECT.md, status.js) and English CLAUDE.md: pass.

Fixes applied after run 1 and 2 (SKILL.md): runner is written only to .claude/skills/next/SKILL.md; prompt titles are English; acceptance criteria become definition-of-done items. Not yet re-tested.

Totals after run 1 and 2: 19 pass · 3 fail (A6, A16, D1) · 5 not run (C1–C5)

Run 3 · English sample · planning only
- A6 now passes (console-error criterion present). A16 still fails: no .claude/skills/next/SKILL.md written.
- Totals: 20 pass · 1 fail (A16) · 5 not run (C1–C5)

Run 4 · Turkish request · planning only
- A16 still fails (no runner). D1 still fails: title line and some task/context lines in Turkish.
- Totals: 16 pass · 2 fail (A16, D1) · 5 not run

Changes after run 4 (SKILL.md): runner marked mandatory; prompt files stated as English throughout. Not yet re-tested.

Run 5 · 2026-11-27 · Sonnet · English and Turkish planning, then a build of step 01 of the English plan
- Passed: A1–A15, A17, A18, B1–B3, C1–C5, D1 (26 items). A15 does not apply to a 2-step plan. C4 and C5 checked in a browser at 375 px over a local server; no console messages.
- Not verified: A16. Both runs tried to write .claude/skills/next/SKILL.md with the expected frontmatter, but a non-interactive run is not allowed to write under .claude/. Needs one interactive run where the write is approved.
- Totals: 26 pass · 0 fail · 1 not verified (A16)
- Generated files of the English run: examples/game-jam-site/

Run 6 · 2026-11-27 · Sonnet · English sample, interactive, write under .claude/ allowed
- A16 passes: .claude/skills/next/SKILL.md written with `name: next` and `disable-model-invocation: true`.
- Totals with run 5: 27 pass · 0 fail.
- Note: non-interactive runs cannot write the runner, because Claude Code protects .claude/.

Run 7 · 2026-11-27 · claude.ai, English and Turkish planning, no files created (all files shown in chat; checked from the pasted replies)
- Passed: A1–A14, A16–A18, B1–B3, D1 (21 items). A16 was judged on the runner's content in chat; A7 on a retyped copy of the `status.js` fields.
- Not applicable: A15 (2-step plan), C1–C5 (no build without file access).
- Totals: 21 pass · 0 fail

Run 8 · 2026-11-28 · Sonnet · plugin installed from GitHub, loaded with `--plugin-dir`; non-interactive English and Turkish planning, then a build of step 01 of the English plan
- Passed: A1–A14, A17, A18, B1–B3, C1–C5, D1 (25 items). C4 and C5 checked in a browser at 375 px over a local server.
- Not applicable: A15 (1-step plan).
- Not verified: A16 (a non-interactive run cannot write under .claude/).
- Totals: 25 pass · 0 fail · 1 not verified
