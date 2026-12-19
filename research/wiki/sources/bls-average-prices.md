# BLS average prices for staples

Migration page. Legacy claims below stay LEGACY-UNVERIFIED. On 2026-11-06 the BLS Public Data API v2 was re-read for the four staple series. `raw/` still has no local copy.

## Citation

- Remote primary: https://www.bls.gov/cpi/factsheets/average-prices.htm
- Local raw: missing (`research/raw/` is empty)
- Provenance: `research/findings.tsv` column `id`, preserved byte-for-byte
- Related: [[legacy-findings-inventory]], [[real-inflation-brief]]

## Core thesis

BLS publishes U.S. city average prices for specific goods. The legacy ledger uses those levels, then rescales the latest prices into earlier dollars with all-items CUUR0000SA0. As of 2026-11-18 the latest month is October 2026. BLS says the average-price series is a level, not the preferred measure of price change.

## Verified Facts & Numbers

### This pass — 2026-11-18 — KEEP

Endpoint: `https://api.bls.gov/publicAPI/v2/timeseries/data/`. Status `REQUEST_SUCCEEDED`. October 2026 is `latest` = `true` on all four staple series and on CUUR0000SA0. Footnote lists on the October 2026 cells were empty. October 2025 is `-` on all five series, footnote code X: “Data unavailable due to the 2025 lapse in appropriations.” No file was written to `raw/`. The CPI flat file still returned HTTP 403. FRED’s CSV download timed out, so this pass does not use FRED as a second print of October.

- KEEP. APU0000702111, 2026 M10 = `1.861`. 2026 M09 remains `1.830`.
- KEEP. APU0000708111, 2026 M10 = `2.320`. 2026 M09 remains `2.272`.
- KEEP. APU00007471A, 2026 M10 = `4.608`. 2026 M09 remains `4.631`.
- KEEP. APU0000709112, 2026 M10 = `4.101`. 2026 M09 remains `4.106`.
- KEEP. CUUR0000SA0, 2026 M10 = `337.511`, matching the level already KEEP on [[bls-cpi-u]]. 2026 M09 remains `336.940`. The same request re-read the comparison anchors: 1980 M01 is `77.8`, and 1995 M07 is `152.5`.
- KEEP. October 2026 prices in comparison-month dollars, latest price times the earlier index divided by 337.511, rounded to six decimals: bread 1.861 × 77.8 / 337.511 = 0.428981; eggs 2.320 × 77.8 / 337.511 = 0.534786; gasoline 4.608 × 77.8 / 337.511 = 1.062195; milk 4.101 × 152.5 / 337.511 = 1.852984. Each is below its comparison-month nominal price (0.501, 0.879, 1.110, and 2.477).

The September 2026 levels on the 2026-11-06 pass stay KEEP as September levels. The statement that September 2026 was `latest` is SUPERSEDED by this October read. There is no October 2025 index, so no 12-month percent change from October 2025 to October 2026 is kept. Bread and eggs are higher in October than in September. Milk and gasoline are lower. Those four moves are not one direction.

Adversarial check on the strongest KEEP, that all four October prices are still below the comparison-month nominal price in all-items dollars. Same calendar month, not January or July. The same API call gives October 1980 bread `0.514`, eggs `0.867`, gasoline `1.223`, and CUUR0000SA0 `84.8`. October 1995 milk is `2.473` and CUUR0000SA0 is `153.7`. In those October dollars the October 2026 prices are 1.861 × 84.8 / 337.511 = 0.467578, 2.320 × 84.8 / 337.511 = 0.582902, 4.608 × 84.8 / 337.511 = 1.157765, and 4.101 × 153.7 / 337.511 = 1.867565. All four remain below the same-month nominal price. October 1980 eggs, 0.867, are below January 1980 eggs, 0.879, and the real October 2026 egg price is still below 0.867. That check does not replace the January and July comparisons the brief asks for. It also does not make these series an item-index price change. The 2026-11-06 use rule stays CONTESTED.

### This pass — 2026-11-06 — KEEP

Endpoint: `https://api.bls.gov/publicAPI/v2/timeseries/data/`. Each response status was `REQUEST_SUCCEEDED`. Footnote lists on the cells below were empty. September 2026 is `latest` = `true` on all four series. No file was written to `raw/`.

- KEEP. APU0000702111, white pan bread per pound, 1980 M01 = `0.501`; 2026 M09 = `1.830`.
- KEEP. APU0000708111, grade A large eggs per dozen, 1980 M01 = `0.879`; 2026 M09 = `2.272`.
- KEEP. APU00007471A, gasoline all types per gallon, 1980 M01 = `1.110`; 2026 M09 = `4.631`. The 1978 request also returned data, beginning at 1978 M01 = `0.631`, so January 1980 is not the first month of this series.
- KEEP. APU0000709112, fresh whole fortified milk per gallon, 1995 M07 = `2.477`; 2026 M09 = `4.106`. The 1995 response's earliest period is M07. The 1980 and 1994 requests returned "No Data Available for Series APU0000709112."
- KEEP, using CUUR0000SA0 from the same API this pass: 1980 M01 = `77.8`, 1995 M07 = `152.5`, 2026 M09 = `336.940` (`latest` = `true`). September 2026 prices in comparison-month dollars are 1.830 × 77.8 / 336.940 = 0.422550 for bread, 2.272 × 77.8 / 336.940 = 0.524609 for eggs, 4.631 × 77.8 / 336.940 = 1.069306 for gasoline, and 4.106 × 152.5 / 336.940 = 1.858387 for milk. Each is below its comparison-month nominal price.

Adversarial check on the strongest KEEP, that the September 2026 prices are lower in all-items dollars than the comparison month. Same calendar month, not January: September 1980 bread is `0.511`, eggs `0.898`, gasoline `1.231`, and CUUR0000SA0 is `84.0`. September 1995 milk is `2.459` and CUUR0000SA0 is `153.2`. In those September dollars the September 2026 prices are 0.456224, 0.566415, 1.154520, and 1.866918. All four remain below the same-month nominal price. That check does not replace the January comparison the legacy question asked for. Claim 33's warning was re-read in a later pass on this page. The nominal price KEEPs above are unchanged.

### This pass — 2026-11-06 — KEEP and CONTESTED, what average prices measure

BLS fact sheet `https://www.bls.gov/cpi/factsheets/average-prices.htm`, opening paragraph and the section "How average prices differ from indexes."

- KEEP. "Although average prices are calculated from the price observations collected for the CPI, they serve a different purpose. The CPI measures price change while average prices provide estimates of price levels."
- KEEP. "Average prices are estimates of the average price paid by the consumer, not estimates of price change." The same section says that if time series comparisons are made, "factors besides pure price change, including sample rotation, quality changes, and shifting consumer preferences, may be contributing to differences. The CPI controls for these factors by reflecting price change only for the same or comparable item in the same outlet."
- KEEP. "The BLS does not seasonally adjust average prices."
- KEEP. "Data" section: "Prior to 1978, average prices were estimated each January and then adjusted each month by the price change in the appropriate CPI series. Due to the methodological differences, average price series prior to 1978 and after 1980 are not comparable. Average prices were not published July 1978 through December 1979." The staple series re-read earlier start in 1980 or 1995, inside the later method.
- KEEP. Food average prices are published without sales tax. "Utility and fuel average prices are published with federal, state, and local taxes included." Table 1: item 702111 is white pan bread per pound; 708111 is grade A large eggs per dozen and excludes cartons of 6 or 18; 709112 is fresh whole fortified milk per gallon; 7471A is gasoline, all types, "All unleaded gasoline, all grades."

FRED series page `https://fred.stlouisfed.org/data/APU0000702111`, Notes, last updated 2026-10-14 7:35 AM CDT. Source line: U.S. Bureau of Labor Statistics.

- KEEP. "Average prices are best used to measure the price level in a particular month, not to measure price change over time. It is more appropriate to use CPI index values for the particular item categories to measure price change." The 1980-01-01 value on that page is 0.501 and the 2026-09-01 value is 1.830, matching the API KEEP.

CONTESTED. Whether a time-series comparison of average prices is an appropriate use. FRED says they are best used for the level in a month, not to measure price change, and that the item CPI is more appropriate. The BLS fact sheet says they are not estimates of price change, and also says what to do "if time series comparisons are made." Both agree they are not a pure price index. They do not agree on how flat the prohibition is. The all-items rescaling on [[real-staple-prices]] is a purchasing-power comparison, not the item-index price change the fact sheet describes. It is not superseded.

Adversarial check on the strongest KEEP, the fact sheet's statement that average prices are not estimates of price change. The same page's sample-rotation example says a shift from a downtown gasoline outlet to a cheaper suburban outlet shows up in the average price and does not show up in the index. That is a concrete case of the warning, not a counterexample. The pre-1978 method, which did adjust average prices by the CPI each month, was discontinued and is not comparable with the post-1980 series.

Legacy rows below were not rewritten.

Headings match the legacy log. The sentences are legacy `kept` rows. Their gate here is LEGACY-UNVERIFIED.

### Claim 25 — LEGACY-UNVERIFIED

- Ledger status: `kept` (not re-gated; do not read this as a fresh KEEP)
- Question: 3
- Locator: APU0000702111, 1980 M01 value 0.501; September 2026 value 1.830 on https://data.bls.gov/timeseries/APU0000702111 extracted November 2, 2026
- URL: https://api.bls.gov/publicAPI/v2/timeseries/data/
- Recorded tier: Tier-1

BLS average price APU0000702111, white pan bread per pound, U.S. city average, not seasonally adjusted, is 0.501 dollars in January 1980 and 1.830 dollars in September 2026.

Legacy note: The BLS fact sheet item 702111 defines this as all white pre-packaged regular bread per pound. FRED's BLS republication shows the same two values and was last updated October 14, 2026.

### Claim 26 — LEGACY-UNVERIFIED

- Ledger status: `kept` (not re-gated; do not read this as a fresh KEEP)
- Question: 3
- Locator: CUUR0000SA0 1980 M01 and 2026 M09, applied to APU0000702111
- URL: https://download.bls.gov/pub/time.series/cu/cu.data.1.AllItems
- Recorded tier: Tier-1

In January 1980 dollars, the September 2026 white-pan-bread price of 1.830 dollars is 0.422550 dollars, using CUUR0000SA0 of 77.8 in January 1980 and 336.940 in September 2026.

Legacy note: Computed as 1.830 x 77.8 / 336.940. Rounded to the penny, 0.42 dollars, below the January 1980 price of 0.501 dollars.

### Claim 27 — LEGACY-UNVERIFIED

- Ledger status: `kept` (not re-gated; do not read this as a fresh KEEP)
- Question: 3
- Locator: APU0000708111, 1980 M01 value 0.879; September 2026 value 2.272 on https://data.bls.gov/timeseries/APU0000708111
- URL: https://api.bls.gov/publicAPI/v2/timeseries/data/
- Recorded tier: Tier-1

BLS average price APU0000708111, grade A large eggs per dozen, is 0.879 dollars in January 1980 and 2.272 dollars in September 2026.

Legacy note: Fact sheet item 708111: large white Grade A eggs sold by the dozen. FRED prints the same two values.

### Claim 28 — LEGACY-UNVERIFIED

- Ledger status: `kept` (not re-gated; do not read this as a fresh KEEP)
- Question: 3
- Locator: CUUR0000SA0 77.8 and 336.940 applied to APU0000708111
- URL: https://download.bls.gov/pub/time.series/cu/cu.data.1.AllItems
- Recorded tier: Tier-1

In January 1980 dollars, the September 2026 egg price of 2.272 dollars is 0.524609 dollars.

Legacy note: Computed as 2.272 x 77.8 / 336.940. That is below the January 1980 price of 0.879 dollars.

### Claim 29 — LEGACY-UNVERIFIED

- Ledger status: `kept` (not re-gated; do not read this as a fresh KEEP)
- Question: 3
- Locator: APU00007471A, 1980 M01 value 1.110; September 2026 value 4.631 on https://data.bls.gov/timeseries/APU00007471A
- URL: https://api.bls.gov/publicAPI/v2/timeseries/data/
- Recorded tier: Tier-1

BLS average price APU00007471A, gasoline, all types, per gallon, is 1.110 dollars in January 1980 and 4.631 dollars in September 2026.

Legacy note: Fact sheet item 7471A: all unleaded gasoline, all grades. The FRED series begins January 1978, so January 1980 is not the first month, but it is the comparison month the question asks for.

### Claim 30 — LEGACY-UNVERIFIED

- Ledger status: `kept` (not re-gated; do not read this as a fresh KEEP)
- Question: 3
- Locator: CUUR0000SA0 77.8 and 336.940 applied to APU00007471A
- URL: https://download.bls.gov/pub/time.series/cu/cu.data.1.AllItems
- Recorded tier: Tier-1

In January 1980 dollars, the September 2026 gasoline price of 4.631 dollars is 1.069306 dollars.

Legacy note: Computed as 4.631 x 77.8 / 336.940. That is below the January 1980 price of 1.110 dollars.

### Claim 31 — LEGACY-UNVERIFIED

- Ledger status: `kept` (not re-gated; do not read this as a fresh KEEP)
- Question: 3
- Locator: APU0000709112, 1995 M07 value 2.477; September 2026 value 4.106 on https://data.bls.gov/timeseries/APU0000709112
- URL: https://api.bls.gov/publicAPI/v2/timeseries/data/
- Recorded tier: Tier-1

BLS average price APU0000709112, fresh whole fortified milk per gallon, begins in July 1995 at 2.477 dollars and is 4.106 dollars in September 2026.

Legacy note: FRED dates the series from 1995-07-01 to 2026-09-01 and prints the same two values. Fact sheet item 709112. There is no January 1980 observation.

### Claim 32 — LEGACY-UNVERIFIED

- Ledger status: `kept` (not re-gated; do not read this as a fresh KEEP)
- Question: 3
- Locator: CUUR0000SA0 year 1995 period M07, value 152.5, and 2026 M09 value 336.940
- URL: https://download.bls.gov/pub/time.series/cu/cu.data.1.AllItems
- Recorded tier: Tier-1

CUUR0000SA0 is 152.5 in July 1995, and in those July 1995 dollars the September 2026 milk price of 4.106 dollars is 1.858387 dollars.

Legacy note: Computed as 4.106 x 152.5 / 336.940. That is below the July 1995 price of 2.477 dollars.

### Claim 33 — LEGACY-UNVERIFIED

- Ledger status: `kept` (not re-gated; do not read this as a fresh KEEP)
- Question: 3
- Locator: Notes under series APU0000702111, sourced to the Bureau of Labor Statistics
- URL: https://fred.stlouisfed.org/data/APU0000702111
- Recorded tier: Tier-1

BLS says average prices are best used to measure the price level in a particular month, not to measure price change over time, and that CPI index values for the item categories are the appropriate measure of price change.

Legacy note: The same sentence appears on the FRED pages for APU0000708111, APU0000709112, and APU00007471A. The real-dollar figures above use all-items CUUR0000SA0, as the question specifies, not each item's own CPI.

## Contested Claims

The legacy ledger contains no row with status `contested`. Where two primaries disagree, both rows stay on their source pages under the original status, and the split is described in [[long-run-price-index]] or [[inflation-welfare-costs]]. This migration does not adjudicate those splits.

## Disproven Ideas / Dead Ends

These legacy rows have status `dropped`. They stay out of synthesis.

### Claim 34 — DROP · LEGACY-UNVERIFIED

- Ledger status: `dropped` (not re-gated; do not read this as a fresh KEEP)
- Question: 3
- Locator: Date range 1995-07-01 to 2026-09-01, first row 1995-07-01
- URL: https://fred.stlouisfed.org/data/APU0000709112
- Recorded tier: Tier-1

APU0000709112 has a January 1980 U.S. city average price for fresh whole fortified milk per gallon.

Legacy note: Dropped. The gallon series starts in July 1995. The half-gallon series 709111 is a different item and was discontinued after December 1997.

## Next Open Hypothesis

See [[next-hypotheses]]. Reopen the remote primary, or deposit it in `raw/`, before any claim on this page can leave LEGACY-UNVERIFIED.
