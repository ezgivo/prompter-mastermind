# Token benchmark: with and without a plan

**Result: in this test the skill used more tokens, not fewer.** For one small one-page website, planning plus building with the plan used 5.6 times the tokens and 4.6 times the cost of asking for the page directly. This test gives no support for a claim that the skill saves tokens.

One run per side. Treat the figures as a single observation, not an average.

## What was compared

Request: "a one-page website for a local game jam", with the same fixed answers (sections, plain HTML and CSS, invented event name) and the same acceptance criteria on both sides: all five sections present, usable at 375 px width, register link works, no console errors.

| Side | Runs |
|---|---|
| With the plan | planning session, then step 01 (build), then step 02 (verify and fix), each a fresh session |
| Without the plan | one session that gets the request, answers and criteria, and is asked to check the criteria before finishing |

## Method

- Claude Code 2.1.332, headless (`claude -p --output-format json`), model `claude-sonnet-5-5` on both sides.
- The three build sessions used `--effort medium --strict-mcp-config --setting-sources project --permission-mode acceptEdits --allowedTools Bash --max-budget-usd 1`, each side in its own folder outside this repository.
- Step 01 and step 02 received the text of their step prompt files as the input.
- Numbers come from the `usage` and `total_cost_usd` fields of each run's JSON output. Cost is the list price the tool reports.

## Numbers

| Run | Turns | Input | Cache write | Cache read | Output | All tokens | Cost (USD) |
|---|---:|---:|---:|---:|---:|---:|---:|
| Planning | 11 | 8 | 43,416 | 180,553 | 8,504 | 232,481 | 0.2768 |
| Step 01, build | 10 | 14 | 20,138 | 243,106 | 7,561 | 270,819 | 0.1805 |
| Step 02, verify and fix | 11 | 14 | 23,110 | 269,899 | 5,178 | 298,201 | 0.1712 |
| **With the plan, total** | 32 | 36 | 86,664 | 693,558 | 21,243 | **801,501** | **0.6285** |
| **Without the plan** | 7 | 8 | 15,464 | 120,295 | 6,171 | **141,938** | **0.1356** |

| Comparison (with ÷ without) | All tokens | Output tokens | Cost |
|---|---:|---:|---:|
| Including planning | 5.6× | 3.4× | 4.6× |
| Build steps only (01 + 02) | 4.0× | 2.1× | 2.6× |

Most tokens are cache reads, which are billed far below other input. That is why the cost ratio is lower than the token ratio.

## Did both pages pass?

Yes. After the runs, both pages were checked the same way in a browser at 375 px width, with all FAQ entries open:

| Check | With the plan | Without the plan |
|---|---|---|
| Five sections visible | pass | pass |
| Page width at 375 px | 375, no horizontal scroll | 375, no horizontal scroll |
| Links to `https://example.com` | 2 | 2 |
| Console errors | none | none |

The register link was checked by its address in this pass; each side's own session reported that clicking it reached `https://example.com`.

## What the plan side did that the other did not

The plan side also produced a written spec, agent rules, step prompts and a status page. Its spec had more requirements than the four acceptance criteria, and its separate verification step checked them (for example keyboard focus and text contrast) and made one fix. This test did not score page quality or the value of those extras.

## Limits of this test

- One run per side. Token use varies between runs; no spread was measured.
- One very small task that fits easily in a single session. The test says nothing about large or multi-day work, where context grows and sessions get restarted.
- No rework was needed: nobody changed requirements, resumed after a break or fixed a wrong direction.
- The planning session was measured earlier, separately from the three build runs. Its answers were given in one message (no back-and-forth interview), and its exact command flags were not recorded, so its settings may differ.
- In the planning session, permission to write the `/next` command file was denied, so that file was not created. The build runs did not need it.
- The raw JSON files are not published, because they contain local paths and session identifiers.
