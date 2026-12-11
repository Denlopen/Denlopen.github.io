---
layout: ../../layouts/CaseStudy.astro
slug: heygoo
---

## The problem

I wanted my own scripts and a local AI agent to use the Gemini web app I already use, including features that live only there, such as Gemini Notebook. Automating the website works, but it raises a harder question: every prompt goes to Google, and the things I'd ask about often contain names, phone numbers, IC numbers and fees.

## What I built

**heygoo** is a command-line tool that drives the Gemini and Gemini Notebook websites through a real browser. It has 17 commands (ask, chat, continue a past chat, attach files, generate images, manage notebooks, and more), and every one can return a single JSON object so an AI agent can call it as a tool and read the result reliably. I sign in by hand once; the tool never sees or stores a password.

## Personal data never leaves the machine

With `--redact`, heygoo finds **seven kinds of personal data** (emails, phone numbers, Malaysian IC numbers, card numbers, money amounts, links and IP addresses) and swaps each for a placeholder such as `[EMAIL_1]` before the prompt is sent. Names and addresses can't be found reliably by pattern, so they go in a private list that never leaves the machine. Gemini is told to keep the placeholders exactly as written, and the real values are put back into its reply locally.

The diagram above is a real run. The JSON output records which placeholders were used (never their values) and flags any placeholder Gemini changed, so a broken reply is caught instead of silently trusted. A `redact` command previews exactly what would be sent, without opening a browser.

Combined with `--temp`, which switches Gemini to Temporary Chat and **refuses to send if it can't confirm the switch**, a conversation also stays out of the account's history.

## Built to fail safely

- **Separate profiles per Google account.** Each account has its own isolated browser profile, and emails are masked whenever the tool prints them.
- **Usage limits are detected, not guessed.** heygoo reads Gemini's limit notices, works out when the limit resets, and exits with a distinct code so a script can wait instead of retrying. If Gemini falls back to a weaker model, the reply is kept but flagged.
- **Destructive actions are guarded.** Deleting a chat or notebook needs confirmation, refuses to run unattended, and is checked afterwards.
- **Attachments are fenced in.** Only files from expected folders can be uploaded, and the tool warns that attached files are not redacted.

## Tested

Every feature was checked against the live site before I called it done, including the redaction round trip, Temporary Chat staying out of history, and limit detection (using a limit message Gemini was asked to repeat and a notice injected into the page). I also tested the limit parser offline against 11 sample messages, including ones that mention "limit" without being a limit notice. The repository is scanned with gitleaks, which found no secrets.

## Limits, honestly

- heygoo automates a website rather than an official API, which Google's terms don't allow, so it is a personal tool and the code is kept private. I'm happy to walk through it.
- Redaction can't help when the answer depends on the secret itself, and it doesn't cover attached files.
- When Google changes the page, the selectors need updating.

Code was written with an AI coding assistant under my direction; the design, safety rules and live testing are mine.

## What I took from it

- **Minimise what you send** rather than trusting the receiver: the cheapest safeguard for personal data is not sharing it.
- **Verify before claiming success.** A missed toggle or a changed placeholder is reported as a failure, not passed through.
