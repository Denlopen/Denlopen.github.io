# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro (static output), deployed to GitHub Pages at `danishfarhan.dev` (custom domain). Case studies authored as Markdown content.

## Users

Primary: recruiters and engineering leads at banks and fintech companies screening candidates for a 6-month internship starting August 2027. They arrive from a resume, LinkedIn, or a job application, usually skimming between many candidates, and need to judge quickly whether Ahmad can be trusted with real data and real systems.

Secondary: any tech internship recruiter or engineer following a project link.

## Product Purpose

Personal portfolio for Ahmad Danish Farhan Ahmad Zawani (GitHub: Denlopen), a Computer Science (Data Science track) undergraduate at UKM. It exists to turn a one-page resume into evidence: show how he works, not just list what he knows. Success = a visitor contacts him or advances his application for a banking/fintech internship.

## Positioning

A student who applies machine learning to fraud detection and builds tested software that real people use, with safety and correctness designed in (validated outputs, undo journals, correctness checks that caught a faster-but-wrong setup). Numbers are measured, not claimed.

## Operating Context

Visitors read on desktop between other candidates, or on a phone from LinkedIn. Each project links to its public GitHub repo.

## Capabilities and Constraints

- Structure: one main page plus one short case-study page per project (4 total).
- Public contact: email (hello@danishfarhan.dev), LinkedIn (linkedin.com/in/ahmad-danish-farhan), GitHub (github.com/Denlopen). Phone number must NOT appear on the site.
- Location may be stated as Bangi, Selangor, Malaysia.
- Additional personal content (interests, photo, goals) deferred; do not invent it.

## Brand Commitments

- Visual preference (user-pinned): spacious and uncluttered, in the spirit of Apple's product pages, rendered in pastel colours. Treat as binding for the visual world.

## Evidence on Hand

Source: `/home/denlopen/Documents/resume/Ahmad_Danish_Farhan_Resume.pdf`.

- Education: UKM BCS (Hons) Data Science, Sep 2024 – Feb 2028 (expected), CGPA 3.81/4.00, Dean's Honour 4 of 4 semesters. UiTM Foundation in Engineering (2023–2024). St John's Institution SPM, Award of Excellence in Computer Science (2022).
- Projects (all 2026, repos under Denlopen/):
  - credit-card-fraud-detection: led 3-person team; LR vs XGBoost vs MLP on 284K transactions (0.17% fraud); tuned XGBoost AUC-PR 0.81 with 24 false positives vs 1,000+ for others; cyclical-time + log-amount features; class weighting chosen over SMOTE; 5-fold CV random search.
  - siftr: solo offline CLI + web app file organiser; rules → extension rules → local Ollama LLM (+ vision model); nothing moves without approval; destinations rebuilt from validated categories, path-boundary checks, write-ahead journal for full undo; 477 offline pytest tests.
  - l340-ai-node: GTX 1050 laptop as always-on LLM server; user-space CUDA 12 toolchain, llama.cpp for unsupported GPU; prompt speed 138 → 267 tok/s vs Vulkan; 64K context in 3 GB VRAM via q8_0 KV cache in system RAM; agent-task benchmark + 60K-token correctness check that caught a gibberish-producing faster setup.
  - cikgu-pay: Windows invoicing app (JavaScript, Rust/Tauri) used by a working private tutor; PDF invoices, lesson summaries, unpaid-fee tracking; pre-save validation, daily backups, UI self-test verifying totals; 5 releases.
- Leadership: Treasurer, MAD Club UKM (Jun 2025 – Oct 2026), managed RM15.7K, closed 2025/26 up RM1.9K (+14%), 60 members. ICV UiTM logistics; school clubs; Weblate volunteer translator (476 EN→MS entries, 2024–present).
- Certifications: IBM Z Xplore Advanced (Aug '26), Cisco Intro to Cybersecurity (Sep '25), freeCodeCamp Data Analysis with Python (Mar '25), Hugging Face AI Agents Fundamentals (Mar '25), Linux Foundation LFS101 (Mar '25), Google Cloud Fundamentals (Jun '24).
- Skills: Python, Java, C, C#, SQL, JavaScript, PHP, HTML, CSS; NumPy, pandas, scikit-learn, XGBoost, TensorFlow/Keras, Jupyter; GCP, FastAPI, Ollama, llama.cpp; Linux, Bash, Git, pytest, CUDA, systemd, Tauri.

Absent (must not be fabricated): photo, testimonials, employer experience, project screenshots, metrics beyond those above.

## Product Principles

1. Evidence over adjectives: every claim carries its number, test count, or repo link.
2. Trust is the pitch: correctness, safety, and validation are the through-line for a banking audience.
3. Respect a skimming reader: the core case must land in seconds; depth is opt-in via case studies.
4. Honest scope: student work presented as exactly what it is.

## Accessibility & Inclusion

WCAG 2.2 AA baseline; readable on mobile; respects reduced motion.
