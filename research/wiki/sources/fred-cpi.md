# FRED republication of the CPI-U

Migration page. Legacy rows below stay LEGACY-UNVERIFIED. On 2026-11-07 the FRED series pages and observation tables were re-read. `raw/` still has no local copy. The FRED CSV download timed out.

## Citation

- Remote primary: https://fred.stlouisfed.org/series/CPIAUCSL
- Local raw: missing (`research/raw/` is empty)
- Provenance: `research/findings.tsv` column `id`, preserved byte-for-byte
- Related: [[legacy-findings-inventory]], [[real-inflation-brief]]

## Core thesis

FRED series CPIAUCSL and CPIAUCNS reprint the BLS seasonally adjusted and unadjusted all-items indexes. Index levels in the legacy ledger match the BLS file. A methods paragraph on the FRED page was dropped as a current description of CPI collection.

## Verified Facts & Numbers

### This pass — 2026-11-07 — KEEP

Series pages and observation tables, both last updated 2026-10-14 8:08 AM CDT. Suggested-citation retrieval date on the series pages: November 7, 2026. Source line on both: U.S. Bureau of Labor Statistics. Units: Index 1982-1984=100.

- KEEP. CPIAUCSL, seasonally adjusted, table `https://fred.stlouisfed.org/data/CPIAUCSL`: 1980-01-01 is 78.000, 2000-01-01 is 169.300, 2020-01-01 is 259.127, and 2026-09-01 is 336.298. The date range on that table is 1947-01-01 to 2026-09-01.
- KEEP. CPIAUCNS, not seasonally adjusted, table `https://fred.stlouisfed.org/data/CPIAUCNS`: 1980-01-01 is 77.800, 2000-01-01 is 168.800, 2020-01-01 is 257.971, and 2026-09-01 is 336.940. The date range is 1913-01-01 to 2026-09-01.
- KEEP, as a match to the BLS API reads already gated on [[bls-cpi-u]]. Those four CPIAUCSL prints equal CUSR0000SA0 at 78.00, 169.30, 259.127, and 336.298. Those four CPIAUCNS prints equal CUUR0000SA0 at 77.8, 168.8, 257.971, and 336.940. FRED writes three decimals where the API prints 77.8 and 168.8.

Adversarial check on the strongest level match, September 2026. The CPIAUCSL series page observation is 336.298 and the CPIAUCNS page observation is 336.940, the same pair as the tables. They are not interchangeable: the adjusted September level is 0.642 index points below the unadjusted level. A date outside the four legacy checkpoints also matches. CPIAUCNS on 1913-01-01 is 9.800, and the BLS API prints CUUR0000SA0 1913 M01 as 9.8. The API returned no 1913 rows for CUSR0000SA0, and the CPIAUCSL table starts in 1947, so FRED is not printing a seasonally adjusted 1913 index. The January 1913 monthly print is not the annual 1913 level contested on [[long-run-price-index]].

The CPIAUCSL notes, on both the series page and the observation table, still say: “This particular index includes roughly 88 percent of the total population” and “Prices are collected monthly from about 4,000 housing units and approximately 26,000 retail establishments across 87 urban areas.” The same notes say “For more information on the CPI, see the Handbook of Methods.” The current handbook design page, KEEP on [[bls-cpi-methods]], says about 93 percent of the population, 75 urban areas, about 6,000 housing units, and approximately 23,000 retail establishments. That coverage split is CONTESTED below. The CPIAUCNS notes do not repeat the 88 percent paragraph. They only name the Handbook of Methods and the CPI frequently asked questions. Claim 14 stays DROP as a current description of collection. The index levels are not part of that drop.

### This pass — 2026-11-20 — KEEP

The graph CSV `https://fred.stlouisfed.org/graph/fredgraph.csv?id=CPIAUCNS` opened. The header is `observation_date,CPIAUCNS`. The file has 1,366 observation rows. The first is 1913-01-01, 9.800. The last is 2026-10-01, 337.511. A download of this CSV had timed out on 2026-11-07.

- KEEP. 1913 monthly CPIAUCNS, in order: 9.800, 9.800, 9.800, 9.800, 9.700, 9.800, 9.900, 9.900, 10.000, 10.000, 10.100, 10.000. Their sum, 118.6, and their mean, 9.883333, are this pass’s arithmetic. The CSV does not print an annual. The January cell matches the 9.800 already gated above and the BLS API’s 9.8.
- KEEP. 1919-10-01 is 18.100. Used only as the countercheck on [[bls-mlr-1920-cost-of-living]]. 18.100 / (118.6 / 12) − 1 = 83.13659 percent. That rounds to the 1920 table’s 83.1 and is not a figure the CSV prints.
- KEEP. 2026-09-01 is still 336.940. 2026-10-01 is 337.511, the same unadjusted October 2026 level already gated on [[bls-cpi-u]]. The September 2026 end date on the 2026-11-07 table is no longer the end of this file.

Legacy rows below were not rewritten.

Headings match the legacy log. The sentences are legacy `kept` rows. Their gate here is LEGACY-UNVERIFIED.

### Claim 10 — LEGACY-UNVERIFIED

- Ledger status: `kept` (not re-gated; do not read this as a fresh KEEP)
- Question: 1
- Locator: Observations, September 2026, and CSV rows 1980-01-01, 2000-01-01, 2020-01-01, and 2026-09-01
- URL: https://fred.stlouisfed.org/series/CPIAUCSL
- Recorded tier: Tier-1

FRED series CPIAUCSL, seasonally adjusted CPI-U all items, 1982-84=100, equals the BLS CUSR0000SA0 levels at those four dates: 78.000, 169.300, 259.127, and 336.298.

Legacy note: Series page updated October 14, 2026, next release November 10, 2026. Source line is U.S. Bureau of Labor Statistics. CSV: https://fred.stlouisfed.org/graph/fredgraph.csv?id=CPIAUCSL

### Claim 11 — LEGACY-UNVERIFIED

- Ledger status: `kept` (not re-gated; do not read this as a fresh KEEP)
- Question: 1
- Locator: observation_date rows 1980-01-01, 2000-01-01, 2020-01-01, and 2026-09-01
- URL: https://fred.stlouisfed.org/graph/fredgraph.csv?id=CPIAUCNS
- Recorded tier: Tier-1

FRED series CPIAUCNS equals the BLS CUUR0000SA0 levels at those four dates: 77.800 in January 1980, 168.800 in January 2000, 257.971 in January 2020, and 336.940 in September 2026.

Legacy note: FRED prints three decimals where the BLS flat file prints 77.8 and 168.8. The numbers match at the precision BLS printed.

## Contested Claims

The CPIAUCSL notes retrieved November 7, 2026, still print roughly 88 percent of the population, about 4,000 housing units, approximately 26,000 retail establishments, and 87 urban areas. That sentence matches the BLS technical note in the October 2012 CPI news release, USDL-12-2259, November 15, 2012, quoted on [[bls-cpi-methods]]. It does not match the post-2018 technical notes. Treating it as the current sample is the old DROP on claim 14, and that DROP stands.

What remains CONTESTED is inside current BLS text, not between FRED and BLS. The handbook design page says about 93 percent and approximately 23,000 retail establishments. The March 2026 news release, April 10, 2026, says “over 90 percent” and approximately 22,000. Both say 75 urban areas and about 6,000 housing units. The index levels above are not part of either split.

## Disproven Ideas / Dead Ends

These legacy rows have status `dropped`. They stay out of synthesis.

### Claim 14 — DROP · LEGACY-UNVERIFIED

- Ledger status: `dropped` (not re-gated; do not read this as a fresh KEEP)
- Question: 1
- Locator: Notes section
- URL: https://fred.stlouisfed.org/series/CPIAUCSL
- Recorded tier: Tier-1

FRED's CPIAUCSL notes say this index includes roughly 88 percent of the total population and that prices are collected monthly from about 4,000 housing units and approximately 26,000 retail establishments across 87 urban areas.

Legacy note: Dropped as a current description of CPI collection. The same notes point readers to the Handbook of Methods, which states about 93 percent, 75 areas, about 6,000 housing units, and approximately 23,000 establishments. The index levels on the FRED page still match BLS.

## Next Open Hypothesis

The four checkpoint levels are KEEP. The coverage sentence in the CPIAUCSL notes remains the contested item. See [[next-hypotheses]].
