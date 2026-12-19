# Real inflation

A sourced record of nominal and real prices, CPI measurement, and the measured costs of inflation.

The public site is a zero-dependency static build. `scripts/build.js` compiles `research/findings.tsv` and the wiki under `research/wiki/` into `_site/` with hash routing, so the same files work at [https://acolyer13.github.io/real-inflation/](https://acolyer13.github.io/real-inflation/).

## What the site publishes

- The 55 ledger rows in `research/findings.tsv`, with the original `kept` and `dropped` labels
- Three syntheses: `real-inflation-brief`, `next-hypotheses`, and `legacy-findings-inventory`
- 75 source pages, 15 entity pages, and 6 concept pages
- The research brief, findings log, wiki index, and wiki log

Legacy `kept` rows stay LEGACY-UNVERIFIED on the wiki inventory. The site does not invent sample prices.

## Build locally

Node.js is the only requirement.

```bash
node scripts/build.js
```

Serve `_site/` over HTTP, then open the local URL:

```bash
python3 -m http.server --directory _site 4173
```

Open [http://localhost:4173](http://localhost:4173). Hash routes such as `#/findings` and `#/page/cpi-u` work on GitHub Pages because asset paths are relative (`./assets/...`).

## Research files

Future research is governed by [research/AGENTS.md](research/AGENTS.md). `research/findings.tsv`, `research/findings-log.md`, and `research/research-brief.md` are provenance and stay byte-preserved.
