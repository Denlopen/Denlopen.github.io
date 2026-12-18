# Portfolio — agent rules

This is the Astro portfolio that deploys to https://danishfarhan.dev (GitHub Pages, push to `main`).

## Data confidentiality (DBP / WaRiSAN Melayu)

The DBP magazine corpus (WaRiSAN Melayu, UKM-led national Malay-LLM project) is **confidential under the project's terms — the data and code are not public.** It lives outside this repo, in its own folder. Rules for any agent working here:

- **Never** commit corpus files, excerpts, article titles/bylines, author lists, or pipeline code into this repo.
- **Never** publish corpus-derived content on the site (the public entry describes method + aggregate counts only).
- **Never** send corpus content to a cloud model. Corpus-adjacent work runs on **local models only** (lmstudio / llama.cpp). A cloud session may polish the site's generic copy, but must not read or carry corpus data.
- The `corpus-pipeline` project entry uses `repoConfidential: true` — it renders "Data and code not public" with no repo CTA. Keep it that way; do not switch it to `repoPrivate` (that implies shareable code, which over-promises).

## Before publishing

- Run `npm run check:leak` after `npm run build`. It scans `dist/` against local canaries (`scripts/canaries.txt`, gitignored) and exits non-zero on any hit — **publish blocked**. A `.git/hooks/pre-push` hook runs the same check on every push.
- Do not disable the leak check or commit `scripts/canaries.txt`. If a canary file is missing/empty, the check passes vacuously — rebuild and re-add canaries before trusting a clean result.
- Keep the site free of the corpus: no magazine issue names, no article titles, no author names in any tracked file.

## Build

- `npm run build` (Astro). Each `projects[]` entry in `src/data/site.ts` needs a matching visual component in `src/components/`, or the build crashes.
- `npm run check` for type/lint checks.