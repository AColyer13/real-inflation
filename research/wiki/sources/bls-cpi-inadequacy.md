# CPI series inadequate for publication

Read 2026-12-18. The parent page and both count pages were read from the live site. The workbook was read from Internet Archive capture `20261128083342`. A direct download of the xlsx returned HTTP 403. `raw/` has no copy.

The March 2000 Lucas body was checked the same day and was not opened. OpenAlex `updated_date` is still 2026-12-16T07:09:27.436939.

## Citation

- Remote primary: U.S. Bureau of Labor Statistics, “Series inadequate for publication.” https://www.bls.gov/cpi/tables/inadequacy.htm. Last modified December 10, 2026.
- CPI count page, read the same day: https://www.bls.gov/cpi/tables/inadequacy-index-data.htm. Last modified December 10, 2026.
- Average-price count page, read the same day: https://www.bls.gov/cpi/tables/inadequacy-average-price-data.htm. Last modified December 10, 2026.
- Workbook, archive opened: https://web.archive.org/web/20261128083342id_/https://www.bls.gov/cpi/tables/inadequate-series-counts-201901-present.xlsx. Live URL, not opened: https://www.bls.gov/cpi/tables/inadequate-series-counts-201901-present.xlsx.
- Earlier HTML capture, read the same day: https://web.archive.org/web/20261128083044id_/https://www.bls.gov/cpi/tables/inadequacy-index-data.htm. Last modified November 10, 2026.
- Local raw: missing (`research/raw/` is empty)
- Related: [[bls-cpi-shutdown-2025-faq]], [[bls-cu-data-transportation]], [[bls-cpi-intervention-2026]], [[bureau-of-labor-statistics]]

## Core thesis

The inadequacy pages count how many CPI and average-price series were withheld for insufficient sample. They do not name motor vehicle insurance, and they do not print 893.544. November 2025 is 45 CPI-U series, 52 CPI-W series, and 0 C-CPI-U series. That count is not the shutdown FAQ’s two series.

## Verified Facts & Numbers

KEEP. The parent page, last modified December 10, 2026. “This page shows the number of CPI and average price series that were inadequate for publication because of insufficient sample in each of the last 13 months.” “BLS began calculating and publishing the inadequacy data series in 2019.”

KEEP. The live CPI count page, same last-modified date. November 2025 is 45, 52, and 0. December 2025 is 26, 31, and 0. October 2026 is 16, 14, and 0. November 2026 is 16, 17, and 0. The table has those thirteen months, November 2025 through November 2026. October 2025 is not a row.

KEEP. The live average-price page, same last-modified date. November 2025 is 201. October 2026 is 192. November 2026 is 194. The thirteen months run from November 2025 through November 2026.

KEEP. Archive workbook `20261128083342`, sheet `Consumer Price Indexes`. January 2019 through October 2026 is 94 month rows. November 2025 is 45, 52, and 0. December 2025 is 26, 31, and 0. November 2024 is 19, 19, and 0. October 2025 is a dash in all three columns. The note under the table is “Note: The Oct 2025 data values are not available due to the 2025 lapse in appropriations.” The C-CPI-U cell is 0 in every other month on the sheet. No cell names a series, and no cell prints 893.544. The sheet ends at October 2026. It has no November 2026 row.

KEEP. The same workbook, sheet `Average Prices`. November 2025 is 201. October 2025 is a dash. October 2026 is 192. The same lapse note is printed under that sheet. The sheet ends at October 2026.

KEEP, as the overlap check. The twelve CPI months from November 2025 through October 2026 on the December 10 HTML match the archive workbook, including November 2025 at 45, 52, and 0. The twelve average-price months in that same span also match, including November 2025 at 201 and October 2026 at 192. The December 10 HTML adds November 2026 and drops October 2025 from the thirteen-month window. The November 10, 2026 HTML capture still prints October 2025 as dashes and November 2025 as 45, 52, and 0.

### Adversarial check

The strongest new print is November 2025 at 45 CPI-U series. The archive HTML and the December 10 HTML both print 45, and the workbook prints 45, so the digit is not a one-page slip. It is not the two series in question 12 of [[bls-cpi-shutdown-2025-faq]]. That question names CPI-U motor vehicle insurance and CPI-W moving, storage, and freight expense as the series also missing November. Forty-five minus December 2025’s 26 is 19, not 2. November 2024 on the same sheet is 19, not 45. The page gives a count. It does not give the series list, and it does not give an index level.

## Contested Claims

CONTESTED with question 12, unchanged. The count page’s November 2025 CPI-U figure is 45. The FAQ’s lapse sentence names two series. Both sentences were already, or are now, read. Neither says that 45 is those two series.

CONTESTED on the parent page’s link titles. The first “View data” link is titled “Table 1: Imputation source for the commodities and services price survey, percent.” The second is titled “Table 2: Imputation source for the housing survey, percent.” The pages those links open are the count tables above. They are not imputation-source percent tables. [[bls-cpi-imputation]] is a different page.

## Disproven Ideas / Dead Ends

DROP. These pages are not the source of the 2025 motor-vehicle-insurance annual 893.544. They print no series id, no monthly index, and no annual-average formula. The ten-month mean 893.0515 on [[bls-cu-data-transportation]] remains unexplained by this count.

DROP. Campbell’s approximately 3.0 percent is not on these pages. OpenAlex for Lucas, DOI 10.1111/1468-0262.00109, updated 2026-12-16T07:09:27.436939, still returns `is_oa` false, `oa_status` closed, `oa_url` null, `any_repository_has_fulltext` false, and `has_fulltext` false. That timestamp was already logged on 2026-12-16. Claim 45 stays DROP.

## Next Open Hypothesis

See [[next-hypotheses]]. The published procedure that turns the ten CUUR0000SETE months into 893.544, and the ten CWUR0000SEHP03 months into 221.841, is still unstated. This count does not identify which 45 CPI-U series were inadequate in November 2025. The June 2005 OECD pages 10–11 and Randolph’s page 365 are still unread.
