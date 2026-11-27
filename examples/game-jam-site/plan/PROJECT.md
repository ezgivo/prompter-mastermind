# Pixel Weekend Jam
> A one-page website where visitors learn the date and place of a local game jam and register. · Type: build · Updated: 2026-11-27

## Goal and audience
Local hobbyists, students and developers learn when and where the jam is, what the rules are, and how to register.

## Main flow
Visitor opens the page → sees name, date and place in the hero → reads schedule, rules, FAQ → clicks Register → arrives at https://example.com.

## Requirements
- G1 Hero: event name "Pixel Weekend Jam", date, place, one-line description, Register button.
- G2 Schedule: both days, with times and activities.
- G3 Rules: 5 to 7 short rules.
- G4 FAQ: 5 to 6 questions with answers.
- G5 Register button: a link styled as a button, `href="https://example.com"`, in the hero and again in its own section after the FAQ.
- G6 Usable at 375 px width: no horizontal scrolling, body text at least 16 px, tap targets at least 44 px high.
- G7 No console errors and no failed resource requests.
- G8 Accessible basics: `lang="en"`, viewport meta, one h1, semantic landmarks, visible keyboard focus, text contrast at least 4.5:1.

## Out of scope
Accounts, payments, analytics, backend, frameworks, JavaScript, reports, deployment.

## Constraints
Plain HTML and CSS. English. Invented event; no real names of people, organizations or venues.

## Decisions
- K1 Two files in the root, `index.html` and `styles.css` — reason: simplest to host and edit.
- K2 No external fonts, images or scripts; favicon is an inline `data:` SVG — reason: no failed requests, no third parties.
- K3 FAQ uses `<details>`/`<summary>` — reason: collapsible without JavaScript.

## Assumptions
All chosen by the planner:
- V1 Date: Saturday 13 – Sunday 14 March 2027.
- V2 Place: "Maple Hall, 12 Example Street, Sampletown" (invented).
- V3 Free entry, ages 16+, teams of 1 to 5, 60 seats.
- V4 Schedule: Saturday 09:00 doors, 10:00 theme reveal and start, 13:00 lunch, 19:00 dinner; Sunday 09:00 breakfast, 14:00 submission deadline, 15:00 play session, 17:00 closing. The hall stays open overnight.
- V5 Look: dark background, bright accent colors, pixel-style touches made with CSS only, system fonts.
- V6 Navigation: simple in-page anchor links that wrap on narrow screens.

## Open questions
None.

## Reporting
None, the status page is enough.

## Tools and access
A web browser (a built-in browser tool or headless Chrome) for the checks. No MCP connectors, accounts or installs are required.

## Definition of done and end-to-end check
1. All five sections present: hero, schedule, rules, FAQ, register.
2. At 375 px width the page has no horizontal scrolling and meets G6.
3. Every Register link points to https://example.com and opens it when clicked.
4. The browser console shows no errors on load.
5. G8 holds.
