# prompter-mastermind

Describe a project once, and get a written plan that fresh Claude sessions can build one step at a time, without you re-explaining it.

![Status page of a sample plan: a progress bar, steps grouped into Build and Check columns, and one open question. The step states are illustrative.](docs/assets/status-page.png)

*The screenshot uses illustrative step states (done, doing, todo), not from a real run.*

## When to use it

Use it for work that takes several sessions or days, that you will leave and pick up later, that involves teamwork, or that someone else may take over. Each step is small, has its own check and leaves a handoff note, so progress is designed to stay easy to follow and manage, and work can be handed over between people.

Skip it for small, one-session tasks: planning adds tokens there (see Limits).

## Install

In your terminal (Claude Code 2.1.292 or later):

```bash
claude plugin install prompter-mastermind --marketplace ezgivo/prompter-mastermind
```

For claude.ai (ZIP upload), older versions, updating and removing, see [docs/install.md](docs/install.md).

## Usage

Start a new Claude Code session in your project folder and type:

```text
/prompter-mastermind
```

Then tell it what you want in your own words, for example "a one-page website for a local game jam". It then:

1. repeats back what it understood and asks only the questions that would change the result;
2. shows the goal, the definition of done and the step list, and waits for your approval;
3. writes the plan files.

To build, open a new session (or `/clear`) and type `/next`. It runs the next step, runs that step's check and records the result. Open `plan/STATUS.html` in a browser to follow progress.

See [examples/game-jam-site](examples/game-jam-site) for the files from one planning run and its first build step.

## How it works

```mermaid
flowchart LR
  A[Your rough request] --> B[Interview] --> C[Plan you approve]
  C --> D[Plan files]
  D --> E["/next in a fresh session"]
  E --> F[Check and handoff note]
  F -->|next step| E
```

| File | What it is |
|---|---|
| `plan/PROJECT.md` | the spec, in your language |
| `CLAUDE.md` | short rules every session loads |
| `plan/prompts/` | one self-contained prompt per step, with a suggested model and a check |
| `plan/status.js`, `plan/STATUS.html` | step states and handoff notes, and a page that shows them |
| `plan/LOG.md` | one line per finished step |
| `.claude/skills/next/SKILL.md` | the `/next` command for this project |

A project that needs reports also gets `plan/reports/`. Small one-session tasks get a single prompt in the chat instead of files.

## How it differs

This skill plans a whole project for later sessions. It does not build the project in the planning session. Other tools cover nearby ground and may fit you better:

- [github/spec-kit](https://github.com/github/spec-kit): a spec-driven toolkit that goes from principles to specification, plan, tasks and implementation.
- [Fission-AI/OpenSpec](https://github.com/Fission-AI/OpenSpec): spec-driven development where each change gets its own proposal, design and task list.
- [bmad-code-org/BMAD-METHOD](https://github.com/bmad-code-org/BMAD-METHOD): an agile method with agent roles that scales planning depth to the change.
- [Sorbh/interview-me](https://github.com/Sorbh/interview-me): a skill that interviews you one question at a time and writes a spec.
- [nidhinjs/prompt-master](https://github.com/nidhinjs/prompt-master): turns a rough request into a single prompt for a chosen tool.

More reading is in [docs/resources.md](docs/resources.md), and the prompt-writing rules the skill follows are in [docs/guidelines.md](docs/guidelines.md).

## Limits

- **It did not save tokens in our test.** For one small one-page website, planning plus building used 5.6 times the tokens and 4.6 times the cost of asking for the page directly (one run per side). Large or multi-day work was not measured. See [docs/benchmark.md](docs/benchmark.md).
- For a small task that fits in one session, you probably don't need a plan.
- On claude.ai, when it cannot write files, you get them as code blocks to save yourself, and the status is a text list in the chat.
- Non-interactive runs (`claude -p`) cannot write the `/next` command, because Claude Code protects the `.claude/` folder.

## Tested with

- Claude Code (Sonnet), 2026-11-27: 27 of 27 checks in [eval.md](skills/prompter-mastermind/eval.md) passed. claude.ai, 2026-11-27: 21 of 21 applicable checks passed.
- Installed from GitHub, 2026-11-28: the `claude plugin install` command (Claude Code 2.1.332) and the `npx skills add` command both installed the skill into a clean folder. The installed plugin passed 25 checks in a non-interactive run; one did not apply and the `/next` write was not verified (see Limits).
- Planning was tried in English and Turkish; the build step only in English. Not tested: other languages, planning with other models.

## Contributing

Bug reports, ideas and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

[MIT](LICENSE)
