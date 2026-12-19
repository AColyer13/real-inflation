# CBO real bracket creep, June 2019

Migration page. Legacy rows below stay as they were filed. On 2026-11-07 the live CBO host again returned HTTP 403. The same official PDF was then read from an Internet Archive capture of that URL. `raw/` still has no local copy.

## Citation

- Remote primary: https://www.cbo.gov/system/files/2019-06/55368-Bracket-Creep_0.pdf
- Local raw: missing (`research/raw/` is empty)
- Provenance: `research/findings.tsv` column `id`, preserved byte-for-byte
- Related: [[legacy-findings-inventory]], [[real-inflation-brief]]

## Core thesis

The legacy question asked what this paper reports for real bracket creep as a share of GDP from 2019 to 2049. The opened deck answers that with 1.5 percent of GDP by 2049.

## Verified Facts & Numbers

### This pass — 2026-11-07 — KEEP

Opened file: Congressional Budget Office, “How Income Growth Affects Tax Revenues in CBO’s Long-Term Budget Projections,” June 2019. PDF metadata: Author Congressional Budget Office; CreationDate 2019-06-25; 11 pages; produced from PowerPoint. Live URL `https://www.cbo.gov/system/files/2019-06/55368-Bracket-Creep_0.pdf` returned HTTP 403. The bytes were read from the Internet Archive capture of that URL, `https://web.archive.org/web/20210212065247/https://www.cbo.gov/system/files/2019-06/55368-Bracket-Creep_0.pdf`. The closing slide points to `www.cbo.gov/publication/55368`.

- KEEP. Slide 1: “federal revenues increase by an amount equal to 3 percent of gross domestic product (GDP) over the next 30 years. Real bracket creep in the individual income tax system accounts for about half of that increase.”
- KEEP. Slide 3, “Sources of Real Bracket Creep”: “Real bracket creep causes receipts to grow by 1.5 percent of GDP in CBO’s projections.” The chart axis runs from 2019 to 2049. Most of the effect is slower growth of bracket thresholds, the standard deduction, and the personal exemption.
- KEEP. Slide 6: “In the projections for 2049, real bracket creep causes revenues to grow by 1.5 percent of GDP; if the old measure of inflation had been used, real bracket creep would have caused revenues to grow by 1.2 percent of GDP.” The old measure is the CPI-U. The 2017 tax act switched indexation to the C-CPI-U.
- KEEP. Slide 4: income per person grows at 3.3 percent per year on average, and the C-CPI-U grows at 2.1 percent per year.

Adversarial check on the 1.5 percent of GDP figure. Half of the slide 1 total, 3 percent of GDP, is 1.5, and slide 6 repeats 1.5 for the year 2049. The document says “1.5 percent of GDP,” not “1.5 percent growth in the revenue level.” Slide 8 is a different object: a four-person family’s average tax rate rises from 3.3 percent to 8.2 percent between 2026 and 2049, a difference of 4.9 percentage points. That household example is not the aggregate addition to federal revenues. Slide 3 also says real bracket creep reduces outlays for refundable credits by about twice the revenue increase shown for tax credits. The 1.5 percent of GDP is the receipt total on that slide, not that outlay effect alone.

Legacy rows below were not rewritten.

Headings match the legacy log. The sentences are legacy `kept` rows. Their gate here is LEGACY-UNVERIFIED.

No legacy `kept` row is filed on this page.

## Contested Claims

The legacy ledger contains no row with status `contested`. Where two primaries disagree, both rows stay on their source pages under the original status, and the split is described in [[long-run-price-index]] or [[inflation-welfare-costs]]. This migration does not adjudicate those splits.

## Disproven Ideas / Dead Ends

These legacy rows have status `dropped`. They stay out of synthesis.

### Claim 49 — DROP · LEGACY-UNVERIFIED

- Ledger status: `dropped` (not re-gated; do not read this as a fresh KEEP)
- Question: 6
- Locator: Document did not open
- URL: https://www.cbo.gov/system/files/2019-06/55368-Bracket-Creep_0.pdf
- Recorded tier: Tier-1

The Congressional Budget Office's June 2019 bracket-creep paper states a specific percent-of-GDP figure for real bracket creep from 2019 to 2049.

Legacy note: Dropped because the PDF returned HTTP 403 and the publication page timed out. No CBO number is kept.

SUPERSEDED on 2026-11-07. The archive copy of the same PDF was opened. The figure the question asked for is 1.5 percent of GDP by 2049, KEEP above. This DROP row stays as the record of the earlier closed file.

## This pass — 2026-11-06 — UNVERIFIED

The remote primary `https://www.cbo.gov/system/files/2019-06/55368-Bracket-Creep_0.pdf` and `https://www.cbo.gov/system/files/2019-06/55368-Bracket-Creep.pdf` returned HTTP 403. `https://www.cbo.gov/publication/55368` also returned HTTP 403, and an earlier fetch of that page timed out. No percent-of-GDP figure was read. Claim 49 is not converted into a finding that the paper lacks a number, and it is not filled from memory. Gate for the 2019 magnitude: UNVERIFIED. `raw/` was not altered.

## Next Open Hypothesis

The 1.5 percent of GDP figure is KEEP from the archived official PDF. The live host is still HTTP 403. See [[next-hypotheses]].
