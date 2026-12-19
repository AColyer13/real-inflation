# CPI news release, November 2025

Read 2026-12-13 from the Internet Archive capture `20261128120106` of USDL-25-1584. The file is 38 pages. Page 1, the chart notes on pages 2 and 3, and the Table 1 header, all-items row, and motor-vehicle-insurance row on page 9 were read from the text layer. The other table rows were not re-keyed. Chart 1, Chart 2, and Table A are images. Their bar heights and Table A cell digits were not kept. The live PDF URL returned HTTP 403. `raw/` has no copy.

The adversarial check is USDL-25-1502, the September 2025 release, capture `20251026231435`. That file is 37 pages. Page 1 and the Table 1 header, all-items row, and motor-vehicle-insurance row on page 8 were read. The other pages were not re-keyed.

## Citation

- Remote primary: U.S. Bureau of Labor Statistics, “Consumer Price Index – November 2025,” USDL-25-1584, embargoed until 8:30 a.m. (ET) Thursday, December 18, 2025. https://www.bls.gov/news.release/archives/cpi_12182025.pdf. Not opened on the live host.
- Archive opened: https://web.archive.org/web/20261128120106id_/https://www.bls.gov/news.release/archives/cpi_12182025.pdf. Capture date 2026-11-28.
- Countercheck: U.S. Bureau of Labor Statistics, “Consumer Price Index – September 2025,” USDL-25-1502, embargoed until 8:30 a.m. (ET) Friday, October 24, 2025. https://www.bls.gov/news.release/archives/cpi_10242025.pdf. Not opened on the live host. Archive opened: https://web.archive.org/web/20251026231435id_/https://www.bls.gov/news.release/archives/cpi_10242025.pdf.
- API the same day, status `REQUEST_SUCCEEDED`: CUUR0000SA0, CUUR0000SETE, and CUSR0000SETE. https://api.bls.gov/publicAPI/v2/timeseries/data/.
- Local raw: missing (`research/raw/` is empty)
- Related: [[bls-cpi-imputation]], [[bls-cpi-revised-sa-2025]], [[bls-cpi-motor-vehicle-insurance]], [[bls-cpi-shutdown-2025-faq]], [[bls-cpi-u]], [[bureau-of-labor-statistics]]

## Core thesis

The November 2025 news release publishes the all-items index for November and leaves motor vehicle insurance blank in November. It says October survey data were not collected and that collection resumed on November 14, 2025. It does not name insurance as a nonsurvey index, and it does not state the formula for the 2025 annual 893.544.

## Verified Facts & Numbers

KEEP. Page 1: “The Consumer Price Index for All Urban Consumers (CPI-U) increased 0.2 percent on a seasonally adjusted basis over the 2 months from September 2025 to November 2025.” “Over the last 12 months, the all items index increased 2.7 percent before seasonal adjustment.”

KEEP. The shutdown box on page 1: “BLS did not collect survey data for October 2025 due to a lapse in appropriations. BLS was unable to retroactively collect these data. For a few indexes, BLS uses nonsurvey data sources instead of survey data to make the index calculations. BLS was able to retroactively acquire most of the nonsurvey data for October. CPI data collection resumed on November 14, 2025.” The box links https://www.bls.gov/cpi/additional-resources/2025-federal-government-shutdown-impact-cpi.htm. It does not name motor vehicle insurance or freight.

KEEP. Page 2 prints two notes. Chart 1: “The Oct and Nov 2025 data values are not available due to the 2025 lapse in appropriations.” Chart 2: “The Oct 2025 data values are not available due to the 2025 lapse in appropriations.” Page 3, under Table A: “The Oct and Nov 2025 data values are not available due to the 2025 lapse in appropriations.” The Table A digits were not read from a text layer.

KEEP. Table 1, page 9, CPI-U, U.S. city average, November 2025, 1982–84=100 unless otherwise noted. The relative-importance column is October 2025. All items: relative importance a dash, November 2024 index 315.493, October 2025 a dash, November 2025 index 324.122, November 2024–November 2025 unadjusted percent 2.7, October–November a dash, seasonally adjusted August–September 0.3, September–October a dash, October–November a dash. The page 9 note names October only: “The Oct 2025 data values are not available due to the 2025 lapse in appropriations.”

API CUUR0000SA0, status `REQUEST_SUCCEEDED`: 2024 M11 is 315.493, 2025 M08 is 323.976, 2025 M09 is 324.800, and 2025 M11 is 324.122. (324.122 / 315.493 − 1) × 100 = 2.735084455122627, which rounds to the printed 2.7.

KEEP. The same Table 1 row for motor vehicle insurance: relative importance a dash, November 2024 index 866.133, October 2025 a dash, November 2025 a dash, both unadjusted percent cells a dash, seasonally adjusted August 2025–September 2025 −0.4, and September–October and October–November dashes. API CUUR0000SETE: 2024 M11 is 866.133, 2025 M08 is 894.075, 2025 M09 is 890.473, 2025 M10 is a dash with footnote X, “Data unavailable due to the 2025 lapse in appropriations,” and there is no 2025 M11 row. 2025 M12 is 892.879. API CUSR0000SETE 2025 M08 is 895.769 and M09 is 894.987. M10 is a dash, footnote X, and there is no 2025 M11 row.

### Adversarial check

USDL-25-1502, page 1: the CPI-U “increased 0.3 percent on a seasonally adjusted basis in September, after rising 0.4 percent in August.” “Over the last 12 months, the all items index increased 3.0 percent before seasonal adjustment.” “September CPI data collection was completed before the lapse in appropriations.” Motor vehicle insurance is named only as one of “the few major indexes that decreased in September.” That sentence has no percent.

Table 1, page 8, dates the relative-importance column August 2025. All items: 100.000, September 2024 index 315.301, August 2025 index 323.976, September 2025 index 324.800, 12-month unadjusted percent 3.0, August–September unadjusted percent 0.3, and seasonally adjusted June–July 0.2, July–August 0.4, August–September 0.3. API CUUR0000SA0 2024 M09 is 315.301 and 2024 M08 is 314.796. (324.800 / 315.301 − 1) × 100 = 3.0126767755256134, which rounds to 3.0. (324.800 / 323.976 − 1) × 100 = 0.2543398276415587, which rounds to 0.3.

Motor vehicle insurance on that row: relative importance 2.804, September 2024 index 863.292, August 2025 index 894.075, September 2025 index 890.473, 12-month unadjusted percent 3.1, August–September unadjusted percent −0.4, and seasonally adjusted June–July 0.1, July–August 0.0, August–September −0.4. API CUUR0000SETE 2024 M09 is 863.292 and 2024 M08 is 854.307. (890.473 / 863.292 − 1) × 100 = 3.148529118768617, which rounds to 3.1. (890.473 / 894.075 − 1) × 100 = −0.4028744792103689, which rounds to −0.4. The August 2025 weight 2.804 is a table print. It is not an API field. The December 2025 factsheet weight 2.754, the November 2025 weight 2.816 on USDL-26-0042, and the October 2026 weight 2.531 on USDL-26-1764 are different dates.

The −0.4 in the December 18 reprint is the same cell the October 24 release printed: seasonally adjusted August 2025–September 2025. The unadjusted August-to-September change on the October 24 table is also −0.4. The current API seasonally adjusted levels, 895.769 in August and 894.987 in September, give (894.987 / 895.769 − 1) × 100 = −0.08729929256315883, which rounds to −0.1. [[bls-cpi-revised-sa-2025]] prints those adjusted levels and does not print the −0.4 percent. No revision notice read in this pass names that cell.

## Contested Claims

CONTESTED. The October 24, 2025 and December 18, 2025 news releases both print the seasonally adjusted August–September motor-vehicle-insurance change as −0.4. The revised seasonally adjusted index levels now on the API round to −0.1. The percent and the later levels are both printed. They are not the same vintage.

## Disproven Ideas / Dead Ends

DROP. Neither USDL-25-1584 nor USDL-25-1502 prints 893.544, 894.384, 221.841, or 218.311. Neither states a two-missing-month annual formula. The November release is dated December 18, 2025, before the January 13, 2026 annual on USDL-26-0042.

DROP. The missing November 2025 insurance index is not a blank November row in the commodities-and-services imputation table. [[bls-cpi-imputation]] prints November 2025 shares. The news release does not say insurance is inside that survey.

DROP. Campbell’s approximately 3.0 percent is not in either release. OpenAlex for Lucas, DOI 10.1111/1468-0262.00109, returned `updated_date` 2026-12-13T07:27:06.082647, `is_oa` false, `oa_status` closed, and `any_repository_has_fulltext` false. That timestamp is later than 2026-12-12T07:42:16.572039. The March 2000 results section was not opened. Claim 45 stays DROP.

## Next Open Hypothesis

See [[next-hypotheses]]. The published procedure that produces CUUR0000SETE 893.544 from ten months, and CWUR0000SEHP03 221.841 from ten months, is still unstated. November 2025 insurance remains a dash after the release says collection resumed on November 14, 2025. The June 2005 OECD pages 10–11 and Randolph’s page 365 are still unread.
