# User-controlled terminal policy

Dev Skill Kit 3.0 follows a **generate files, print commands, let the developer run them** workflow.

## What the toolkit may do
- Inspect its own files.
- Create project directories and starter files.
- Write agent instruction files.
- Print exact commands with context and expected outcomes.

## What the toolkit must not do
- Launch a terminal, shell, subprocess or task runner.
- Install dependencies or update package managers.
- Run tests, builds, linters, migrations, formatters or deployments.
- Execute generated scripts.
- Claim a command succeeded without observed output supplied by the developer.

## Recommended interaction loop
1. Ask the agent to create or edit files only.
2. Review the proposed changes.
3. Ask for one short command under **Run manually**.
4. Run it in your own terminal.
5. Paste the complete output if something fails.
6. Diagnose and fix the code, then request the next command.

This is an instruction-level policy for AI agents. It cannot technically prevent a separate tool, IDE or agent runtime from executing commands if that runtime has been granted terminal permissions. For strongest enforcement, disable terminal/command tools in the agent's own settings or permission controls.
