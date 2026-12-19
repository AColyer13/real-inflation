# BLS real median usual weekly earnings

Migration page. Legacy claims below stay LEGACY-UNVERIFIED. On 2026-11-06 the BLS series page and Public Data API were re-read. `raw/` still has no local copy.

## Citation

- Remote primary: https://data.bls.gov/timeseries/LES1252881600
- Local raw: missing (`research/raw/` is empty)
- Provenance: `research/findings.tsv` column `id`, preserved byte-for-byte
- Related: [[legacy-findings-inventory]], [[real-inflation-brief]]

## Core thesis

LES1252881600 is already expressed in constant 1982-84 CPI-U dollars. The legacy ledger records 1980 Q1, 2000 Q1, and 2026 Q3, plus the gap where 2025 Q4 was not produced.

## Verified Facts & Numbers

### This pass — 2026-11-06 — KEEP

Series page `https://data.bls.gov/timeseries/LES1252881600`, extracted November 6, 2026 (12:55:27 PM). Title: "(Seas)- Constant (1982-84) dollar adjusted to CPI-U- Median usual weekly earnings, Employed full time, Wage and salary workers." Earnings line: "Median usual weekly earnings - in constant (1982-84) dollars." Age: 16 years and over. Class of worker: wage and salary workers, excluding incorporated self employed. Labor force status: employed full time. Seasonally adjusted.

API `https://api.bls.gov/publicAPI/v2/timeseries/data/`, series LES1252881600, status `REQUEST_SUCCEEDED`.

- KEEP. 1980 Q01 = `321`.
- KEEP. 2000 Q01 = `334`.
- KEEP. 2026 Q03 = `370`, field `latest` = `true`. The series page shows the same 370 in 2026 Qtr3, and 2026 Qtr4 is blank.
- KEEP. (334 / 321 − 1) × 100 = 4.049844 percent from 1980 Q1 to 2000 Q1. (370 / 334 − 1) × 100 = 10.778443 percent from 2000 Q1 to 2026 Q3.
- KEEP. 2025 Q04 value is `-`, footnote code 10: "Data for Q4 2025 were not produced. Data for October 2025 were not collected due to the federal government shutdown." The series page prints the same footnote.

Adversarial check on the strongest KEEP, the 4.049844 percent real rise. The current-dollar companion LES1252881500, page extracted at the same minute, is titled "Median usual weekly earnings (second quartile)" in current dollars. Its API values are 254 in 1980 Q01, 568 in 2000 Q01, and 1239 in 2026 Q03 (`latest`). That is a 123.622047 percent rise from 1980 Q1 to 2000 Q1, not 4.049844 percent. Deflating LES1252881600 again would double-count the CPI-U adjustment. 2026 Q02 on the real series is 378, above the latest quarter's 370, so the percent change to the latest quarter is smaller than the change to 2026 Q2: (378 / 334 − 1) × 100 = 13.173653 percent. The question's latest-quarter figure remains 370.

Legacy claim 55, that real earnings were unchanged from 1980 Q1 to 2000 Q1, stays DROP. The API prints 321 and 334.

Legacy rows below were not rewritten.

Headings match the legacy log. The sentences are legacy `kept` rows. Their gate here is LEGACY-UNVERIFIED.

### Claim 50 — LEGACY-UNVERIFIED

- Ledger status: `kept` (not re-gated; do not read this as a fresh KEEP)
- Question: 7
- Locator: LES1252881600, year 1980, period Q01, value 321
- URL: https://api.bls.gov/publicAPI/v2/timeseries/data/
- Recorded tier: Tier-1

BLS series LES1252881600, seasonally adjusted median usual weekly earnings of full-time wage and salary workers age 16 and over in constant 1982-84 CPI-U dollars, is 321 dollars in 1980 Q1.

Legacy note: The series title on https://data.bls.gov/timeseries/LES1252881600, extracted November 2, 2026, is constant 1982-84 dollars adjusted to the CPI-U, employed full time, wage and salary workers.

### Claim 51 — LEGACY-UNVERIFIED

- Ledger status: `kept` (not re-gated; do not read this as a fresh KEEP)
- Question: 7
- Locator: LES1252881600, year 2000, period Q01, value 334
- URL: https://api.bls.gov/publicAPI/v2/timeseries/data/
- Recorded tier: Tier-1

LES1252881600 is 334 dollars in 2000 Q1.

Legacy note: Same BLS API response as the 1980 Q1 observation.

### Claim 52 — LEGACY-UNVERIFIED

- Ledger status: `kept` (not re-gated; do not read this as a fresh KEEP)
- Question: 7
- Locator: 2026 Qtr3 cell, value 370
- URL: https://data.bls.gov/timeseries/LES1252881600
- Recorded tier: Tier-1

LES1252881600 is 370 dollars in 2026 Q3, and that is the latest quarter on the BLS series page extracted November 2, 2026.

Legacy note: The BLS API returns the same 370 for 2026 Q03. The prior quarter, 2026 Q2, is 378 on both the page and the API.

### Claim 53 — LEGACY-UNVERIFIED

- Ledger status: `kept` (not re-gated; do not read this as a fresh KEEP)
- Question: 7
- Locator: Computed from 321, 334, and 370
- URL: https://api.bls.gov/publicAPI/v2/timeseries/data/
- Recorded tier: Tier-1

Real median usual weekly earnings in LES1252881600 rose 4.049844 percent from 1980 Q1 to 2000 Q1, and 10.778443 percent from 2000 Q1 to 2026 Q3.

Legacy note: (334 / 321 - 1) x 100 = 4.049844. (370 / 334 - 1) x 100 = 10.778443. These are already CPI-U constant dollars, not nominal earnings.

### Claim 54 — LEGACY-UNVERIFIED

- Ledger status: `kept` (not re-gated; do not read this as a fresh KEEP)
- Question: 7
- Locator: Footnote 10 on the 2025 Qtr4 cell
- URL: https://data.bls.gov/timeseries/LES1252881600
- Recorded tier: Tier-1

BLS did not produce LES1252881600 for 2025 Q4, because October 2025 data were not collected during the federal government shutdown.

Legacy note: The API footnote text is the same: Data for Q4 2025 were not produced.

## Contested Claims

The legacy ledger contains no row with status `contested`. Where two primaries disagree, both rows stay on their source pages under the original status, and the split is described in [[long-run-price-index]] or [[inflation-welfare-costs]]. This migration does not adjudicate those splits.

## Disproven Ideas / Dead Ends

These legacy rows have status `dropped`. They stay out of synthesis.

### Claim 55 — DROP · LEGACY-UNVERIFIED

- Ledger status: `dropped` (not re-gated; do not read this as a fresh KEEP)
- Question: 7
- Locator: LES1252881600 1980 Q01 value 321 and 2000 Q01 value 334
- URL: https://api.bls.gov/publicAPI/v2/timeseries/data/
- Recorded tier: Tier-1

Real median usual weekly earnings were unchanged from 1980 Q1 to 2000 Q1.

Legacy note: Dropped. The series rose from 321 to 334 dollars.

## Next Open Hypothesis

See [[next-hypotheses]]. Reopen the remote primary, or deposit it in `raw/`, before any claim on this page can leave LEGACY-UNVERIFIED.
