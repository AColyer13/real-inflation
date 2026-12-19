# BLS CPI-U all-items index

Migration page. Legacy claims below stay LEGACY-UNVERIFIED. A later pass, recorded in this file, re-read four months on the BLS Public Data API. The flat file was not re-downloaded. `raw/` still has no local copy.

## Citation

- Remote primary: https://download.bls.gov/pub/time.series/cu/cu.data.1.AllItems
- Local raw: missing (`research/raw/` is empty)
- Provenance: `research/findings.tsv` column `id`, preserved byte-for-byte
- Related: [[legacy-findings-inventory]], [[real-inflation-brief]], [[bls-cpi-reference-base-1988]]

## Core thesis

CUUR0000SA0 is the not-seasonally-adjusted CPI-U, U.S. city average, all items, 1982-84=100. The legacy ledger reads January 1980, January 2000, January 2020, and September 2026 from the BLS flat file and computes cumulative percent changes from those printed levels. CUSR0000SA0 is the seasonally adjusted counterpart and is not interchangeable for those cumulative changes.

## Verified Facts & Numbers

### This pass — 2026-12-11 — KEEP

USDL-26-0042 was read from the archived PDF, 37 pages. `https://www.bls.gov/news.release/archives/cpi_01132026.pdf`. The release is embargoed until 8:30 a.m. ET Tuesday, January 13, 2026. Table 1 is PDF page 8. The HTML archive was opened and its table header was not used, because the converter joined “Nov. 2025” to the wrong header cell. `raw/` has no copy. The API `https://api.bls.gov/publicAPI/v1/timeseries/data/` returned status `REQUEST_SUCCEEDED` with an empty message list.

- KEEP. PDF page 4: the CPI-U “increased 2.7 percent over the last 12 months to an index level of 324.054 (1982-84=100). For the month, the index was unchanged prior to seasonal adjustment.” The CPI-W “increased 2.6 percent over the last 12 months to an index level of 317.014 (1982-84=100). For the month, the index decreased 0.1 percent prior to seasonal adjustment.” The lead sentence says the CPI-U “increased 0.3 percent on a seasonally adjusted basis in December” and “increased 2.7 percent before seasonal adjustment.” The C-CPI-U “increased 2.5 percent over the last 12 months” and “decreased 0.1 percent” on a not seasonally adjusted basis. The release does not print a C-CPI-U level.
- KEEP. Table 1 headers: relative importance Nov. 2025; unadjusted indexes Dec. 2024, Nov. 2025, and Dec. 2025. All items is 100.000, 315.605, 324.122, and 324.054. The unadjusted changes are 2.7 and 0.0. The Nov. 2025–Dec. 2025 seasonally adjusted change is 0.3. The Sep. 2025–Oct. 2025 and Oct. 2025–Nov. 2025 cells are dashes.
- KEEP. Table 1, motor vehicle insurance, relative importance Nov. 2025 is 2.816. The unadjusted indexes are Dec. 2024 868.417, Nov. 2025 a dash, and Dec. 2025 892.879. The Dec. 2024–Dec. 2025 change is 2.8. The one-month unadjusted cell and the three seasonally adjusted cells are dashes. This 2.816 is not the factsheet’s December 2025 relative importance 2.754 on [[bls-cpi-motor-vehicle-insurance]], and it is not the October 2026 weight 2.531.
- KEEP. Table 1 relative importances: food 13.657, energy 6.315, and all items less food and energy 80.028. Food at home is 7.973 and food away from home is 5.684. Commodities less food and energy commodities is 19.223. Services less energy services is 60.805. The six food-at-home groups are cereals and bakery products 1.095, meats, poultry, fish, and eggs 1.644, dairy and related products 0.709, fruits and vegetables 1.307, nonalcoholic beverages and beverage materials 0.915, and other food at home 2.304.
- KEEP. API CUUR0000SA0 is 315.605 for 2024 M12, 324.122 for 2025 M11, and 324.054 for 2025 M12. 2025 M10 is `-`, footnote code X. CWUR0000SA0 is 309.067 for 2024 M12, 317.414 for 2025 M11, and 317.014 for 2025 M12. CUUR0000SETE is 868.417 for 2024 M12 and 892.879 for 2025 M12. The 2025 insurance response has M10 as a dash and has no M11 row. CUSR0000SA0 is 325.063 for 2025 M11 and 326.031 for 2025 M12. 2025 M10 is a dash. The release does not print 326.031.

Adversarial check on 2.816. (892.879 / 868.417 − 1) × 100 = 2.8168495089340606, which rounds to the printed 2.8 and is not the relative-importance cell. (324.054 / 315.605 − 1) × 100 = 2.6770805278750194, which rounds to 2.7. (324.054 / 324.122 − 1) × 100 = −0.020979754536884405, which rounds to the printed 0.0. (317.014 / 309.067 − 1) × 100 = 2.5712871319163817, which rounds to 2.6. (317.014 / 317.414 − 1) × 100 = −0.12601838608252228, which rounds to −0.1. (326.031 / 325.063 − 1) × 100 = 0.297788428704604, which rounds to the printed seasonally adjusted 0.3. 13.657 + 6.315 + 80.028 = 100.000. 7.973 + 5.684 = 13.657. 19.223 + 60.805 = 80.028. The API indexes match the printed unadjusted levels. The weight 2.816 is a November 2025 column, not a restatement of 2.754.

CONTESTED. The six food-at-home groups sum to 7.974, not the printed food-at-home 7.973. PDF page 1 and the Table A note say “The Oct and Nov 2025 data values are not available due to the 2025 lapse in appropriations.” A note on PDF page 2, above Table A, and the Table 1 note name October only. Table 1 prints November 2025 all items at 324.122. The November 2025 insurance cell is a dash. Those notes and that printed November all-items cell all stand.

DROP. The release does not print 893.544 or a two-missing-month annual formula. OpenAlex for Lucas, DOI 10.1111/1468-0262.00109, returned `updated_date` 2026-12-11T08:11:17.765722, `is_oa` false, `oa_status` closed, `any_repository_has_fulltext` false, and `has_fulltext` false. That timestamp is later than 2026-12-10T08:27:13.731797. The March 2000 results section was not opened. Claim 45 stays DROP.

### This pass — 2026-12-10 — KEEP

The November 2026 CPI news release was read from the HTML page and from PDF pages 1–6. `https://www.bls.gov/news.release/cpi.nr0.htm` and `https://www.bls.gov/news.release/pdf/cpi.pdf`, last modified December 10, 2026. The release is embargoed until 8:30 a.m. ET Thursday, December 10, 2026, USDL-26-1764. Table 1 was read from `https://www.bls.gov/news.release/cpi.t01.htm`. The API `https://api.bls.gov/publicAPI/v2/timeseries/data/` returned status `REQUEST_SUCCEEDED` with an empty message list. `raw/` has no copy.

- KEEP. PDF page 4, “Not seasonally adjusted CPI measures”: the CPI-U “increased 3.7 percent over the last 12 months to an index level of 336.040 (1982-84=100). For the month, the index fell 0.4 percent prior to seasonal adjustment.” The HTML summary prints the same two sentences. The lead sentence says the CPI-U “decreased 0.1 percent on a seasonally adjusted basis in November after rising 0.4 percent in October and 0.6 percent in September,” and “increased 3.7 percent before seasonal adjustment.”
- KEEP. The same paragraph: the CPI-W “increased 3.6 percent over the last 12 months to an index level of 328.896 (1982-84=100). For the month, the index decreased 0.7 percent prior to seasonal adjustment.” The C-CPI-U “increased 3.5 percent over the last 12 months” and “decreased 0.4 percent” on a not seasonally adjusted basis. “The indexes for the past 10 to 12 months are subject to revision.” The release does not print a C-CPI-U index level.
- KEEP. Table 1, all items, relative importance October 2026 is 100.000. Unadjusted indexes are November 2025 324.122, October 2026 337.511, and November 2026 336.040. Unadjusted percent changes are 3.7 and −0.4. Seasonally adjusted percent changes are 0.6, 0.4, and −0.1.
- KEEP. API CUUR0000SA0 2026 M11 is `336.040` and `latest` is true. 2026 M10 remains `337.511`. 2026 M09 remains `336.940`. 2025 M11 is `324.122`. 2025 M10 is `-`, footnote code X. CUSR0000SA0 2026 M11 is `337.196` and `latest` is true. 2026 M10 remains `337.476`. CWUR0000SA0 2026 M11 is `328.896`. 2026 M10 is `331.147`. 2025 M11 is `317.414`. SUUR0000SA0 2026 M11 is `186.308`, 2026 M10 is `187.099`, and 2025 M11 is `179.936`.
- KEEP. Table 1, gasoline (all types): 276.152, 380.510, and 337.531. The unadjusted changes are 22.2 and −11.3. The November seasonally adjusted change is −8.6. The energy section says gasoline fell 8.6 percent and, before seasonal adjustment, 11.3 percent.
- KEEP. Table 1, motor vehicle insurance, relative importance October 2026 is 2.531. The November 2025 index cell and the 12-month cell are dashes. October 2026 is 854.597 and November 2026 is 858.676. The unadjusted one-month change is 0.5. The seasonally adjusted changes are 0.1, 0.7, and 0.8. The body says the motor vehicle insurance index rose 0.8 percent in November. API CUUR0000SETE 2026 M11 is `858.676` and 2026 M10 is `854.597`. The 2025 response includes M10 as a dash and does not include M11.
- KEEP. Table 1, rent of primary residence, November 2026 is 452.596 and October 2026 is 451.486. Owners’ equivalent rent is 448.053 and 446.813. API CUUR0000SEHA and CUUR0000SEHC match those four cells. Both series still print a dash for 2025 M10.
- KEEP. The technical note still says the CPI-U population is “over 90 percent,” prices come from “75 urban areas,” “about 6,000 housing units,” and “approximately 22,000 retail establishments.” “The CPI-U and CPI-W are considered final when released.” The 0.04 percent one-month standard error is an example. The interval 0.12 to 0.28 is the example for a 0.2 percent change, not the November change of −0.1 percent. The December 2026 release is scheduled for Wednesday, January 13, 2027, at 8:30 a.m. ET.

Adversarial check on 336.040. (336.040 / 324.122 − 1) × 100 = 3.677011, which rounds to the printed 3.7 percent. (336.040 / 337.511 − 1) × 100 = −0.435838, which rounds to −0.4 percent. (337.196 / 337.476 − 1) × 100 = −0.082969, which rounds to the printed seasonally adjusted −0.1 percent. (328.896 / 317.414 − 1) × 100 = 3.617358, which rounds to 3.6 percent. (328.896 / 331.147 − 1) × 100 = −0.679759, which rounds to −0.7 percent. (186.308 / 179.936 − 1) × 100 = 3.541259, which rounds to 3.5 percent. (186.308 / 187.099 − 1) × 100 = −0.422771, which rounds to −0.4 percent. (858.676 / 854.597 − 1) × 100 = 0.477301, which rounds to 0.5 percent. (337.531 / 380.510 − 1) × 100 = −11.295104, which rounds to −11.3 percent. October’s unadjusted 337.511 and adjusted 337.476 are unchanged. The unadjusted 336.040 is final when released. The adjusted 337.196 can be revised for 5 years. The C-CPI-U level 186.308 is the API cell behind the printed percents, and the release says those recent chained indexes are subject to revision.

CONTESTED. Table 1’s food, energy, and all-items-less-food-and-energy relative importances are 13.480, 7.602, and 78.919. They sum to 100.001, not the printed all-items 100.000. The six food-at-home groups, 1.013, 1.944, 0.734, 1.283, 0.985, and 2.218, sum to 8.177, not the printed food-at-home 8.176. Food at home 8.176 plus food away from home 5.304 is 13.480. The October 2026 insurance weight 2.531 is not the May 20, 2026 factsheet’s December 2025 weight 2.754. Both dates stand. The January 13, 2026 print 2.816 had an unread header on this pass. That sentence is SUPERSEDED by the 2026-12-11 reading of USDL-26-0042. The technical note’s “over 90 percent” and “approximately 22,000” stay CONTESTED with the handbook’s about 93 percent and approximately 23,000 on [[bls-cpi-methods]].

DROP. The PDF text layer on page 1 splits the core’s “0.2” and places “The Nov 2025 data values are not available” ahead of Table A. That layer also prints the embargo date out of order. It is not a reading that the all-items November 2025 index is missing. Table 1 and the API print 324.122. The release does not print 893.544 or a two-missing-month annual formula. OpenAlex for Lucas, DOI 10.1111/1468-0262.00109, returned `updated_date` 2026-12-10T08:27:13.731797, `is_oa` false, `oa_status` closed, `any_repository_has_fulltext` false, and `has_fulltext` false. That timestamp is later than 2026-12-09T08:50:49.936800. The March 2000 results section was not opened. Claim 45 stays DROP.

### This pass — 2026-11-22 — KEEP

The BLS Public Data API v2 was read for the 1913 annual average while checking [[bls-bulletin-699]]. Status `REQUEST_SUCCEEDED`. `https://api.bls.gov/publicAPI/v2/timeseries/data/`.

- KEEP. CUUR0000SA0, year 1913, period M13, period name Annual, value 9.9. CWUR0000SA0, the same period, value 10.0.
- KEEP. CUUR0000SA0 annual averages, period M13, 1935 through 1939: 13.7, 13.9, 14.4, 14.1, 13.9. Their mean is 14.00. CWUR0000SA0 for those years: 13.8, 13.9, 14.4, 14.2, 14.0. Their mean is 14.06.

The twelve 1913 CPI-U months were already read on 2026-11-06. Their unweighted mean, 9.883333, is not this annual print. The annual value 9.9 is one decimal. It is not the HSUS cell 9.900. A later read, [[bls-cpi-reference-base-1988]], did not return period M13. The means of the published CPI-W months for 1936 and 1937 round to 14.0 and 14.5, not these annual cells 13.9 and 14.4. The annual cells stay as gated.

### This pass — 2026-11-10 night — KEEP

The missing-data fact sheet cited by USDL-26-1685 was read. The Econometric Society page for Lucas, March 2000, was opened again and is still only the abstract, so the journal body was not gated.

- KEEP. `https://www.bls.gov/cpi/factsheets/approximating-missing-data.htm`, last modified December 17, 2025. “Observations in a Consumer Price Index (CPI) series can be missing for a variety of reasons, including October 2025 data values which are not available due to the 2025 lapse in appropriations.”
- KEEP. “If all parties agree, the missing data point can be approximated by taking the geometric mean of the index values. This is done by taking the product of the index value for the months immediately before and immediately after the missing month, and then taking the square root of that product.”
- KEEP. “Data calculated in this way cannot be interpreted as official CPI series, as the calculation is based on two data points and not on CPI’s aggregation method.” “Percent changes based on approximated data should also be considered as unofficial estimates.”
- KEEP. Table 1 uses CPI-U all items for the Washington-Arlington-Alexandria, DC-VA-MD-WV CBSA, series CUURS35ASA0, not the national all-items series. September 2022 is 299.268. November 2022 is 300.085. The product is printed as 89805.837. The geometric mean is 299.676.

Adversarial check. 299.268 × 300.085 = 89805.837780. The square root is 299.676222, which rounds to the printed 299.676. The table’s “√ 89,805.84” is that product rounded before the root, and it gives the same three-decimal result. The example is a local bimonthly series. The fact sheet does not fill the national October 2025 CUUR0000SA0 dash, and it says a geometric-mean fill is not an official CPI series. No national 12-month rate is kept.

### This pass — 2026-11-10 — KEEP

The October 2026 CPI news release and the BLS API were read. `https://www.bls.gov/news.release/cpi.htm`, “CONSUMER PRICE INDEX - OCTOBER 2026,” embargoed 8:30 a.m. ET Tuesday, November 10, 2026, USDL-26-1685.

- KEEP. “Not seasonally adjusted CPI measures”: the CPI-U “increased to an index level of 337.511 (1982-84=100).” “For the month, the index rose 0.2 percent prior to seasonal adjustment.” Table 1, all items, unadjusted Sep. 2026 is 336.940 and Oct. 2026 is 337.511. The unadjusted Sep. 2026–Oct. 2026 change is 0.2 percent.
- KEEP. The lead sentence: the CPI-U “increased 0.4 percent on a seasonally adjusted basis in October.” Table 1’s seasonally adjusted Sep. 2026–Oct. 2026 change is 0.4 percent.
- KEEP. The boxed note: “BLS did not collect survey data for October 2025 because of a lapse in appropriations. For most CPI series, BLS could not publish October 2025 indexes. As a result, BLS cannot publish 12-month percent changes for October 2026 for indexes where October 2025 data are unavailable.” Table 1 prints a dash for the Oct. 2025 all-items index and for the Oct. 2025–Oct. 2026 percent change. The table note says “The Oct 2025 data values are not available due to the 2025 lapse in appropriations.”
- KEEP. API `https://api.bls.gov/publicAPI/v2/timeseries/data/`, status `REQUEST_SUCCEEDED`. CUUR0000SA0 2026 M10 is `337.511` and `latest` is true. 2026 M09 remains `336.940`. CUSR0000SA0 2026 M10 is `337.476` and `latest` is true. 2026 M09 remains `336.298`. CUUR0000SA0 2025 M10 is `-`, footnote code X: “Data unavailable due to the 2025 lapse in appropriations.”

Adversarial check. (337.511 / 336.940 − 1) × 100 = 0.169466 percent, which rounds to the printed 0.2 percent unadjusted monthly change. (337.476 / 336.298 − 1) × 100 = 0.350225 percent, which rounds to the printed 0.4 percent seasonally adjusted monthly change. There is no October 2025 index from which to compute a 12-month rate. The dash is not a zero. No 12-month all-items percent for October 2026 is kept.

The technical note still says “over 90 percent” and “approximately 22,000 retail establishments.” That does not replace the handbook’s about 93 percent and approximately 23,000. The outlet split stays CONTESTED on [[bls-cpi-methods]]. The standing technical note, last modified February 13, 2026, says seasonally adjusted U.S. city average all-items index levels can be revised for up to 5 years, while the CPI-U and CPI-W are final when released. The unadjusted 337.511 is in that final class. The seasonally adjusted 337.476 is a current print, not a final index.

### This pass — 2026-11-06 — KEEP

The BLS flat file `https://download.bls.gov/pub/time.series/cu/cu.data.1.AllItems` returned HTTP 403, so those row locators were not reopened. The same series were read from the BLS Public Data API v2, `https://api.bls.gov/publicAPI/v2/timeseries/data/`, requests with `seriesid` CUUR0000SA0 and CUSR0000SA0. Each response status was `REQUEST_SUCCEEDED` with an empty message list. No local copy was written to `raw/`.

- KEEP. CUUR0000SA0, year 1980, period M01, value `77.8`.
- KEEP. CUUR0000SA0, year 2000, period M01, value `168.8`.
- KEEP. CUUR0000SA0, year 2020, period M01, value `257.971`.
- KEEP. CUUR0000SA0, year 2026, period M09, value `336.940`, field `latest` = `true`.
- KEEP. CUSR0000SA0 on those four periods: `78.00`, `169.30`, `259.127`, and `336.298` (2026 M09 also `latest` = `true`).
- KEEP, computed from the CUUR0000SA0 values just read: (168.8 / 77.8 − 1) × 100 = 116.966581 percent from January 1980 to January 2000; (257.971 / 168.8 − 1) × 100 = 52.826422 percent from January 2000 to January 2020; (336.940 / 257.971 − 1) × 100 = 30.611580 percent from January 2020 to September 2026.

Adversarial check on the strongest KEEP, the September 2026 unadjusted level and its cumulative change from January 2020. The same API responses give a seasonally adjusted cumulative change of (336.298 / 259.127 − 1) × 100 = 29.781150 percent. That is 0.830430 percentage points below the unadjusted change. The adjusted series does not replace the unadjusted one. The flat-file download remains closed, so claim 5's flat-file row is still not the locator for this KEEP. The API value matches the legacy number.

### This pass — 2026-11-07 — KEEP

The same API was read again for the Lehman months used by [[cavallo-rigobon-2016]]. CUUR0000SA0 is 219.086 in 2008 M08, 218.783 in 2008 M09, and 216.573 in 2008 M10. The September change is −0.138302 percent and the October change is −1.010133 percent. CUSR0000SA0 moved from 218.690 to 218.877 in September, a rise, so those official drops are the unadjusted series.

Legacy rows below were not rewritten. Their gate remains LEGACY-UNVERIFIED because this pass did not reopen the flat-file lines or the series-ID fact sheet.

Headings match the legacy log. The sentences are legacy `kept` rows. Their gate here is LEGACY-UNVERIFIED.

### Claim 1 — LEGACY-UNVERIFIED

- Ledger status: `kept` (not re-gated; do not read this as a fresh KEEP)
- Question: 1
- Locator: Table 1, example CUUR0000SA0
- URL: https://www.bls.gov/cpi/factsheets/cpi-series-ids.htm
- Recorded tier: Tier-1

BLS series CUUR0000SA0 is the CPI-U, U.S. city average, all items, not seasonally adjusted, on a regular monthly schedule.

Legacy note: Page last modified March 10, 2023. Character 3 U means not seasonally adjusted; 0000 is the U.S. city average; SA0 is all items.

### Claim 2 — LEGACY-UNVERIFIED

- Ledger status: `kept` (not re-gated; do not read this as a fresh KEEP)
- Question: 1
- Locator: series_id CUUR0000SA0, year 1980, period M01
- URL: https://download.bls.gov/pub/time.series/cu/cu.data.1.AllItems
- Recorded tier: Tier-1

In the BLS all-items flat file, CUUR0000SA0 is 77.8 in January 1980.

Legacy note: Printed as 77.8 with an empty footnote field. File read November 2, 2026.

### Claim 3 — LEGACY-UNVERIFIED

- Ledger status: `kept` (not re-gated; do not read this as a fresh KEEP)
- Question: 1
- Locator: series_id CUUR0000SA0, year 2000, period M01
- URL: https://download.bls.gov/pub/time.series/cu/cu.data.1.AllItems
- Recorded tier: Tier-1

In the BLS all-items flat file, CUUR0000SA0 is 168.8 in January 2000.

Legacy note: Printed as 168.8 with an empty footnote field.

### Claim 4 — LEGACY-UNVERIFIED

- Ledger status: `kept` (not re-gated; do not read this as a fresh KEEP)
- Question: 1
- Locator: series_id CUUR0000SA0, year 2020, period M01
- URL: https://download.bls.gov/pub/time.series/cu/cu.data.1.AllItems
- Recorded tier: Tier-1

In the BLS all-items flat file, CUUR0000SA0 is 257.971 in January 2020.

Legacy note: Printed as 257.971 with an empty footnote field.

### Claim 5 — LEGACY-UNVERIFIED

- Ledger status: `kept` (not re-gated; do not read this as a fresh KEEP)
- Question: 1
- Locator: series_id CUUR0000SA0, year 2026, period M09
- URL: https://download.bls.gov/pub/time.series/cu/cu.data.1.AllItems
- Recorded tier: Tier-1

In the BLS all-items flat file, CUUR0000SA0 is 336.940 in September 2026, and that row is the latest month in the file.

Legacy note: No M10 2026 row is present. FRED CPIAUCNS shows the same September 2026 level and the CPIAUCSL page dates the update October 14, 2026.

### Claim 6 — LEGACY-UNVERIFIED

- Ledger status: `kept` (not re-gated; do not read this as a fresh KEEP)
- Question: 1
- Locator: CUUR0000SA0 1980 M01 and 2000 M01
- URL: https://download.bls.gov/pub/time.series/cu/cu.data.1.AllItems
- Recorded tier: Tier-1

From January 1980 to January 2000, CUUR0000SA0 rose from 77.8 to 168.8, a cumulative increase of 116.966581 percent.

Legacy note: Computed from those two published levels as (168.8 / 77.8 - 1) x 100. Rounded to one decimal, 117.0 percent.

### Claim 7 — LEGACY-UNVERIFIED

- Ledger status: `kept` (not re-gated; do not read this as a fresh KEEP)
- Question: 1
- Locator: CUUR0000SA0 2000 M01 and 2020 M01
- URL: https://download.bls.gov/pub/time.series/cu/cu.data.1.AllItems
- Recorded tier: Tier-1

From January 2000 to January 2020, CUUR0000SA0 rose from 168.8 to 257.971, a cumulative increase of 52.826422 percent.

Legacy note: Computed as (257.971 / 168.8 - 1) x 100. Rounded to one decimal, 52.8 percent.

### Claim 8 — LEGACY-UNVERIFIED

- Ledger status: `kept` (not re-gated; do not read this as a fresh KEEP)
- Question: 1
- Locator: CUUR0000SA0 2020 M01 and 2026 M09
- URL: https://download.bls.gov/pub/time.series/cu/cu.data.1.AllItems
- Recorded tier: Tier-1

From January 2020 to September 2026, CUUR0000SA0 rose from 257.971 to 336.940, a cumulative increase of 30.611580 percent.

Legacy note: Computed as (336.940 / 257.971 - 1) x 100. Rounded to one decimal, 30.6 percent.

### Claim 9 — LEGACY-UNVERIFIED

- Ledger status: `kept` (not re-gated; do not read this as a fresh KEEP)
- Question: 1
- Locator: CUSR0000SA0 years 1980, 2000, 2020, and 2026, periods M01, M01, M01, and M09
- URL: https://download.bls.gov/pub/time.series/cu/cu.data.1.AllItems
- Recorded tier: Tier-1

In the BLS all-items flat file, seasonally adjusted CUSR0000SA0 is 78.00 in January 1980, 169.30 in January 2000, 259.127 in January 2020, and 336.298 in September 2026.

Legacy note: September 2026 is the latest CUSR0000SA0 row in the file. Footnote fields are empty.

### Claim 12 — LEGACY-UNVERIFIED

- Ledger status: `kept` (not re-gated; do not read this as a fresh KEEP)
- Question: 1
- Locator: CUSR0000SA0 1980 M01, 2000 M01, 2020 M01, and 2026 M09
- URL: https://download.bls.gov/pub/time.series/cu/cu.data.1.AllItems
- Recorded tier: Tier-1

Using the seasonally adjusted levels, CUSR0000SA0 rose 117.051282 percent from January 1980 to January 2000, 53.057885 percent from January 2000 to January 2020, and 29.781150 percent from January 2020 to September 2026.

Legacy note: Adversarial check. Computed as (later / earlier - 1) x 100 from 78.00, 169.30, 259.127, and 336.298. The 2020-to-2026 change is 0.830430 percentage points below the not-seasonally-adjusted change.

### Claim 42 — LEGACY-UNVERIFIED

- Ledger status: `kept` (not re-gated; do not read this as a fresh KEEP)
- Question: 5
- Locator: CUUR0000SA0 2008 M08, M09, and M10
- URL: https://download.bls.gov/pub/time.series/cu/cu.data.1.AllItems
- Recorded tier: Tier-1

Not-seasonally-adjusted CUUR0000SA0 fell from 219.086 in August 2008 to 218.783 in September 2008, a drop of 0.138 percent, and from 218.783 in September to 216.573 in October 2008, a drop of 1.010 percent.

Legacy note: Adversarial check of the paper's official CPI figures. Rounded to two decimals, the September drop is 0.14 percent and the October drop is 1.01 percent, matching the article.

## Contested Claims

The legacy ledger contains no row with status `contested`. Where two primaries disagree, both rows stay on their source pages under the original status, and the split is described in [[long-run-price-index]] or [[inflation-welfare-costs]]. This migration does not adjudicate those splits.

## Disproven Ideas / Dead Ends

No legacy `dropped` row is filed on this page.

## Next Open Hypothesis

See [[next-hypotheses]]. Reopen the remote primary, or deposit it in `raw/`, before any claim on this page can leave LEGACY-UNVERIFIED. The December 2026 CPI release is scheduled for January 13, 2027. USDL-26-0042 dates 2.816 as the November 2025 insurance weight. [[bls-cpi-november-2025]] leaves the November 2025 insurance index as a dash and does not state the two-missing-month annual formula.
