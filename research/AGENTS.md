# Research workspace rules

This file governs future research under `research/`. Read `wiki/index.md` first on every INGEST, QUERY, and LINT.

## Ownership

- `raw/` is human-owned, READ ONLY, and immutable. Agents do not add, edit, or delete sources there.
- `wiki/` is agent READ WRITE. Synthesize in place. Keep the catalog and the chronological log current.
- `program.md` is human-owned and READ ONLY. Leave it DRAFT/BLOCKED until a human approves the objective, metric, dataset, harness, time budget, and memory budget.
- `lab/prepare.py` is human-owned, READ ONLY, and the immutable evaluation harness.
- `lab/train.py` is the sole mutable experiment script.
- `lab/results.tsv` is append-only and untracked. Five columns, in order: `commit`, `metric`, `memory_gb`, `status`, `description`.

## Files that must stay ignored

Ignore `lab/results.tsv`, `results.tsv`, `__pycache__/`, `*.py[cod]`, `.venv/`, `venv/`, `.env`, `.DS_Store`, `.idea/`, and `.vscode/`.

## Evidence

Use `[[page-slug]]` links. Empirical claims carry an exact primary section, page, or line locator. Trace every citation to the original artifact. If `raw/` has no copy, say so and use a clearly labeled remote primary link. Do not treat a missing local file as opened.

- KEEP only claims backed directly by Tier-1 evidence that was read in this pass.
- CONTESTED records both primary positions and any methodological or temporal split. Do not collapse a split into one side.
- DROP keeps unsupported summaries, marketing, and broken citation chains out of synthesis.
- SUPERSEDED preserves the old claim and links its replacement.
- Legacy rows in `findings.tsv` stay LEGACY-UNVERIFIED until an independent pass reopens the original. Do not promote them to KEEP on migration alone. Preserve dropped rows and any audit flags.

`research-brief.md`, `findings.tsv`, and `findings-log.md` are byte-preserved provenance. Do not edit them.

## INGEST

Map coverage. Read full texts outward from the primary artifact. Abstracts and search snippets do not count. Draft atomic claims, gate them, and run an adversarial check on the strongest KEEP. Write or update a source page with citation metadata, the core thesis, and these headings: Verified Facts & Numbers, Contested Claims, Disproven Ideas / Dead Ends, Next Open Hypothesis. Update concepts, entities, syntheses, and `wiki/index.md`. Append one log line.

## QUERY

Read the index, then the pages and `raw/` files the question needs. Answer with wikilinks and exact locators. Save a nontrivial synthesis, register it in the index, and append one log line.

## LINT

Repair unindexed files, broken `[[links]]`, orphans, unresolved contradictions, and stale superseded claims. A fresh independent audit randomly selects 5 KEEP claims across sources and syntheses, checks each against the original raw file or primary URL verbatim and in context, and names any missing major authority. The audit report's first line is `No blocking findings` only if all 5 pass. Downgrade real failures. If the original cannot be opened, mark the claim UNVERIFIED, not false. A migration session must not certify itself as that independent audit. Append one log line.

## Autoresearch

Read `program.md`, `lab/prepare.py`, `lab/train.py`, the tail of `lab/results.tsv`, and the wiki. Test one hypothesis. Edit only `lab/train.py`. Commit only that file before the run. Do not use `git commit -am`; it would scoop wiki edits. Measure the harness metric, memory, and status. Append every execution as keep, discard, or crash. Keep an improved metric. An equal metric with less code may be kept. On failure, restore only the experiment target on an isolated branch or worktree. Do not use destructive resets or shared-history rewrites unless a human approves that exact step. Feed notable results into a synthesis and an INGEST log line.

If `program.md` is DRAFT or BLOCKED, or if `prepare.py` or `train.py` is UNCONFIGURED, do not run an experiment and do not invent a benchmark.

## Log line

`YYYY-MM-DD HH:MM | [INGEST|QUERY|LINT] | target-or-slug | summary (Central).`

## Index

`wiki/index.md` has alphabetized sections Sources, Concepts, Entities, and Syntheses. Each entry is `- [[page-slug]] — scope`.
