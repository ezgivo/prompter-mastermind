# 01 · Build the page
Model: sonnet · Effort: medium · After: — · Mode: direct

<context>This step produces the whole website. Read: plan/PROJECT.md items G1–G8, K1–K3, V1–V6. If CLAUDE.md is not already loaded, read it first.</context>
<task>Write the finished one-page site for Pixel Weekend Jam in plain HTML and CSS.</task>
<inputs>Only the PROJECT.md items above. Write the page copy yourself from V1–V4; no lorem ipsum.</inputs>
<limits>Out of scope: JavaScript, frameworks, external resources, accounts, payments, analytics, deployment. Ask first: adding any file other than index.html and styles.css.</limits>
<output>index.html and styles.css in the project root. Section ids in this order: hero, schedule, rules, faq, register.</output>
<check>1) `grep -oE 'id="(hero|schedule|rules|faq|register)"' index.html` lists all five ids. 2) `grep -o 'href="https://example.com"' index.html` returns at least two lines. 3) Open the page at 375 px width if a browser is available: no horizontal scrolling. Report each command and a one-line result; say so if the browser check was not possible.</check>
