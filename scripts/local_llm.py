#!/usr/bin/env python3
"""Send a small task to the local Ollama model."""
import argparse, json, os, pathlib, sys, urllib.request

HOST = "http://127.0.0.1:11434"
MODEL = os.environ.get("OLLAMA_MODEL", "qwen3.5:2b")
LIMIT = 6000

def ask(prompt: str) -> str:
    body = json.dumps({"model": MODEL, "prompt": prompt, "stream": False, "think": False,
                       "options": {"num_ctx": 4096, "temperature": 0.2, "num_predict": 500}}).encode()
    request = urllib.request.Request(f"{HOST}/api/generate", body, {"Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(request, timeout=600) as reply:
            data: object = json.load(reply)
    except (OSError, ValueError) as error:
        raise RuntimeError(f"Ollama call failed ({error}). Is 'ollama serve' running and {MODEL} pulled?") from error
    text = data.get("response") if isinstance(data, dict) else None
    if not isinstance(text, str) or not text.strip():
        raise RuntimeError("Ollama returned no text.")
    return text.strip()

def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("task")
    parser.add_argument("--file")
    args = parser.parse_args()
    context = pathlib.Path(args.file).read_text() if args.file else ""
    if len(args.task) + len(context) > LIMIT:
        sys.exit(f"Too large for the local model (limit {LIMIT} characters). Send a smaller snippet.")
    try:
        print(ask(f"{args.task}\n\n{context}".strip()))
    except RuntimeError as error:
        sys.exit(str(error))

if __name__ == "__main__":
    main()
