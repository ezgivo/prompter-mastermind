# Install

The skill works in Claude Code and on claude.ai.

## Claude Code

Run this in your terminal (Claude Code 2.1.292 or later):

```bash
claude plugin install prompter-mastermind --marketplace ezgivo/prompter-mastermind
```

This adds the repository as a plugin marketplace (a catalog Claude Code installs plugins from) and installs the plugin for all your projects. Inside a Claude Code session, the same command starts with `/plugin install` instead of `claude plugin install`.

On an older version, use two commands:

```bash
claude plugin marketplace add ezgivo/prompter-mastermind
```

```bash
claude plugin install prompter-mastermind@prompter-mastermind
```

Start a new session, then type `/prompter-mastermind`. The full name, `/prompter-mastermind:prompter-mastermind`, also works.

### Update or remove

```bash
claude plugin marketplace update prompter-mastermind
```

```bash
claude plugin update prompter-mastermind@prompter-mastermind
```

```bash
claude plugin uninstall prompter-mastermind@prompter-mastermind
```

### Without the plugin system

The [`skills` installer](https://github.com/vercel-labs/skills) (needs Node.js) copies the skill into the current project. Add `-g` to install it for all projects.

```bash
npx skills add ezgivo/prompter-mastermind -a claude-code -s prompter-mastermind
```

## claude.ai

Uploading a skill needs code execution to be turned on in your claude.ai settings.

1. Get the files: clone the repository, or use **Code > Download ZIP** on GitHub and unzip it.
2. From the repository folder, make the skill ZIP:

   ```bash
   (cd skills && zip -r ../prompter-mastermind.zip prompter-mastermind -x '*.DS_Store')
   ```

   Without a terminal, compress the `skills/prompter-mastermind` folder with your file manager. The ZIP must contain the folder itself, with `SKILL.md` inside it, not just the loose files.
3. On claude.ai, open [Customize > Skills](https://claude.ai/customize/skills) and upload `prompter-mastermind.zip`.
4. Make sure the skill is turned on, then start a new chat and ask for it, for example: "Use prompter-mastermind to plan my project."

To update, make a new ZIP and upload it again.
