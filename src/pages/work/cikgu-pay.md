---
layout: ../../layouts/CaseStudy.astro
slug: cikgu-pay
---

## The problem

Private tutors bill parents every month, often with a lesson summary for each student. Done by hand, totals, dates and files are easy to get wrong. *Cikgu* is Malay for "teacher".

## What I built

A small Windows app that makes monthly invoices and lesson summaries as PDFs and tracks who has paid. It is used every month by a working tutor and has shipped **5 releases**.

- A **This month** screen with one line per student: what's due and its status (*Not started*, *Late*, *Draft*, *Sent · not paid*, *Paid*).
- A **Waiting for payment** list with the total owed and one-click **Mark paid**.
- Three billing styles per student, including invoices filled in from a weekly schedule, and a combined invoice for siblings whose parents pay together.
- A live A4 preview that matches the PDF exactly, with automatic week numbers, totals and invoice numbers.

## Safeguards

Because it handles money, the app is built to make mistakes hard:

- **Checks before saving:** it stops an RM 0 price, an empty bank account number, or a lesson without a date or topic.
- **Undo for deletions**, and **automatic daily backups** of the last 30 days.
- **Safe storage moves:** when the tutor moves her data folder (for example into Google Drive), the app copies each file, checks it, and warns if the folder can't be found.
- **A UI self-test** that drives the real interface, exports PDFs and verifies the totals.

## How it's built

The whole interface is one HTML/JavaScript file shared by every build: an Electron app, a Tauri 2 (Rust) app with a roughly 1 MB installer, and a no-install single-file version. The Windows installer is cross-built on Linux.

## What I took from it

- **Build for the person using it.** Features like a shared invoice for siblings and rescheduled lessons exist because real billing needed them.
- **Validation is a feature.** The checks that stop a wrong invoice from being saved matter more than any new screen.
