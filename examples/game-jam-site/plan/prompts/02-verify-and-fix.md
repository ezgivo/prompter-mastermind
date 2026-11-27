# 02 · Verify and fix
Model: sonnet · Effort: medium · After: 01 · Mode: direct

<context>An independent check in a fresh session that the site meets the acceptance criteria. Read: plan/PROJECT.md items G1–G8 and "Definition of done"; the handoff of 01 in plan/status.js. If CLAUDE.md is not already loaded, read it first.</context>
<task>Verify each definition-of-done item in a real browser and fix only correctness and requirement gaps, not style.</task>
<inputs>index.html, styles.css.</inputs>
<limits>Out of scope: redesign, new sections or features. Ask first: installing any tool.</limits>
<output>Fixes in index.html and styles.css only. No report file.</output>
<check>Use a built-in browser tool, or headless Chrome if present. At a true 375 px viewport (device emulation, or a 375 px wide iframe in a temporary page outside the project, because headless window sizes can be clamped wider): `document.documentElement.scrollWidth <= 375`, plus a screenshot you look at. The console has no errors on load. Each of the five sections is visible. Clicking Register reaches https://example.com (if offline, confirm the href and say the click was not tested). Check G8. Report one line per item: pass, fail or not tested. An item that was not tested is not a pass: if no browser is available, set this step to blocked and list what the user must check by hand.</check>
