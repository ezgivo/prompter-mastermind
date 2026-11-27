# Pixel Weekend Jam
A one-page website that tells visitors when and where the jam is and lets them register. Spec: plan/PROJECT.md. Read only the items a step names (G3, K2…).

## How we work
- One step per fresh session. Steps: plan/prompts/. State: plan/status.js. `/next` runs the next step.
- Build on the handoff notes in plan/status.js; don't re-explore finished work.
- Never ship or deploy anything under plan/ or .claude/.
- Plain HTML and CSS only: `index.html` and `styles.css` in the project root. No framework, build step, backend or JavaScript.
- No install, build or test commands. To view the page, open index.html in a browser.
- All page text is in English. The event is invented: no real people, organizations or venues.
- Talk to the user in their language and keep replies short.

## Ask first
- Deleting files, deploying or publishing, sending messages, spending money, adding any third-party service or dependency.

## Save tokens
- Search (grep/glob) before reading; open only what the step needs.
- For checks, show the command and a one-line result; show full output only for failures.
- Don't paste file contents into chat; describe changes in a line or two.
- Send verbose work (long logs, big test runs, wide searches) to a subagent and keep only its summary.

## When a step ends
1. In plan/status.js, set status (done or blocked), handoff (at most 3 lines: what changed, where, what the next step needs) and `updated`.
2. Append one line without reading the file: `echo "<date> · <id> · <status> · <one line>" >> plan/LOG.md`
3. If the project uses git: commit with the message "<id>: <title>".
4. Tell the user in their language, in at most 3 lines: what was done, the proof, and the next step with its model. Then: "/clear, then /next".

## Compact instructions
Keep the list of changed files, the check commands with their results, and open problems.
