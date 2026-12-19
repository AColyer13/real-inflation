# Revised seasonally adjusted CPI indexes, 2021–2025

Read 2026-12-12 from the Internet Archive capture `20261128083322` of the official workbook. The live URL returned HTTP 403. `raw/` has no copy. The sheet is `U_S__CITY_AVG`, 6,362 rows. All 424 unadjusted rows for 2025 were classified. The all-items, motor-vehicle-insurance, and freight blocks were read month by month. The other item rows were not re-keyed.

## Citation

- Remote primary: U.S. Bureau of Labor Statistics, “CPI Revised seasonally adjusted indexes and factors, 2021-2025.” https://www.bls.gov/cpi/tables/seasonal-adjustment/revised-seasonally-adjusted-indexes-2025.xlsx. Not opened on the live host.
- Archive opened: https://web.archive.org/web/20261128083322id_/https://www.bls.gov/cpi/tables/seasonal-adjustment/revised-seasonally-adjusted-indexes-2025.xlsx. Capture date 2026-11-28. Earlier 2026 captures were listed and not opened.
- API the same day, status `REQUEST_SUCCEEDED`: CUUR0000SETE, CWUR0000SETE, CUUR0000SEHP03, CWUR0000SEHP03, CUSR0000SETE, CWSR0000SETE, CUUR0000SA0, CUSR0000SA0, and the fifteen October checks named below. https://api.bls.gov/publicAPI/v1/timeseries/data/. CWUR0000SS47016 then returned `REQUEST_NOT_PROCESSED`: the daily threshold was reached. That October cell was not checked against the API.
- Local raw: missing (`research/raw/` is empty)
- Related: [[bls-cpi-motor-vehicle-insurance]], [[bls-cpi-shutdown-2025-faq]], [[bls-cpi-percent-changes]], [[bls-cpi-u]], [[bureau-of-labor-statistics]]

## Core thesis

The workbook prints a 2025 seasonal factor for every row whose unadjusted October cell is blank. It does not print an imputed October or November index for the only two series that are blank in both months: CPI-U motor vehicle insurance and CPI-W moving, storage, and freight expense. CPI-W motor vehicle insurance is not in that pair. Its November index is published, and its 2025 annual is the mean of the eleven published months.

## Verified Facts & Numbers

KEEP. Cell A1 reads “CPI Revised seasonally adjusted indexes and factors, 2021-2025.” The header row is ITEM, TITLE, seriesid, DATA_TYPE, YEAR, and JAN through DEC. On an unadjusted row the seriesid cell is still the seasonally adjusted id. The 2024 unadjusted months on the CUSR0000SETE row are 794.142, 806.444, 827.852, 839.077, 836.941, 843.579, 851.007, 854.307, 863.292, 865.985, 866.133, and 868.417. Those twelve match the 2024 KEEP list on [[bls-cpi-motor-vehicle-insurance]].

KEEP. Of the 424 unadjusted 2025 rows, 406 have October blank and November present, 2 have October and November both blank, 0 have November blank and October present, and 16 have October present. All 408 rows with a blank October unadjusted cell have an October seasonal factor.

KEEP. The two double-blank series are CUSR0000SETE, “Motor vehicle insurance,” and CWSR0000SEHP03, “Moving, storage, freight expense.”

CUSR0000SETE, 2025, unadjusted, January through September: 887.651, 895.97, 890.353, 892.553, 895.262, 895.281, 896.018, 894.075, and 890.473. October is blank. November is blank. December is 892.879. The seasonally adjusted row is blank in October and November and is 897.307 in December. The seasonal factors are 99.902, 100.781, 100.79, 100.33, 100.109, 99.969, 99.978, 99.811, 99.496, 99.785, 99.503, and 99.507. October is 99.785 and November is 99.503.

CWSR0000SEHP03, 2025, unadjusted September is 226.834, October and November are blank, and December is 184.986. The seasonally adjusted row is blank in October and November and is 190.243 in December. The October, November, and December factors are 100.665, 98.939, and 97.237.

API CUUR0000SETE, status `REQUEST_SUCCEEDED`, has no 2025 M11 row. M10 is a dash, footnote X, “Data unavailable due to the 2025 lapse in appropriations.” M12 is 892.879. M13 is 893.544. The published months match the workbook, including February at 895.970 against the workbook value 895.97. API CUSR0000SETE M12 is 897.307 and has no 2025 M11 row. M10 is a dash. API CWUR0000SEHP03 has no 2025 M11 row. M10 is a dash. M09 is 226.834 and M12 is 184.986. M13 remains 221.841.

KEEP. CWUR0000SETE is not a two-missing-month series. The workbook unadjusted 2025 row is 899.757, 908.027, 901.935, 904.549, 907.265, 906.394, 906.729, 904.871, and 900.338, then a blank October, November 907.835, and December 903.842. The seasonally adjusted row is blank in October, 910.593 in November, and 908.563 in December. The October factor is 99.895. API CWUR0000SETE, status `REQUEST_SUCCEEDED`, prints those same months, with M10 a dash, M11 907.835, M12 903.842, and M13 904.686. API CWSR0000SETE prints M11 910.593 and M12 908.563, and M10 is a dash. The eleven published unadjusted months sum to 9951.542. 9951.542 / 11 = 904.6856363636363, which rounds to the printed annual 904.686. That is the eleven-published-month rule already KEEP on [[bls-cpi-shutdown-2025-faq]] for a series missing only October.

KEEP. CUSR0000SA0, 2025. Unadjusted October is blank, November is 324.122, and December is 324.054. Seasonally adjusted October is blank, November is 325.063, and December is 326.031. The October seasonal factor is 100.038. API CUUR0000SA0 and CUSR0000SA0 print the same four index cells, and both October cells are dashes. The January 2026 news release did not print the adjusted December level 326.031. This workbook does.

KEEP, as the sixteen 2025 unadjusted rows with an October value. CPI-U: postage CUSR0000SEEC01 is 410.093 in October, November, and December; new vehicles CUSR0000SETA01 October 178.723; used cars and trucks CUSR0000SETA02 October 186.962; gasoline, all types, CUSR0000SETB01 October 277.021; new cars CUSR0000SS45011 October 173.564; new trucks CUSR0000SS45021 October 190.747; unleaded regular CUSR0000SS47014 October 268.835; unleaded midgrade CUSR0000SS47015 October 310.507; unleaded premium CUSR0000SS47016 October 310.325. CPI-W: postage CWSR0000SEEC01 is 408.635 in October, November, and December; new vehicles CWSR0000SETA01 October 178.726; used cars and trucks CWSR0000SETA02 October 187.955; gasoline, all types, CWSR0000SETB01 October 278.405; unleaded regular CWSR0000SS47014 October 269.977; unleaded midgrade CWSR0000SS47015 October 312.319; unleaded premium CWSR0000SS47016 October 312.095. Fifteen of those October cells were checked against the API and matched. The sixteenth, CWUR0000SS47016, was not returned.

### Adversarial check

Where both index cells are printed, the seasonal factor is the unadjusted-to-adjusted ratio, rounded to three decimals. It is not a second index.

- CUSR0000SETE, December 2025: 892.879 / 897.307 × 100 = 99.5065234083764, which rounds to the printed factor 99.507.
- CUSR0000SETE, September 2025: 890.473 / 894.987 × 100 = 99.49563513213042, which rounds to 99.496.
- CUSR0000SA0, November 2025: 324.122 / 325.063 × 100 = 99.71051765350101, which rounds to 99.711.
- CWSR0000SETE, November 2025: 907.835 / 910.593 × 100 = 99.69712044788398, which rounds to 99.697.
- CWSR0000SETE, December 2025: 903.842 / 908.563 × 100 = 99.48038826146343, which rounds to 99.480. The cell value is 99.48.

The October factor 99.785 and the November factor 99.503 on CUSR0000SETE, and the October factor 100.665 and the November factor 98.939 on CWSR0000SEHP03, have no index pair. The ratio test cannot be run. Those factors are not turned into index levels here. The API blanks agree with the workbook blanks, so the blank cells are not a failure to read a printed imputation.

## Contested Claims

No new split between this workbook and the API on the two double-blank series. Both leave CPI-U insurance and CPI-W freight empty in October and November. CPI-W insurance November is present in both.

## Disproven Ideas / Dead Ends

DROP. The workbook does not print 893.544, 894.384, 221.841, or 218.311. It has no annual column and no semiannual column. It does not print an imputed October or November index for CUSR0000SETE or CWSR0000SEHP03. The named hypothesis, that this file holds the imputed inputs behind those annuals, is not this sheet.

DROP. Campbell’s approximately 3.0 percent is not in the file. OpenAlex for Lucas, DOI 10.1111/1468-0262.00109, returned `updated_date` 2026-12-12T07:42:16.572039, `is_oa` false, `oa_status` closed, `any_repository_has_fulltext` false, and `has_fulltext` false. That timestamp is later than 2026-12-11T08:11:17.765722. The March 2000 results section was not opened. Claim 45 stays DROP.

## Next Open Hypothesis

See [[next-hypotheses]]. The published procedure that produces CUUR0000SETE 893.544 from ten months, and CWUR0000SEHP03 221.841 from ten months, is still unstated. This workbook was the file named for that procedure. CPI-W insurance is not that case: 904.686 is the eleven-month mean. [[bls-cpi-november-2025]], read 2026-12-13, still prints November 2025 insurance as a dash. [[bls-cpi-imputation]] prints November 2025 commodities-and-services shares and does not print an insurance index. The June 2005 OECD pages 10–11 and Randolph’s page 365 are still unread.
