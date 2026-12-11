#!/usr/bin/env python3
"""Dev Skill Kit CLI.

Safety contract: this program only reads/writes files and prints suggested commands.
It never launches shells, subprocesses, package managers, builds, tests, or network calls.
"""
from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path

VERSION = "3.0.0"
ROOT = Path(__file__).resolve().parents[1]

PROFILES = {
    "web": {
        "description": "Web application (React + Vite starter)",
        "stack": "React, TypeScript, Vite",
        "files": {
            "src/README.md": "# Web application source\n\nAdd routes, features, components, services and state here. Keep UI separate from domain logic.\n",
            "tests/README.md": "# Tests\n\nAdd unit, integration and browser tests. Suggested: Vitest and Playwright.\n",
            "docs/ARCHITECTURE.md": "# Architecture\n\nDocument boundaries, data flow, API contracts, security assumptions and deployment topology.\n",
        },
        "commands": ["npm install", "npm run dev", "npm run build"],
        "manifest": {
            "scripts": {"dev": "vite", "build": "vite build"},
            "dependencies": {
                "@vitejs/plugin-react": "latest",
                "vite": "latest",
                "typescript": "latest",
                "react": "latest",
                "react-dom": "latest",
            },
            "devDependencies": {
                "@types/react": "latest",
                "@types/react-dom": "latest",
            },
        },
    },
    "mobile": {
        "description": "Cross-platform mobile application (Expo / React Native)",
        "stack": "Expo, React Native, TypeScript",
        "files": {
            "src/README.md": "# Mobile source\n\nOrganise by feature. Keep platform-specific code isolated. Design loading, empty, offline, permission-denied and error states.\n",
            "tests/README.md": "# Mobile tests\n\nCover domain logic, navigation, permissions, offline behaviour and critical user journeys.\n",
            "docs/DEVICE_MATRIX.md": "# Device test matrix\n\nRecord OS versions, screen sizes, permissions, network conditions and physical-device results.\n",
            "docs/ARCHITECTURE.md": "# Architecture\n\nDocument navigation, state, persistence, API boundaries, secure storage and offline sync.\n",
        },
        "commands": ["npm install", "npx expo start", "npx expo-doctor", "npx tsc --noEmit"],
        "manifest": {
            "scripts": {
                "start": "expo start",
                "android": "expo start --android",
                "ios": "expo start --ios",
                "typecheck": "tsc --noEmit",
            },
            "dependencies": {
                "expo": "latest",
                "react": "latest",
                "react-native": "latest",
                "expo-status-bar": "latest",
            },
            "devDependencies": {
                "typescript": "latest",
                "@types/react": "latest",
            },
        },
    },
    "ai-agent": {
        "description": "LLM-powered agent or assistant",
        "stack": "Python; provider adapter selected by the developer",
        "files": {
            "src/agent.py": '"""Agent orchestration entry point. Keep tools behind explicit interfaces."""\n\n\ndef build_agent():\n    raise NotImplementedError("Choose a provider and implement the adapter explicitly.")\n',
            "src/tools/README.md": "# Tools\n\nDefine least-privilege tools with validated inputs, bounded outputs, timeouts and audit logs. Require confirmation for consequential actions.\n",
            "tests/README.md": "# Agent evaluations\n\nAdd deterministic unit tests, prompt-injection tests, tool authorization tests and task-level evaluations.\n",
            "docs/THREAT_MODEL.md": "# Threat model\n\nCover prompt injection, data leakage, tool abuse, excessive agency, supply-chain risk and human approval boundaries.\n",
        },
        "commands": ["python3 -m venv .venv", "source .venv/bin/activate", "python -m pip install -r requirements.txt", "python -m pytest"],
        "manifest": None,
    },
    "automation": {
        "description": "Python automation and workflow system",
        "stack": "Python",
        "files": {
            "src/main.py": '"""Automation entry point. Keep triggers, orchestration and actions separate."""\n\n\ndef main() -> None:\n    print("Implement an explicit workflow; do not run actions on import.")\n\n\nif __name__ == "__main__":\n    main()\n',
            "src/triggers/README.md": "# Triggers\n\nDocument schedules, webhooks, polling intervals, retries and idempotency.\n",
            "src/actions/README.md": "# Actions\n\nValidate inputs, apply least privilege, log outcomes and make destructive actions require approval.\n",
            "tests/README.md": "# Tests\n\nUse fakes for external systems. Test retries, duplicate events, partial failures and safe recovery.\n",
        },
        "commands": ["python3 -m venv .venv", "source .venv/bin/activate", "python -m pip install -r requirements.txt", "python -m pytest"],
        "manifest": None,
    },
    "3d-web": {
        "description": "Interactive 3D website or experience",
        "stack": "Three.js / React Three Fiber (choose one)",
        "files": {
            "src/scene/README.md": "# Scene\n\nSeparate scene composition, asset loading, materials, controls and interaction. Include a non-WebGL fallback.\n",
            "public/models/README.md": "# 3D assets\n\nPrefer optimised GLB/glTF. Record source, licence, units, scale, polygon budget, texture sizes and compression settings.\n",
            "tests/README.md": "# 3D experience checks\n\nTest loading failures, low-end devices, reduced motion, keyboard access and mobile touch controls.\n",
            "docs/ASSET_REGISTER.md": "# Asset register\n\n| Asset | Source | Licence | Format | Size | Optimisation | Notes |\n|---|---|---|---|---:|---|---|\n",
        },
        "commands": ["npm install", "npm run dev", "npm run build"],
        "manifest": {
            "scripts": {"dev": "vite", "build": "vite build"},
            "dependencies": {
                "vite": "latest",
                "typescript": "latest",
                "three": "latest",
            },
            "devDependencies": {
                "@types/three": "latest",
            },
        },
    },
    "game": {
        "description": "Game project planning scaffold (engine selected by developer)",
        "stack": "Godot, Unity, Unreal or custom engine (choose explicitly)",
        "files": {
            "src/README.md": "# Game source\n\nSeparate gameplay systems, input, entities, UI, audio and persistence. Avoid coupling game rules to rendering.\n",
            "assets/README.md": "# Assets\n\nTrack ownership, licence, import settings, target platform and performance budget.\n",
            "tests/README.md": "# Game tests\n\nTest deterministic game rules, save/load, input edge cases and performance on target hardware.\n",
            "docs/GAME_DESIGN.md": "# Game design\n\n## Core loop\n## Player goals\n## Mechanics\n## Progression\n## Failure states\n## Accessibility\n",
        },
        "commands": [
            "Open the project in your chosen game engine",
            "Run the engine's import and validation workflow manually",
            "Run the project's test suite manually",
        ],
        "manifest": None,
    },
    "desktop": {
        "description": "Desktop application",
        "stack": "Choose Tauri, Electron, Qt or native toolkit",
        "files": {
            "src/README.md": "# Desktop source\n\nSeparate UI, application services, domain logic and OS integration.\n",
            "tests/README.md": "# Desktop tests\n\nTest packaging, updates, filesystem permissions, keyboard navigation and supported operating systems.\n",
            "docs/SECURITY.md": "# Desktop security\n\nDocument local data storage, IPC boundaries, update signing and filesystem permissions.\n",
        },
        "commands": [
            "Choose a desktop framework and install its prerequisites manually",
            "Run the framework's development command manually",
            "Build and package for each target OS manually",
        ],
        "manifest": None,
    },
    "embedded": {
        "description": "Embedded / IoT system",
        "stack": "Choose MCU, SDK, language and RTOS based on hardware",
        "files": {
            "src/README.md": "# Firmware source\n\nSeparate drivers, hardware abstraction, application state machine and communications.\n",
            "docs/HARDWARE.md": "# Hardware specification\n\nRecord MCU, board revision, power budget, sensors, actuators, pin map and environmental limits.\n",
            "docs/SAFETY.md": "# Safety and failure behaviour\n\nDefine safe states, watchdog strategy, loss-of-network behaviour and manual override.\n",
            "tests/README.md": "# Firmware tests\n\nPlan host-side unit tests, hardware-in-loop tests and field validation.\n",
        },
        "commands": [
            "Install the selected SDK and toolchain manually",
            "Build firmware using the vendor toolchain manually",
            "Flash only after reviewing the target device and recovery procedure",
        ],
        "manifest": None,
    },
    "data": {
        "description": "Data engineering pipeline",
        "stack": "Python / SQL (choose warehouse and orchestration tools)",
        "files": {
            "src/README.md": "# Pipeline source\n\nSeparate ingestion, validation, transformation, serving and orchestration.\n",
            "tests/README.md": "# Data tests\n\nTest schema contracts, nullability, uniqueness, freshness, volume anomalies and idempotent reruns.\n",
            "docs/DATA_CONTRACT.md": "# Data contract\n\nDocument owners, schema, meaning, sensitivity, retention, quality rules and downstream consumers.\n",
        },
        "commands": ["python3 -m venv .venv", "source .venv/bin/activate", "python -m pip install -r requirements.txt", "python -m pytest"],
        "manifest": None,
    },
}

AGENT_FILES = {
    "claude": ("CLAUDE.md", "Claude Code"),
    "codex": ("AGENTS.md", "OpenAI Codex / AGENTS.md-compatible agents"),
    "cursor": (".cursor/rules/dev-skill-kit.mdc", "Cursor"),
    "copilot": (".github/copilot-instructions.md", "GitHub Copilot"),
    "generic": ("DEVKIT_INSTRUCTIONS.md", "Generic instruction file"),
}


def safe_name(value: str) -> str:
    value = value.strip()
    if not re.fullmatch(r"[A-Za-z0-9][A-Za-z0-9._-]{0,63}", value):
        raise ValueError("Project name must use letters, numbers, dots, underscores or hyphens (max 64 chars).")
    return value


def instruction_text(agent: str) -> str:
    return f"""# Dev Skill Kit 3.0 — {AGENT_FILES[agent][1]} Instructions

Use this file together with the project's `DEVKIT_PROJECT.md` and the selected skills in `dev-skill-kit/.claude/skills/` (if the kit is present locally).

## Engineering contract
1. Understand requirements, users, constraints and acceptance criteria before coding.
2. Design before implementation: boundaries, data flow, interfaces, failure states and diagrams where useful.
3. Threat-model the design using STRIDE and relevant OWASP guidance; identify trust boundaries and abuse cases.
4. Prefer small, typed, testable modules and explicit interfaces. Avoid speculative abstractions.
5. Treat secrets, personal data, permissions and external tool access as security boundaries.
6. Add tests and documentation with each meaningful change; do not claim tests passed unless actually run and observed.
7. Explain assumptions, trade-offs, risks and unfinished work.

## Terminal execution policy — mandatory
**Never execute terminal commands, shell scripts, package managers, builds, tests, formatters, migrations, deployment commands or other processes on the user's behalf.**
- Do not invoke a terminal, shell, subprocess, task runner or command-execution tool.
- Do not silently install dependencies or modify the user's machine.
- Instead, provide exact commands in a clearly labelled `Run manually` section.
- Group commands by purpose and explain the working directory and expected result.
- Prefer one short command at a time for long-running or failure-prone tasks.
- Wait for the user to run a command and paste its output before diagnosing its result.
- File editing and code generation are allowed; command execution is not.
- Never say a build, test, install or deployment succeeded unless the user supplied the result or explicitly authorised execution in a later instruction.

## Project quality
- Follow the selected project profile and its acceptance criteria.
- Include accessibility, responsive behaviour, observability and recovery paths where relevant.
- For AI systems, use least-privilege tools, bounded outputs, explicit approvals and prompt-injection defences.
- For mobile and embedded systems, account for intermittent connectivity, device constraints and safe failure modes.
"""


def create_project(args):
    name = safe_name(args.name)
    profile = PROFILES[args.profile]
    dest = Path(args.output).expanduser().resolve() / name
    if dest.exists() and any(dest.iterdir()):
        raise FileExistsError(f"Destination already exists and is not empty: {dest}")
    dest.mkdir(parents=True, exist_ok=True)

    for rel, content in profile["files"].items():
        p = dest / rel
        p.parent.mkdir(parents=True, exist_ok=True)
        p.write_text(content, encoding="utf-8")

    (dest / "DEVKIT_PROJECT.md").write_text(
        f"# {name}\n\n- Profile: `{args.profile}`\n- Stack direction: {profile['stack']}\n- Status: scaffold only; implementation and dependency choices remain explicit decisions.\n\n"
        "## Requirements\nRecord user stories, constraints and acceptance criteria here.\n\n"
        "## Architecture\nRecord boundaries, data flow, trust boundaries and key decisions.\n\n"
        "## Verification\nDo not mark checks complete until you run them and inspect the results.\n\n"
        "## Manual commands\nSee the commands printed by `devkit create` and adapt them to the chosen stack.\n",
        encoding="utf-8",
    )
    (dest / ".gitignore").write_text(
        ".venv/\nnode_modules/\ndist/\nbuild/\n.env\n.env.*\n!.env.example\n__pycache__/\n.pytest_cache/\n",
        encoding="utf-8",
    )

    if profile["manifest"]:
        (dest / "package.json").write_text(
            json.dumps(
                {"name": name.lower().replace("_", "-"), "private": True, "version": "0.1.0", **profile["manifest"]},
                indent=2,
            ) + "\n",
            encoding="utf-8",
        )

    if args.profile == "web":
        (dest / "index.html").write_text(
            '<div id="root"></div>\n<script type="module" src="/src/main.tsx"></script>\n',
            encoding="utf-8",
        )
        (dest / "vite.config.ts").write_text(
            'import { defineConfig } from "vite";\nimport react from "@vitejs/plugin-react";\n\nexport default defineConfig({ plugins: [react()] });\n',
            encoding="utf-8",
        )
        (dest / "tsconfig.json").write_text(
            json.dumps(
                {
                    "compilerOptions": {
                        "target": "ES2022",
                        "lib": ["ES2022", "DOM", "DOM.Iterable"],
                        "module": "ESNext",
                        "moduleResolution": "Bundler",
                        "jsx": "react-jsx",
                        "strict": True,
                        "noEmit": True,
                        "skipLibCheck": True,
                    },
                    "include": ["src"],
                },
                indent=2,
            ) + "\n",
            encoding="utf-8",
        )
        (dest / "src" / "main.tsx").write_text(
            'import React from "react";\n'
            'import { createRoot } from "react-dom/client";\n'
            'import "./index.css";\n\n'
            "function App() {\n"
            "  return (\n"
            "    <main>\n"
            "      <h1>Project scaffold ready</h1>\n"
            "      <p>Replace this screen with your first feature.</p>\n"
            "    </main>\n"
            "  );\n"
            "}\n\n"
            'createRoot(document.getElementById("root")!).render(\n'
            "  <React.StrictMode>\n"
            "    <App />\n"
            "  </React.StrictMode>\n"
            ");\n",
            encoding="utf-8",
        )
        (dest / "src" / "index.css").write_text(
            "body { margin: 0; font-family: system-ui, sans-serif; }\nmain { padding: 2rem; }\n",
            encoding="utf-8",
        )
    elif args.profile == "mobile":
        (dest / "App.tsx").write_text(
            'import { StatusBar } from "expo-status-bar";\n'
            'import { StyleSheet, Text, View } from "react-native";\n\n'
            "export default function App() {\n"
            "  return (\n"
            "    <View style={styles.container}>\n"
            "      <Text>Mobile scaffold ready</Text>\n"
            '      <StatusBar style="auto" />\n'
            "    </View>\n"
            "  );\n"
            "}\n\n"
            "const styles = StyleSheet.create({\n"
            '  container: { flex: 1, alignItems: "center", justifyContent: "center" },\n'
            "});\n",
            encoding="utf-8",
        )
        (dest / "app.json").write_text(
            json.dumps(
                {"expo": {"name": name, "slug": name.lower().replace("_", "-"), "version": "1.0.0"}},
                indent=2,
            ) + "\n",
            encoding="utf-8",
        )
    elif args.profile == "3d-web":
        (dest / "index.html").write_text(
            '<div id="app"></div>\n<script type="module" src="/src/main.ts"></script>\n',
            encoding="utf-8",
        )
        (dest / "src" / "main.ts").write_text(
            'import * as THREE from "three";\n\n'
            "const scene = new THREE.Scene();\n"
            "scene.background = new THREE.Color(0x111827);\n"
            "const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);\n"
            "camera.position.z = 4;\n\n"
            "const renderer = new THREE.WebGLRenderer({ antialias: true });\n"
            "renderer.setSize(window.innerWidth, window.innerHeight);\n"
            'document.querySelector("#app")!.appendChild(renderer.domElement);\n\n'
            "const mesh = new THREE.Mesh(new THREE.TorusKnotGeometry(), new THREE.MeshNormalMaterial());\n"
            "scene.add(mesh);\n\n"
            "function animate() {\n"
            "  requestAnimationFrame(animate);\n"
            "  mesh.rotation.x += 0.003;\n"
            "  mesh.rotation.y += 0.005;\n"
            "  renderer.render(scene, camera);\n"
            "}\n"
            "animate();\n",
            encoding="utf-8",
        )
    elif args.profile in {"ai-agent", "automation", "data"}:
        (dest / "requirements.txt").write_text(
            "# Add the selected provider, database and runtime packages here.\npytest>=8,<9\n",
            encoding="utf-8",
        )

    if args.agent:
        path, _ = AGENT_FILES[args.agent]
        p = dest / path
        p.parent.mkdir(parents=True, exist_ok=True)
        p.write_text(instruction_text(args.agent), encoding="utf-8")

    print(f"\nCreated scaffold: {dest}")
    print(f"Profile: {args.profile} — {profile['description']}")
    print("\nNo commands were executed and no dependencies were installed.")
    print("\nRun manually (review and run one command at a time):")
    for command in profile["commands"]:
        print(f"  {command}")
    print("\nNext: edit DEVKIT_PROJECT.md, select your stack, then implement and verify incrementally.")


def integrate(args):
    target = Path(args.project).expanduser().resolve()
    if not target.is_dir():
        raise FileNotFoundError(f"Project directory does not exist: {target}")
    rel, label = AGENT_FILES[args.agent]
    p = target / rel
    if p.exists() and not args.force:
        raise FileExistsError(f"{p} already exists. Use --force only if you intend to replace it.")
    p.parent.mkdir(parents=True, exist_ok=True)
    p.write_text(instruction_text(args.agent), encoding="utf-8")
    print(f"Created {label} instructions: {p}")
    print("No terminal commands or external tools were run.")


def doctor(args):
    base = Path(args.path).expanduser().resolve()
    checks = [
        ("AGENTS.md", (base / "AGENTS.md").is_file()),
        ("README.md", (base / "README.md").is_file()),
        ("skills directory", (base / ".claude" / "skills").is_dir()),
        ("CLI script", (base / "scripts" / "devkit.py").is_file()),
        ("project profiles", (base / "docs" / "PROJECT_PROFILES.md").is_file()),
    ]
    failed = False
    print(f"Static toolkit inspection: {base}")
    for label, ok in checks:
        print(f"[{'OK' if ok else 'MISSING'}] {label}")
        failed |= not ok
    print("\nThis is a filesystem inspection only; no builds, tests or shell commands were run.")
    return 1 if failed else 0


def main():
    parser = argparse.ArgumentParser(description="Dev Skill Kit: file-only scaffolding and agent instruction generator.")
    parser.add_argument("--version", action="version", version=f"Dev Skill Kit {VERSION}")
    sub = parser.add_subparsers(dest="command", required=True)

    p_create = sub.add_parser("create", help="Create a project scaffold without executing commands.")
    p_create.add_argument("profile", choices=sorted(PROFILES))
    p_create.add_argument("--name", required=True)
    p_create.add_argument("--output", default=".")
    p_create.add_argument("--agent", choices=sorted(AGENT_FILES))
    p_create.set_defaults(func=create_project)

    p_int = sub.add_parser("integrate", help="Write instructions for an AI coding agent.")
    p_int.add_argument("--agent", choices=sorted(AGENT_FILES), required=True)
    p_int.add_argument("--project", default=".")
    p_int.add_argument("--force", action="store_true")
    p_int.set_defaults(func=integrate)

    p_doc = sub.add_parser("doctor", help="Inspect toolkit files only; does not run tests.")
    p_doc.add_argument("--path", default=str(ROOT))
    p_doc.set_defaults(func=doctor)

    args = parser.parse_args()
    try:
        result = args.func(args)
        return result if isinstance(result, int) else 0
    except (OSError, ValueError) as exc:
        print(f"Error: {exc}", file=sys.stderr)
        return 2


if __name__ == "__main__":
    raise SystemExit(main())
