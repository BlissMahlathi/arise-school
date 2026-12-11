#!/usr/bin/env python3
"""Fast quality and security gate. A heuristic backstop, not a replacement for tsc, eslint or tests."""
import pathlib, re, sys
from typing import List

SKIP = {"node_modules", "dist", "build", ".git", ".venv", "target", ".next", "coverage", "scripts", "templates", ".claude", ".kit-backup"}
CODE = {".ts", ".tsx", ".js", ".jsx", ".py", ".rs"}
LOOSE = re.compile(r"(:\s*any\b|\bas\s+any\b|<any[>,\[]|,\s*any\s*>|\bany\[\])")
SUPPRESS = re.compile(r"@ts-(ignore|nocheck)|eslint-disable")
SECRET = re.compile(r"(-----BEGIN [A-Z ]*PRIVATE KEY|sk_live_\w{8,}|sb_secret_\w{8,}|AKIA[0-9A-Z]{16}|"
                    r"(password|secret|api_?key)\s*[:=]\s*[\"'][^\"']{8,}[\"'])", re.I)
EMOJI = re.compile("[\U0001F000-\U0001FAFF\u2600-\u27BF\u2B00-\u2BFF\uFE0F]")
MARKUP = {".html", ".css"}
EXPORTED = re.compile(r"^export\s+(?:default\s+)?(?:async\s+)?(?:function\s+|const\s+(?=\w+\s*=\s*(?:async\s*)?\())(\w+)", re.M)

def is_test(path: pathlib.Path) -> bool:
    return bool(re.search(r"(\.(test|spec)\.|^test_|_test\.)", path.name)) or "tests" in path.parts

def main() -> None:
    files = [p for p in pathlib.Path(".").rglob("*") if p.is_file() and p.suffix in CODE and not SKIP & set(p.parts)]
    tests = "\n".join(p.read_text(errors="replace") for p in files if is_test(p))
    problems: List[str] = []
    for page in pathlib.Path(".").rglob("*"):
        if page.is_file() and page.suffix in CODE | MARKUP and not SKIP & set(page.parts):
            for number, line in enumerate(page.read_text(errors="replace").splitlines(), 1):
                if EMOJI.search(line):
                    problems.append(f"{page}:{number}: emoji found, use an icon")
    for path in files:
        text = path.read_text(errors="replace")
        lines = text.splitlines()
        if len(lines) > 250 and not re.search(r"(generated|\.d\.ts|database\.types)", path.name):
            problems.append(f"{path}: {len(lines)} lines, split it")
        for number, line in enumerate(lines, 1):
            where = f"{path}:{number}"
            code = re.sub(r"\"[^\"]*\"|'[^']*'|//.*$", '""', line)
            if path.suffix in (".ts", ".tsx"):
                if LOOSE.search(code):
                    problems.append(f"{where}: 'any' type")
                if SUPPRESS.search(line):
                    problems.append(f"{where}: suppressed check")
            if SECRET.search(line) and not is_test(path):
                problems.append(f"{where}: possible hard-coded secret")
            if {"frontend", "client"} & set(path.parts) and re.search(r"service_?role|sb_secret", line, re.I):
                problems.append(f"{where}: privileged key referenced in client code")
        if path.suffix in (".ts", ".tsx") and not is_test(path):
            for name in EXPORTED.findall(text):
                if not re.search(rf"\b{name}\b", tests):
                    problems.append(f"{path}: exported '{name}' is not mentioned in any test")
    if problems:
        sys.exit("GATE FAILED\n" + "\n".join(problems))
    print(f"Gate passed ({len(files)} files).")

if __name__ == "__main__":
    main()
