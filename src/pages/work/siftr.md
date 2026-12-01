---
layout: ../../layouts/CaseStudy.astro
slug: siftr
---

## The problem

Download folders fill up with invoices, scans, installers and photos. An AI model can sort them, but letting a model move files on its own is risky: it can guess wrong, or be steered into writing somewhere it shouldn't.

## What I built

**siftr** is a local, human-approved file organiser with a command-line interface and a web interface. It proposes a category and destination for every file and **moves nothing until you approve it**. Everything runs offline; file contents never leave the machine except to a locally hosted Ollama model.

## Cheap first, AI last

Each file goes through a chain that only pays for the AI model when it has to:

1. **Your custom rules** (filename patterns): free and certain.
2. **Extension rules** for files whose type alone decides the answer, such as installers and archives.
3. **A local language model**, which reads the file's text and the taxonomy and returns a category, a confidence and a reason. Scanned pages and photos go to a vision model instead.

A technical failure (model unreachable, timed out, malformed answer) is retried once, then reported separately, so no file silently disappears from the results.

## Safety by design

- **The model never controls a real path.** It chooses only a category and a confidence. The destination is rebuilt from a validated category and the file's real name.
- **Boundary checks** refuse any destination outside the watched folder, whatever produced it.
- **No silent overwrites:** an existing destination is caught when the plan is made and re-checked just before each move.
- **A write-ahead journal:** every move is recorded *before* it happens, so a crash mid-move is always recoverable and every run can be fully undone.
- **People decide, not automation.** Corrections are logged for you to read rather than fed back automatically, possible duplicates get a note rather than a deletion, and handwriting the vision model can't read reliably goes to a review folder rather than getting a confident guess.

## Tested

**477 tests** run in about a second, fully offline and deterministic, with the AI model stubbed out.

## What I took from it

- **Treat model output as untrusted input.** Validate it the same way you'd validate a form.
- **Observability beats automation** when a wrong action is costly: show the decision, let a person approve it, keep the record.
