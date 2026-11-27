# Resources

Reading and related projects. Descriptions are in our own words; nothing is copied from these sources. All links opened on 2026-11-27.

## Anthropic documentation

- [Prompt engineering overview](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview): set success criteria and a way to test them before tuning a prompt.
- [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices): be explicit, explain why, use examples and tags.
- [Agent Skills overview](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview): how skills load in stages and where they can be installed.
- [Skill authoring best practices](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices): keep skills concise, write a specific description, test with evaluations.
- [Claude Code best practices](https://code.claude.com/docs/en/best-practices): give the agent a pass/fail check, keep `CLAUDE.md` short, start fresh sessions.
- [Claude Code skills](https://code.claude.com/docs/en/skills): where skills live and how to control who can start them.

## Similar projects: planning and interviews

- [github/spec-kit](https://github.com/github/spec-kit): a spec-driven toolkit that goes from project principles to specification, plan, tasks and implementation.
- [Fission-AI/OpenSpec](https://github.com/Fission-AI/OpenSpec): spec-driven development where each change gets its own proposal, design and task list.
- [bmad-code-org/BMAD-METHOD](https://github.com/bmad-code-org/BMAD-METHOD): an agile method with agent roles that scales planning depth to the size of the change.
- [Sorbh/interview-me](https://github.com/Sorbh/interview-me): a skill that interviews you one question at a time, challenges contradictions and writes a spec.
- [pronovahq/prompt-workflow-architecture](https://github.com/pronovahq/prompt-workflow-architecture): a skill that interviews you and drafts a prompt, with verification required.

## Related skills: prompts and writing

- [nidhinjs/prompt-master](https://github.com/nidhinjs/prompt-master): turns a rough request into a prompt suited to a chosen tool, after a few questions.
- [petergyang/no-ai-slop](https://github.com/petergyang/no-ai-slop): a writing skill that removes stock AI phrasing; it keeps its output checks in a separate eval file.

## How this skill differs

prompter-mastermind plans a whole project for later sessions: a spec, short agent rules, one prompt per step with a suggested model, and a status page. It does not build the project. If you need a single polished prompt, or a full development framework, one of the projects above may fit better.
