#!/usr/bin/env python3
"""Create a clean, strict React + TypeScript + Vite app with Tailwind, React Router, Motion, GSAP and icons."""
import argparse, json, pathlib, shutil, subprocess, sys
from typing import List, Tuple

TEMPLATES = pathlib.Path(__file__).resolve().parent.parent / "templates"
NODE_MINIMUM = (22, 22)
PACKAGES = ["react-router", "motion", "gsap", "@gsap/react", "lucide-react", "tailwindcss", "@tailwindcss/vite"]
DEV_PACKAGES = ["vitest", "jsdom", "@testing-library/react", "@testing-library/dom"]
DEMO_FILES = ["src/App.tsx", "src/App.css", "src/assets/hero.png", "src/assets/react.svg",
              "src/assets/vite.svg", "public/icons.svg", "public/favicon.svg"]
STRICT = ["strict", "noUncheckedIndexedAccess", "exactOptionalPropertyTypes", "noImplicitReturns",
          "noImplicitOverride"]

def run(command: List[str], cwd: pathlib.Path) -> None:
    print("$ " + " ".join(command), flush=True)
    if subprocess.run(command, cwd=cwd).returncode != 0:
        sys.exit(f"Failed: {' '.join(command)}")

def node_version() -> Tuple[int, int]:
    if shutil.which("node") is None or shutil.which("npm") is None:
        sys.exit("Node.js and npm are required.")
    text = subprocess.run(["node", "-v"], capture_output=True, text=True).stdout.strip().lstrip("v")
    major, minor = text.split(".")[:2]
    return int(major), int(minor)

def clean(app: pathlib.Path) -> None:
    for name in DEMO_FILES:
        target = app / name
        if target.is_file():
            target.unlink()
            print(f"removed demo file: {name}")
    for folder in (app / "src/assets", app / "public"):
        if folder.is_dir() and not any(folder.iterdir()):
            folder.rmdir()

def apply_templates(app: pathlib.Path) -> None:
    source = TEMPLATES / "react"
    shutil.copytree(source / "src", app / "src", dirs_exist_ok=True)
    shutil.copy(source / "vite.config.ts", app / "vite.config.ts")
    shutil.copy(source / "oxlintrc.json", app / ".oxlintrc.json")
    page = app / "index.html"
    lines = ['    <link rel="icon" href="data:," />' if 'rel="icon"' in line else line
             for line in page.read_text().splitlines()]
    page.write_text("\n".join(lines) + "\n")
    (app / "README.md").write_text(f"# {app.resolve().name}\n\n`npm run dev`, `npm run lint`, `npm run build`, `npm test`\n")
    config = app / "tsconfig.app.json"
    text = config.read_text()
    marker = '"compilerOptions": {'
    if marker not in text:
        sys.exit("tsconfig.app.json layout changed: add the strict options from templates/ by hand.")
    extra = "".join(f'\n    "{name}": true,' for name in STRICT)
    config.write_text(text.replace(marker, marker + extra, 1))
    manifest = app / "package.json"
    data = json.loads(manifest.read_text())
    data["scripts"]["test"] = "vitest run"
    manifest.write_text(json.dumps(data, indent=2) + "\n")

def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("folder", help="new or empty folder, for example frontend")
    app = pathlib.Path(parser.parse_args().folder)
    if app.exists() and (not app.is_dir() or any(app.iterdir())):
        sys.exit(f"'{app}' is not empty. Nothing was changed.")
    if app.is_absolute() or ".." in app.parts or not app.parts:
        sys.exit("Give a new folder name inside the current project, for example frontend.")
    if node_version() < NODE_MINIMUM:
        sys.exit("React Router 8 needs Node 22.22 or newer. Update Node, then run this again.")
    run(["npm", "create", "vite@latest", app.as_posix(), "--", "--template", "react-ts", "--no-interactive"], pathlib.Path("."))
    if not (app / "src/App.tsx").is_file():
        sys.exit("The Vite starter looks different from expected. Nothing was cleaned.")
    run(["npm", "install"], app)
    run(["npm", "install", *PACKAGES], app)
    run(["npm", "install", "-D", *DEV_PACKAGES], app)
    clean(app)
    apply_templates(app)
    for task in ("lint", "build", "test"):
        run(["npm", "run", task], app)
    print(f"\nReady. Start it with: cd {app} && npm run dev")

if __name__ == "__main__":
    main()
