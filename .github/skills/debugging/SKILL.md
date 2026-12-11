---
name: debugging
description: Use when something is broken, a test fails or behaviour is unexpected, before changing any code.
---

# Debugging

1. **Reproduce.** Write down the exact command, input, expected result and actual result. If you cannot reproduce it, gather logs and say so.
2. **Locate.** Run `python3 scripts/ledger.py find <term>`, then read the full error and the code it points to.
3. **Hypothesise.** State one likely cause and how to disprove it. Change one thing at a time.
4. **Failing test.** Write a test that fails because of the bug.
5. **Fix the cause**, not the symptom. No silent `catch`, no weakened types or tests.
6. **Prove it.** Run the new test and the full suite; report real results.
7. **Record.** Note cause and fix in the PR. Remove temporary logs.

After two failed fixes, stop, summarise what was ruled out and ask the owner.
