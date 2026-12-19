# 2026 CPI intervention-analysis workbook

Read 2026-12-17 from Internet Archive capture `20261128082839` of the official xlsx. The live host returned HTTP 403. The workbook has one sheet, 50 rows, and 89 shared strings. The CDX record for that capture reports digest `YTYCABKL4OESQO3VO6NH76VXQHXKQI2T`, the same digest as the captures of 2026-02-15, 2026-05-02, 2026-05-16, 2026-06-13, and 2026-08-19. `raw/` has no copy.

The March 2000 Lucas body was checked the same day and was not opened. OpenAlex `updated_date` is still 2026-12-16T07:09:27.436939.

## Citation

- Remote primary: U.S. Bureau of Labor Statistics, “CPI series subject to intervention analysis seasonal adjustment, 2026.” https://www.bls.gov/cpi/seasonal-adjustment/intervention-analysis-seasonal-adjustment-2026.xlsx. Archive opened: https://web.archive.org/web/20261128082839id_/https://www.bls.gov/cpi/seasonal-adjustment/intervention-analysis-seasonal-adjustment-2026.xlsx.
- HTML page that links the file, re-read the same day, last modified February 19, 2026: https://www.bls.gov/cpi/seasonal-adjustment/intervention-analysis-seasonal-adjustment-2026.htm.
- Seasonal-adjustment questions, re-read the same day, last modified February 13, 2026, question 8: https://www.bls.gov/cpi/seasonal-adjustment/questions-and-answers.htm.
- Adversarial API, status `REQUEST_SUCCEEDED`, empty message list, queried 2026-12-17: https://api.bls.gov/publicAPI/v2/timeseries/data/ for CUUR0000SETE and CUSR0000SETE, 2019–2021.
- Local raw: missing (`research/raw/` is empty)
- Related: [[bls-cpi-motor-vehicle-insurance]], [[bls-cpi-revised-sa-2025]], [[bls-cpi-shutdown-2025-faq]], [[bureau-of-labor-statistics]]

## Core thesis

The 2026 intervention workbook records three motor-vehicle-insurance level shifts, all in 2020, and an empty outlier cell. It does not contain an October 2025 or November 2025 row, and it does not print 893.544. The HTML page names 57 series adjusted in January 2026. Thirty-five of those names are in the workbook.

## Verified Facts & Numbers

KEEP. Sheet row 1 is the title “CPI series subject to intervention analysis seasonal adjustment, 2026.” Row 2 heads the columns Series, Level Shift Period(s), Event, and Outliers.

KEEP. Motor vehicle insurance is rows 29–31. The level-shift periods are `MAR2020 - MAY2020`, `MAY2020 - JUL2020`, and `AUG2020 - OCT2020`. The events are “Insurance refunds resulting from large reduction in driving due to impacts of COVID-19.”, “Recovery of price levels following rebates.”, and “Continued rate reductions to some customers due to impacts of COVID-19.” The outlier cell on row 29 is `None`. Rows 30 and 31 leave that cell blank. No other row is named motor vehicle insurance.

KEEP. The sheet has 48 series rows and 35 distinct series names. No cell prints 2025, October 2025, November 2025, or 893.544. The CDX digest is unchanged from the 2026-02-15 capture through the 2026-11-28 capture.

KEEP, as the limit already on question 8, re-read this day. Question 8 says the geometric mean of September and December, with equal percentage changes, was used for the seasonal-adjustment process only, for CPI-U motor vehicle insurance and CPI-W moving, storage, and freight expense. The HTML intervention page, last modified February 19, 2026, points that October 2025 method at the questions page. It does not print an imputed index.

### Adversarial check

The strongest new print is the March–May 2020 window labeled as insurance refunds. CUUR0000SETE, same-day API, does not fall in every month of that window. February 2020 is 576.450 and March is 579.462. (579.462 / 576.450 − 1) × 100 = 0.522508457. April is 534.842, and (534.842 / 579.462 − 1) × 100 = −7.700246090. May is 486.761, and (486.761 / 534.842 − 1) × 100 = −8.989757723. June is 511.639, up 5.110927129 percent from May. July is 558.276, up 9.115216002 percent from June. August is 560.623, up 0.420401379 percent from July. September is 540.491, down 3.591005007 percent. October is 531.217, down 1.715847257 percent. The seasonally adjusted series CUSR0000SETE moves the same way: March 575.743 is above February 573.008, April is 533.873, and May is 486.861. The file’s event sentences are what it prints. They are not a month-by-month description of the index.

## Contested Claims

CONTESTED inside the January 2026 list. The HTML page names 57 series adjusted with intervention analysis. The workbook contains 35 of those names. The 22 names absent from the sheet are cable, satellite, and live streaming television service; chicken; electricity; elementary and high school tuition and fees; frankfurters; ham; the five nondurables aggregates; olives, pickles, relishes; other lodging away from home; personal care; pet services; pet services including veterinary; poultry; rice, pasta, cornmeal; sugar and sweets; technical and business school tuition and fees; tools, hardware and supplies; and used cars and trucks.

CONTESTED on the suit title. The HTML page prints “Men’s suits, sports coats, and outerwear.” The workbook prints “Men's suits, sport coats, and outerwear.”

CONTESTED on the direction of the printed windows. March 2020 and August 2020 rise on CUUR0000SETE. The first window is labeled refunds and the third is labeled continued rate reductions. April, May, September, and October fall.

## Disproven Ideas / Dead Ends

DROP. This workbook is not the source of the 2025 motor-vehicle-insurance annual 893.544. It prints no 2025 period and no index level. Question 8 still limits the September–December geometric mean to seasonal factors. The ten published 2025 months remain an average of 893.0515 on [[bls-cu-data-transportation]], not 893.544.

DROP. Campbell’s approximately 3.0 percent is not in the workbook. OpenAlex for Lucas, DOI 10.1111/1468-0262.00109, updated 2026-12-16T07:09:27.436939, still returns `is_oa` false, `oa_status` closed, `oa_url` null, `any_repository_has_fulltext` false, and `has_fulltext` false. That timestamp was already logged on 2026-12-16. Claim 45 stays DROP.

## Next Open Hypothesis

See [[next-hypotheses]]. The published procedure that turns the ten CUUR0000SETE months into 893.544, and the ten CWUR0000SEHP03 months into 221.841, is still unstated. This workbook’s insurance rows stop in October 2020. [[bls-cpi-inadequacy]], read 2026-12-18, counts 45 CPI-U series inadequate in November 2025 and does not name insurance or print 893.544. The June 2005 OECD pages 10–11 and Randolph’s page 365 are still unread.
