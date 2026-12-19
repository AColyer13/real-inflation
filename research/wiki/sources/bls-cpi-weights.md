# CPI expenditure weights

The calculation chapter dated its expenditure example “as of 2023.” These pages name the years used after that.

## Citation

- Remote primary: https://www.bls.gov/cpi/tables/relative-importance/weight-update-comparison-2026.htm
- Local raw: missing (`research/raw/` is empty)
- Related: [[bls-cpi-methods]], [[bls-cpi-u]]

## Verified Facts & Numbers

### This pass — 2026-11-13 afternoon — KEEP

- KEEP. `https://www.bls.gov/cpi/tables/relative-importance/`, last modified July 30, 2026. “Beginning with January 2023 indexes, the BLS will update the CPI spending weights annually, reflecting spending from two years prior. For example, consumer purchases made in 2021 are used by BLS as the spending weights for January through December 2023 CPI-U, CPI-W, and R-CPI-E indexes.” “The revised, annual weight update schedule will result in spending weights being lagged, on average, 24 months from the date of the index.” “Relative importance ratios cannot be used as estimates of current spending patterns or as indicators of changing consumer expenditures in the intervals between weight revisions.”
- KEEP. `https://www.bls.gov/cpi/tables/relative-importance/weight-update-comparison-2026.htm`, last modified February 13, 2026. Table 1 compares January 2026 “new” weights, “the official indexes based on the 2024 expenditure data,” with “old” weights, “what the index values and percentages would be had the previous weights from 2023 remained in place.” All items, CUUR0000SA0: January 2026 new (2024) weights 325.252; January 2026 old (2023) weights 325.364; December 2025 old (2023) weights 324.054. Table 2, 1-month not seasonally adjusted percent change: new weights 0.37, old weights 0.40, difference −0.03.
- KEEP. `https://www.bls.gov/cpi/tables/relative-importance/weight-update-comparison-2025.htm`, last modified February 12, 2025. January 2025 official indexes are “based on the 2023 expenditure data.” The previous weights are “from 2022.” All items, CUUR0000SA0: January 2025 new (2023) weights 317.671; January 2025 old (2022) weights 317.742; December 2024 old (2022) weights 315.605.
- KEEP. The BLS Public Data API v2, series CUUR0000SA0, read 2026-11-13, returns the new-weight column and the preceding December, not the old-weight January column. December 2024 is 315.605. January 2025 is 317.671. December 2025 is 324.054. January 2026 is 325.252. October 2026 remains 337.511, already KEEP on [[bls-cpi-u]].
- KEEP. `https://www.bls.gov/cpi/tables/relative-importance/weight-update-information-2027.htm`, last modified July 30, 2026. “BLS plans to release the 2027 CPI weight update in February 2027 as scheduled.” For missing Consumer Expenditure data, “BLS will adjust the 1/3 fewer expenditures in July and October 2025 by 3 and the 2/3 fewer expenditures in August and September 2025 by 3/2.” For the final C-CPI-U, “BLS will create October weights as a copy of September weights, and November weights as a copy of December weights.”

The calculation chapter’s sentence “As of 2023, the CPI-U and CPI-W had an expenditure reference period of 2021” matches this page’s example for calendar 2023. It is not replaced. The years after 2023 are the ones named here: 2024 indexes used 2022 expenditure data through December 2024, 2025 indexes use 2023 expenditure data, and 2026 indexes use 2024 expenditure data.

Adversarial check on the January 2026 all-items change. 325.252 − 324.054 = 1.198, and 1.198 / 324.054 = 0.3697 percent, which rounds to the printed 0.37. 325.364 − 324.054 = 1.310, and 1.310 / 324.054 = 0.4043 percent, which rounds to the printed 0.40. 0.37 − 0.40 = −0.03. The published January levels match the new-weight column only. The old-weight January levels are the comparison, not the published index. A one-third shortfall leaves two thirds, and the reciprocal of two thirds is 3/2. A two-thirds shortfall leaves one third, and the reciprocal of one third is 3. The 2027 page pairs the factor 3 with the one-third shortfall and the factor 3/2 with the two-thirds shortfall. Those factors are quoted as printed. They are not restated here as the inverses of the shortfalls. On 2026-12-07 [[bls-cex-shutdown-2025]] was read. That page and the PUMD instructions print the inverse pairing, 3/2 for July and October and 3 for August and September. The 2027 sentence stays as printed. The two pairings are CONTESTED.
