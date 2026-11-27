# Writing a good kickoff prompt

A kickoff prompt is what you give an agent to start a project or a big task. These are the rules this skill follows. Use them when you write prompts by hand, or when you propose changes to the skill. Sources are listed in [resources.md](resources.md).

## Before you write

**1. State the goal and who it is for.**
Why: an agent that knows the purpose makes better choices where you gave no instruction.
Example: "A one-page site so students can find the schedule and register for our game jam."

**2. Define done as something you can check.**
Why: without a check, "done" means the agent feels finished. A command or a visible result gives pass or fail.
Example: "No console errors, and no horizontal scroll at 375 px", not "looks good on phones".

**3. Say what is out of scope.**
Why: agents tend to add helpful extras, which cost tokens and review time.
Example: "No accounts, no payments, no analytics."

**4. Be interviewed about the hard parts.**
Why: your first description leaves gaps you cannot see. A few targeted questions are cheaper than rework.
Example: "Ask me at most 4 questions about anything that would change the result."

## The prompt itself

**5. Make it understandable with no prior context.**
Why: a fresh session knows only what is written. If a new colleague would have to ask, the agent will guess.
Example: "Fix the date format in `schedule.html`", not "fix the thing we discussed".

**6. Give the reason with each important rule.**
Why: a reason lets the agent apply the rule to cases you did not list.
Example: "Keep it plain HTML, because a volunteer without a build setup will maintain it."

**7. Name the files and items to read.**
Why: "explore the codebase" fills the context with material the task does not need.
Example: "Read requirements G2 and G3 and `styles.css`."

**8. Use direct verbs.**
Why: a request for suggestions tends to produce suggestions, not changes.
Example: "Change the header", not "can you suggest improvements to the header?"

**9. Describe the output.**
Why: format, location and length are cheap to state and expensive to redo.
Example: "Write `docs/setup.md`, at most 60 lines."

**10. Separate the parts with headings or tags.**
Why: the agent can tell background from the task and from the limits.
Example: `<context>`, `<task>`, `<limits>`, `<check>`.

## Keeping it small

**11. One step, one clear output.**
Why: a long session carries its whole history, and quality drops as the context fills.
Example: "Build the page" and "check the page against the spec" are two sessions.

**12. Keep always-loaded rules short.**
Why: files such as `CLAUDE.md` are paid for in every session. Leave out what the agent can read from the repository.
Example: keep the test command; drop a description of each folder.

**13. Pass state through files, not memory.**
Why: a new session starts empty. A short handoff note saves it from rediscovering finished work.
Example: "Page built in `index.html`; the register link is still a placeholder."

**14. Match the model to the step.**
Why: model choice strongly affects cost, and mechanical work rarely needs the strongest one.
Example: a small model for applying a template, the strongest for an architecture decision.

## Safety and verification

**15. List what the agent must ask about first.**
Why: deleting, publishing, sending and spending are hard to undo.
Example: "Ask before you push or install anything."

**16. Tell the agent how to check its work and show proof.**
Why: command output is evidence; the word "done" is not.
Example: "Run the tests and report the command with a one-line result."

**17. End a larger project with an independent check.**
Why: the session that built something tends to overlook the same gaps twice.
Example: a fresh session compares the result with the spec and reports only requirement gaps.

## When not to plan

**18. Skip the plan for small tasks.**
Why: planning has its own cost. One session with one output needs only one good prompt.
Example: renaming a button does not need a spec and a status page.
