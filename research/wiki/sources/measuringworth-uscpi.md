# MeasuringWorth annual U.S. CPI

Migration page. Legacy claims below stay LEGACY-UNVERIFIED. On 2026-11-06 the year table was reopened. `raw/` still has no local copy.

## Citation

- Remote primary: https://www.measuringworth.com/datasets/uscpi/
- Local raw: missing (`research/raw/` is empty)
- Provenance: `research/findings.tsv` column `id`, preserved byte-for-byte
- Related: [[legacy-findings-inventory]], [[real-inflation-brief]]

## Core thesis

Officer and Williamson's annual CPI, 1982-84=100, is a documented splice. It matches the BLS series only from 1978, uses Douglas for 1914-1917, and links David and Solar for 1774-1914. Printed 1774 and 1913 levels differ from HSUS Cc1.

## Verified Facts & Numbers

### This pass — 2026-11-06 — KEEP

Remote table: `https://www.measuringworth.com/datasets/uscpi/result.php?year_result=1913&year_source=1774`. Citation line on that page: Samuel H. Williamson, "The Annual Consumer Price Index for the United States, 1774-Present," MeasuringWorth, URL `http://www.measuringworth.com/uscpi/`. Footnote under the 1913 row: "Average 1982-84 = 100."

- KEEP. Year-table row 1774: 7.82.
- KEEP. Year-table row 1913: 9.60.

These are what MeasuringWorth prints. They are not a claim that [[historical-statistics-cc1]] prints the same numbers.

### This pass — 2026-11-06 — KEEP, splice

Remote study: Lawrence H. Officer, "What Was the Consumer Price Index Then? A Data Study," `https://www.measuringworth.com/docs/cpistudyrev.pdf`. Section VII.B.2, "Bureau of Labor Statistics, 1913-2005," and Table 11. Section VII.F, "The Year 1913."

- KEEP. Table 11, 1913 row, 1982-84 base: BLS CPI-U is 9.9, the new CPI is 9.6, the level divergence (BLS minus new) is 0.3, and that is 3.2 percent of the new CPI. Footnote a: average value 100 for 1982-84. Footnote e: divergence is BLS CPI minus new CPI. The paragraph above the table says the 1913-1916 divergences are where "the Rees and Douglas-2 series are adopted in the new CPI in lieu of the BLS CPI."
- KEEP. Section VII.F: Douglas-2 has no 1913 figure, so the new series uses the Rees index for 1890-1914, "covering year 1913 and providing a link to the new CPI (represented by Douglas-2) in 1914."
- KEEP. The same section VII.B.2 paragraph says the official CPI-U on the 1982-84 base "is identical to the HSUSME 'BLS-based series' for the time period 1913-2005." Footnote c narrows the citation to the 1913-2003 component, Carter and others 2006, pp. 158-59.

Adversarial check on the strongest KEEP, Table 11's BLS 1913 figure of 9.9. The BLS Public Data API v2 for CUUR0000SA0, year 1913, status `REQUEST_SUCCEEDED`, returned twelve months and no annual period: 9.8, 9.8, 9.8, 9.8, 9.7, 9.8, 9.9, 9.9, 10.0, 10.0, 10.1, 10.0. Their unweighted mean is 9.883333, which rounds to 9.9 at one decimal and is not printed by the API as 9.9 or as HSUS Cc1's 9.900. Table 11's own footnote b lists only divergences of at least 0.1, so 9.9 versus 9.900 would not appear as a divergence. The 9.6 new-CPI cell matches the year-table 9.60 at one decimal. The 1913 split with [[historical-statistics-cc1]] stays CONTESTED on [[long-run-price-index]]; this study explains the new series' 9.6, it does not make the two prints identical.

Legacy claim 21's full splice list was not re-read as a separate table in the 04:10 pass. A later pass, below, reopened that list. Claim 20's Table 11 sentence is KEEP here. The legacy row text was not rewritten.

### This pass — 2026-11-06 — KEEP and CONTESTED, components

Construction page `https://www.measuringworth.com/calculators/uscompare/CPIsource06.htm`, heading "Sources and Techniques Used in the Construction of Annual CPI, 1774 to the present."

- KEEP. "From 1917 onward, official U.S. CPI series, those of the Bureau of Labor Statistics (BLS), are used. For 1978 to the present, the series is CPI-U (consumer price index for all urban consumers). For 1917-1978 (the latter year used for linking the series), the series is CPI-W (consumer price index for urban wage earners and clerical workers). For 1914-1917, the series of Paul Douglas is taken in place of the BLS series, because of improvements that he makes. The resulting series is linked to the composite series of David and Solar for 1774-1914."

Dataset page `https://www.measuringworth.com/datasets/uscpi/`, first paragraph under "The Annual Consumer Price Index for the United States, 1774 to Present."

- KEEP. "Improvements to the official series have been made here; thus the CPI series here is identical to the BLS series only from 1978 onward." The same paragraph says the base is the 1982-84 annual average and that the annual figures are the average of the 12 monthly observations. The sentence "The 'official' CPI series published by the begins in 1913" is printed with the agency name missing.

Data study `https://www.measuringworth.com/docs/cpistudyrev.pdf`, section VII.A, Table 9, "Components of New Consumer Price Index," and section VII.E.

- KEEP. Table 9 rows, descending: 1982-2005 BLS CPI-U (1982-84 = 100); 1978-1982 BLS CPI-U (1967 = 100); 1917-1978 BLS CPI-W (1967 = 100); 1914-1917 Douglas-2, Douglas (1930, p. 57); 1890-1914 Rees, Rees (1961, p. 74); 1880-1890 Long, David and Solar (1977, p. 16); 1860-1880 Lebergott; 1851-1860 Hoover-1; 1774-1851 Brady-David-Solar. Footnote b says Lebergott, Hoover-1, and Brady-David-Solar are used in the form of the David and Solar composite. The paragraph before the table says components are chained backward through the overlap year.
- KEEP. Section VII.E: "Therefore CPI-W is retained over Douglas-2 for the year 1917. However, evidence is sufficiently strong to support replacement of CPI-W by Douglas-2 for 1914-16. This is done, as shown in Table 9."

CONTESTED. Calendar year 1917. The construction page says Douglas is taken in place of the BLS series for 1914-1917. The data study says CPI-W is retained for 1917 and Douglas-2 replaces it only for 1914-16, while Table 9 prints both "1914-1917 Douglas-2" and "1917-1978" CPI-W. The study's own chaining note says the shared year is the overlap year. Both wordings stay. Neither is dropped.

Adversarial check on the strongest KEEP, "identical to the BLS series only from 1978 onward." Table 11, re-read in this file, lists every divergence of at least 0.1 from 1913 through 2005, and the last listed year is 1973. That is consistent with no divergence of that size from 1978 on. It does not prove identity in every later digit, and the table's BLS column is printed to one decimal. The 1917 conflict above does not move the 1978 identity sentence.

Legacy rows below were not rewritten.

Headings match the legacy log. The sentences are legacy `kept` rows. Their gate here is LEGACY-UNVERIFIED.

### Claim 15 — LEGACY-UNVERIFIED

- Ledger status: `kept` (not re-gated; do not read this as a fresh KEEP)
- Question: 2
- Locator: Year table, 1774 row; footnote Average 1982-84 = 100
- URL: https://www.measuringworth.com/datasets/uscpi/result.php?year_result=1913&year_source=1774
- Recorded tier: Tier-1

MeasuringWorth's Officer-Williamson annual U.S. CPI, base average 1982-84=100, is 7.82 in 1774.

Legacy note: Table retrieved for 1774 through 1913 and read in full.

### Claim 16 — LEGACY-UNVERIFIED

- Ledger status: `kept` (not re-gated; do not read this as a fresh KEEP)
- Question: 2
- Locator: Year table, 1913 row
- URL: https://www.measuringworth.com/datasets/uscpi/result.php?year_result=1913&year_source=1774
- Recorded tier: Tier-1

MeasuringWorth's Officer-Williamson annual U.S. CPI, base average 1982-84=100, is 9.60 in 1913.

Legacy note: Same retrieved table as the 1774 figure.

### Claim 20 — LEGACY-UNVERIFIED

- Ledger status: `kept` (not re-gated; do not read this as a fresh KEEP)
- Question: 2
- Locator: Table 11, 1913 row, and the paragraph beginning Section 2
- URL: https://www.measuringworth.com/docs/cpistudyrev.pdf
- Recorded tier: Tier-1

Officer's data study Table 11 lists the BLS CPI-U for 1913 as 9.9 and the new CPI as 9.6, a level divergence of 0.3 index points, or 3.2 percent of the new CPI, because the new series uses Rees and Douglas-2 for 1913-1916 instead of the BLS CPI.

Legacy note: The same paragraph says the official CPI-U on the 1982-84 base is identical to the HSUS Millennial Edition BLS-based series for 1913-2005. That matches HSUS Cc1 printing 9.900 for 1913.

### Claim 21 — LEGACY-UNVERIFIED

- Ledger status: `kept` (not re-gated; do not read this as a fresh KEEP)
- Question: 2
- Locator: Sources and Techniques Used in the Construction of Annual CPI
- URL: https://www.measuringworth.com/calculators/uscompare/CPIsource06.htm
- Recorded tier: Tier-1

MeasuringWorth builds the annual CPI from BLS series from 1917 onward (CPI-U from 1978, CPI-W for 1917-1978), uses Paul Douglas for 1914-1917 in place of the BLS series, and links that result to the David and Solar composite for 1774-1914; the series is identical to the BLS series only from 1978 onward.

Legacy note: The 1978 identity sentence is on https://www.measuringworth.com/datasets/uscpi/.

## Contested Claims

The legacy ledger contains no row with status `contested`. Where two primaries disagree, both rows stay on their source pages under the original status, and the split is described in [[long-run-price-index]] or [[inflation-welfare-costs]]. This migration does not adjudicate those splits.

## Disproven Ideas / Dead Ends

These legacy rows have status `dropped`. They stay out of synthesis.

### Claim 24 — DROP · LEGACY-UNVERIFIED

- Ledger status: `dropped` (not re-gated; do not read this as a fresh KEEP)
- Question: 2
- Locator: Year table compared with HSUS Table Cc1-2
- URL: https://www.measuringworth.com/datasets/uscpi/result.php?year_result=1913&year_source=1774
- Recorded tier: Tier-1

The 1774 and 1913 index levels in MeasuringWorth and in HSUS series Cc1 are the same number on a shared 1982-84=100 base.

Legacy note: Dropped because the opened tables print 7.82 versus 8.070 for 1774 and 9.60 versus 9.900 for 1913.

## Next Open Hypothesis

See [[next-hypotheses]]. Reopen the remote primary, or deposit it in `raw/`, before any claim on this page can leave LEGACY-UNVERIFIED. On 2026-11-20 the Rees page cited in Table 9 was opened as [[rees-cost-of-living-1961]]. Book page 74 prints 99 for 1913 on a 1914=100 base. It does not print this page’s 9.6.
