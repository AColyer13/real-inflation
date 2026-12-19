# CPI imputation methods and source shares

Read 2026-12-13. The methods page was opened live. The workbook was opened from Internet Archive capture `20261128082913`. The live workbook URL returned HTTP 403. That capture is dated November 28, 2026, before the methods page’s last-modified date of December 10, 2026. The December 10 workbook was not opened. `raw/` has no copy.

The sheet runs from January 2019. This pass re-keyed January 2025 through October 2026 on both sheets, the header row, and the October 2025 note. January 2019 was checked as the first data row. The months from February 2019 through December 2024 were not re-keyed.

## Citation

- Remote primary: U.S. Bureau of Labor Statistics, “Imputation.” https://www.bls.gov/cpi/tables/imputation.htm. Last Modified Date: December 10, 2026.
- Workbook named on that page: https://www.bls.gov/cpi/tables/imputation-source-201901-present.xlsx. Not opened on the live host.
- Archive opened: https://web.archive.org/web/20261128082913id_/https://www.bls.gov/cpi/tables/imputation-source-201901-present.xlsx. Capture date 2026-11-28.
- Linked and not re-read this pass: the handbook imputation section, https://www.bls.gov/opub/hom/cpi/calculation.htm#imputation, and the response-rate tables, https://www.bls.gov/cpi/tables/response-rates/home.htm.
- Local raw: missing (`research/raw/` is empty)
- Related: [[bls-cpi-november-2025]], [[bls-cpi-percent-changes]], [[bls-cpi-shutdown-2025-faq]], [[bls-mlr-2026-housing-imputation]], [[bureau-of-labor-statistics]]

## Core thesis

The imputation page states how a missing price is filled inside the commodities-and-services survey and the housing survey. The workbook prints the mix of those methods. November 2025 has a commodities-and-services row. That row is not an index level, and it is not the annual-average formula for motor vehicle insurance.

## Verified Facts & Numbers

KEEP. The page: “Imputation is a procedure for handling missing information by using similar data to produce a statistical estimate for that value.” “Tables 1 and 2 show the use of these different imputation methods for the CPI Commodities and Services (C&S) survey and Housing survey, respectively. They do not represent an overall imputation rate for each survey.”

KEEP. Home cell: “BLS uses the average change in price observed for sampled products or services in the same category and same location as the missing product’s price.” Different cell: “If all prices are unavailable in the home cell, BLS uses different cell imputation, which maintains the item category but expands geography.” Carry-forward: “If all prices for a category are unavailable across all regions, then carry-forward imputation is chosen. This technique sets the current month's price of a missing product or service to its previous month's price.”

KEEP. Housing. A recently vacant unit “is imputed by the average change in rent for units within the same location with a recent change in occupancy.” “Long-term vacant units are imputed using the average rent change of non-vacant units occupied for at least 6 months.” A non-interview “is imputed by the average change in rent observed for housing units within the same nominal rent class (low, medium, or high rent) within the same location.” “BLS began calculating and publishing the imputation data series in 2019.”

KEEP. Commodities and Services sheet, title “Percent distribution of imputation sources for the commodities and services price survey.” Columns: Month, Home cell, Different cell, Carry forward. January 2019 is 93, 7, and 0. The 2025 rows are January 90, 10, 0; February 91, 9, 0; March 85, 15, 0; April 71, 29, 0; May 70, 30, 0; June 65, 35, 0; July 68, 32, 0; August 64, 36, 0; September 60, 40, 0; October dashes; November 66, 34, 0; December 60, 40, 0. Each numbered triple sums to 100. January through October 2026: 62 and 38, 60 and 40, 61 and 39, 60 and 40, 63 and 37, 61 and 39, 63 and 37, 62 and 38, 62 and 38, and 62 and 38, each with carry-forward 0. October 2026 is the last data row in this capture.

KEEP. Housing sheet, title “Percent distribution of imputation sources for the housing survey.” Columns: Month, Non-interview, Vacancy. January 2019 is 81 and 19. The 2025 rows are January 87 and 13, February 88 and 12, March 90 and 10, April 88 and 12, May 92 and 8, June 93 and 7, July 91 and 9, August 92 and 8, September 92 and 8, October dashes, November 92 and 8, December 92 and 8. January through October 2026: 92 and 8, 91 and 9, 91 and 9, 91 and 9, 91 and 9, 91 and 9, 92 and 8, 91 and 9, 92 and 8, and 91 and 9. Both sheets end with “Note: The Oct 2025 data values are not available due to the 2025 lapse in appropriations.”

### Adversarial check

The November 2025 commodities-and-services shares are 66, 34, and 0. [[bls-cpi-november-2025]] still prints a dash for the November 2025 motor-vehicle-insurance index. A published imputation mix for that month does not fill the insurance index. The methods page does not say the insurance index is calculated from this survey. The news release says a few indexes use nonsurvey sources and does not name insurance.

Carry-forward, as defined on this page, sets a missing price to the previous price when the category is missing in every region. [[bls-cpi-percent-changes]] already records that carrying September 2025 insurance forward does not recover the annual 893.544. This workbook’s carry-forward column is 0 in every 2025 and 2026 month that was re-keyed, except the October 2025 dashes.

## Contested Claims

No split between the methods sentences and the workbook headers. The live page was last modified December 10, 2026. The workbook read here is the November 28, 2026 capture. A later workbook could change the October 2026 shares. Those later cells were not opened.

## Disproven Ideas / Dead Ends

DROP. The workbook has no motor-vehicle-insurance row, no 893.544, no 894.384, no 221.841, and no 218.311. It does not state an annual-average formula. The shares are the mix among imputed prices. The page says they are not an overall imputation rate.

DROP. Campbell’s approximately 3.0 percent is not on this page. The March 2000 Lucas results section was not opened. Claim 45 stays DROP.

## Next Open Hypothesis

See [[next-hypotheses]]. The procedure that turns ten published CUUR0000SETE months into the annual 893.544, and ten CWUR0000SEHP03 months into 221.841, is still unstated. This file is the imputation mix, not that procedure.
