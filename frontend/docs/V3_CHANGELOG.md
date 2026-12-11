# Dev Skill Kit 3.0 changelog

## Added
- Python standard-library CLI (`scripts/devkit.py`).
- Nine domain-aware project scaffold profiles: web, mobile, AI agent, automation, 3D web, game, desktop, embedded/IoT and data.
- Agent instruction exports for Claude Code, Codex/AGENTS-compatible tools, Cursor, GitHub Copilot and generic agents.
- Mandatory user-controlled terminal policy in generated instructions.
- Static toolkit doctor command.
- CLI unit tests and usage/scope documentation.

## Explicit limitations
- Generators create starter scaffolds, not production-ready applications.
- Agent adapters write instruction files; they do not connect to provider APIs or install IDE extensions.
- GPT compatibility is through generic/AGENTS-compatible instructions, not an OpenAI API integration.
- Terminal policy is an instruction and cannot override permissions granted by an external IDE/runtime. Disable terminal tools in that environment for stronger enforcement.
