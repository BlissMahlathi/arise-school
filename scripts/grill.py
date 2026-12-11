#!/usr/bin/env python3
"""Interview the owner using the local model only and write a report."""
import argparse, datetime, pathlib, re, sys
from typing import List, Tuple
sys.dont_write_bytecode = True
from local_llm import MODEL, ask

QUESTIONS: List[Tuple[str, str]] = [
    ("Problem", "What problem does this solve, and for whom?"),
    ("Done", "How will you know it is finished and working?"),
    ("Flow", "List the main user steps in order, separated by '>'."),
    ("Data", "What data is stored, and who may read or change it?"),
    ("Failure", "What happens when the network, input or database fails?"),
    ("Security", "How could someone misuse or attack this?"),
    ("Scale", "What breaks first with 10 times more users or data?"),
    ("Maintenance", "Who maintains it, and what is likely to change next?"),
    ("Scope", "What are you deliberately NOT building yet?"),
]

def flowchart(answer: str) -> str:
    steps = [re.sub(r'["\[\]{}()|<>`]', " ", s).strip() for s in answer.split(">")]
    steps = [s for s in steps if s]
    if len(steps) < 2:
        return "_No flowchart: fewer than two steps were given._"
    nodes = [f'  s{i}["{s}"]' for i, s in enumerate(steps)]
    links = [f"  s{i} --> s{i + 1}" for i in range(len(steps) - 1)]
    return "\n".join(["```mermaid", "flowchart TD", *nodes, *links, "```"])

def read(prompt: str) -> str:
    try:
        return input(f"\n{prompt}\n> ").strip()
    except (EOFError, KeyboardInterrupt):
        return "quit"

def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("topic")
    parser.add_argument("--plan")
    args = parser.parse_args()
    plan = pathlib.Path(args.plan).read_text()[:2000] if args.plan else ""
    try:
        ask("Reply with the word: ready")
    except RuntimeError as error:
        sys.exit(str(error))
    slug = re.sub(r"[^a-z0-9]+", "-", args.topic.lower()).strip("-") or "topic"
    now = datetime.datetime.now()
    report = pathlib.Path("docs/grill") / f"{now:%Y-%m-%d-%H%M%S}-{slug}.md"
    report.parent.mkdir(parents=True, exist_ok=True)
    parts = [f"# Grill report: {args.topic}", f"Date: {now:%Y-%m-%d %H:%M} | Model: {MODEL}"]
    transcript: List[str] = []

    def save() -> None:
        report.write_text("\n\n".join(parts) + "\n")

    for title, question in QUESTIONS:
        answer = read(question)
        if answer.lower() == "quit":
            parts.append("_Stopped early._")
            break
        if answer.lower() in ("", "skip"):
            parts.append(f"## {title}\n**Q:** {question}\n\n_Unanswered._")
            transcript.append(f"{title}: unanswered")
            save()
            continue
        block = f"## {title}\n**Q:** {question}\n\n**A:** {answer}"
        transcript.append(f"{title}: {answer[:400]}")
        try:
            follow = ask(f"Project: {args.topic}\n{plan}\nQuestion: {question}\nAnswer: {answer[:1500]}\n"
                         "Ask ONE short, tough follow-up question. Output only the question.")
            reply = read(follow)
            if reply.lower() not in ("quit", "skip", ""):
                block += f"\n\n**Follow-up:** {follow}\n\n**A:** {reply}"
                transcript.append(f"Follow-up: {follow} -> {reply[:300]}")
            else:
                block += f"\n\n**Open follow-up:** {follow}"
        except RuntimeError as error:
            block += f"\n\n_Follow-up failed: {error}_"
        if title == "Flow":
            block += "\n\n" + flowchart(answer)
        parts.append(block)
        save()
    if transcript:
        try:
            summary = ask("From this interview list: 1) gaps 2) risks 3) next actions. Do not invent facts.\n"
                          + "\n".join(transcript)[:6000])
            parts.append(f"## Model assessment (verify before relying on it)\n{summary}")
        except RuntimeError as error:
            parts.append(f"_Summary failed: {error}_")
    save()
    print(f"\nReport: {report}")

if __name__ == "__main__":
    main()
