# Dev Skill Kit CLI

The CLI uses Python's standard library only. It writes files and prints suggested commands; it does not run those commands.

## Run it from the extracted toolkit directory

```bash
python3 scripts/devkit.py --help
python3 scripts/devkit.py --version
```

## Create a project

```bash
python3 scripts/devkit.py create web --name campus-portal --output ~/Projects --agent codex
python3 scripts/devkit.py create mobile --name field-companion --output ~/Projects --agent claude
python3 scripts/devkit.py create ai-agent --name research-assistant --output ~/Projects --agent generic
python3 scripts/devkit.py create 3d-web --name interactive-showcase --output ~/Projects
python3 scripts/devkit.py create automation --name report-pipeline --output ~/Projects
python3 scripts/devkit.py create game --name vintage-arcade --output ~/Projects
```

Available profiles: `web`, `mobile`, `ai-agent`, `automation`, `3d-web`, `game`, `desktop`, `embedded`, `data`.

## Add agent instructions to an existing project

```bash
python3 scripts/devkit.py integrate --agent claude --project ~/Projects/my-app
python3 scripts/devkit.py integrate --agent codex --project ~/Projects/my-app
python3 scripts/devkit.py integrate --agent cursor --project ~/Projects/my-app
python3 scripts/devkit.py integrate --agent copilot --project ~/Projects/my-app
python3 scripts/devkit.py integrate --agent generic --project ~/Projects/my-app
```

The command refuses to overwrite an existing instruction file unless `--force` is supplied.

## Inspect toolkit structure

```bash
python3 scripts/devkit.py doctor
```

`doctor` checks required files only. It is not a build/test verification command.
