---
name: manual-terminal-runner
description: Use whenever terminal commands, installs, builds, tests, or migrations are needed; never execute shell commands in the agent loop—batch them into a clean, token-saving Run Manually block for the user to execute locally.
---

# Manual terminal runner

Running long installs, dev servers, builds, and test suites inside an AI agent loop burns tokens, hits tool timeouts, and forces repeated retries. **Keep file creation/editing in the agent, and hand off all command execution to the user's own terminal.**

## Mandatory rules

1. **Zero agent command execution:** Never invoke terminal, shell, subprocess, package-manager, build, test, or server-start tools.
2. **Batch related commands cleanly:** Group commands by stage (Setup, Verify, Run) so the user can copy-paste a single block instead of bouncing back and forth one trivial line at a time—while keeping long-running foreground processes (`npm run dev`, `vite`, `uvicorn`) as the final separate command.
3. **Use non-interactive, fail-fast flags:** Always include flags that prevent prompts or hangs (`--yes`, `-y`, `--no-audit`, `--no-fund`, `CI=true`, `--tb=short`) and chain dependent setup commands with `&&` so a failed install stops immediately before running tests.
4. **State working directory & expected outcome:** Explicitly specify which folder to run in (`cd <project>`) and what a successful result looks like.
5. **Diagnostic handoff on failure:** Instruct the user to paste only the error output if a step fails so you can patch the exact file without re-running blind commands.

## Output format template

Always format terminal handoffs using this exact structure:

### Run manually (in `<target-directory>`)

**1. Install & verify (one-shot, stops on error):**
```bash
cd <project-dir> && <install-command> && <typecheck-or-lint> && <test-command>
```
*Expected:* `<concise description of clean exit / passing output>`

**2. Start locally (foreground process):**
```bash
<dev-or-start-command>
```
*Expected:* `<local URL or ready message; press Ctrl+C to stop>`

> If any command fails, paste the terminal output here and I will fix the affected file directly.
