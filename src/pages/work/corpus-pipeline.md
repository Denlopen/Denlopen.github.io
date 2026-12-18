---
layout: ../../layouts/CaseStudy.astro
slug: corpus-pipeline
---

## The problem

Training a Malay-language model needs clean, labeled text, and the raw magazine files are anything but: stray page markers, inconsistent formatting, and lines that are really titles, bylines, or signatures rather than body text. If the training data is mislabeled, the model learns the wrong structure, so the data had to be verified against the sources, not assumed.

This is data preparation for WaRiSAN Melayu, the UKM-led national project to build a sovereign Malay-language LLM, in partnership with DBP. The data and code are not public under the project's terms, so this write-up describes the method and the measured results only.

## What I built

A pipeline that turns raw article files into labeled, article-level training data:

1. **Clean.** Strip page markers and artifacts, normalize whitespace, and join text that was split across pages.
2. **Label.** Tag every row by role — title, subtitle, byline, body, signature — using rules plus layout cues.
3. **Review.** Flag ambiguous rows for human review, then apply the reviewer's verdicts back into the data.
4. **Export.** Group rows into articles and write one record per article, ready for training.

## Verified against the source

The point is that the output can be traced back to the raw files:

- Every row was re-derived from the raw sources and compared: **37,399 of 37,399 matched**, with metadata unchanged.
- Coverage is complete — all sources are present, no orphan files.
- The export was reconciled against the body rows: every body row appears in the output, with **no missing rows and no duplicates**.

## The catch

The review step initially applied human verdicts only to some row types, so verdicts on title rows were silently dropped. I caught it by reconciling the review backlog against what actually changed, widened the correction step to all row types, re-ran, and confirmed **zero text changes** while the intended relabelings took effect. Finding a step that looks like it works but isn't, and proving the fix, is the part I'm proudest of.

## Limits, honestly

- The data and code are not public under the project's terms, so I can describe the method but not point to a repo.
- Some review flags remain open; the export is complete for the rows that were resolved.

## What I took from it

- **Verify inputs before trusting outputs.** A model is only as good as its data, and "it ran" is not the same as "it's correct."
- **Reconcile, don't assume.** Comparing the output back to the raw sources is what caught the silent bug.