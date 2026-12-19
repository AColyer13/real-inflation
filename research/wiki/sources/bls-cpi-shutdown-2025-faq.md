# 2025 federal government shutdown impact on the CPI

Read 2026-12-07 from the official questions page, last modified September 16, 2026. The May 2026 housing article’s footnotes 2 and 4 point at questions 2 and 8 on the parent impact URL. That parent page, last modified September 15, 2026, now links this FAQ and does not print the numbered answers. `raw/` has no copy. The June 2005 OECD conference paper was not opened. A Wayback CDX query for `oecd.org/*boskin*` returned an empty capture list.

## Citation

- Remote primary: U.S. Bureau of Labor Statistics, “2025 federal government shutdown impact on the Consumer Price Index,” questions 1–16. https://www.bls.gov/cpi/additional-resources/2025-federal-government-shutdown-impact-cpi-faq.htm. Parent page, not the numbered answers: https://www.bls.gov/cpi/additional-resources/2025-federal-government-shutdown-impact-cpi.htm.
- Local raw: missing (`research/raw/` is empty)
- Related: [[bls-mlr-2026-housing-imputation]], [[bls-cpi-u]], [[bls-cpi-weights]], [[bls-cpi-percent-changes]], [[bls-cpi-methods]], [[cpi-u]], [[bureau-of-labor-statistics]]

## Core thesis

The lapse ran from October 1, 2025, through November 12, 2025. October 2025 survey prices were not collected. Commodities and services were carried forward from September. Rents were carried forward from April, and the FAQ says that left rent and owners’ equivalent rent unchanged for October. Published products show a dash, not that repeated level. The 2025 annual average for a series missing only October is the average of the 11 published months.

## Verified Facts & Numbers

KEEP. Opening and question 1. The lapse ran from October 1, 2025, through November 12, 2025. Some staff were recalled from October 9 through October 24 to produce the September CPI, released October 24, 2025. The September news release, USDL-25-1502, is embargoed until 8:30 a.m. ET Friday, October 24, 2025, and says September collection was completed before the lapse. The unadjusted CPI-U level in that release is 324.800. The CPI-W level is 318.139.

KEEP. Question 2. October 2025 survey data were not collected. Commodities and services were carried forward from September 2025. Rents were carried forward from April 2025. November rent indexes used collected November rents and the sixth root of the May-to-November change, question 5. No October 2025 CPI news release was issued. The revised-dates page, last modified February 12, 2026, lists the October 2025 CPI as previously scheduled Thursday, November 13, 2025, and canceled.

KEEP. Question 3, checked against the API the same day. A dash is the missing value. Footnote X reads “Data unavailable due to the 2025 lapse in appropriations.” CUUR0000SA0 2025 M10 is that dash. CUUR0000SEHA 2025 M10 is the same dash. September rent is 438.212 and November rent is 439.275.

KEEP. Question 6, with the revised-dates table. November indexes were released within 10 days of the planned date. That table prints the November 2025 CPI as previously scheduled Wednesday, December 10, 2025, and revised to Thursday, December 18, 2025, an 8-day move. December 2025 CPI is Tuesday, January 13, 2026, marked no change. Question 4: collection resumed Friday, November 14, with additional hours through November 30.

KEEP. Question 8. The October carry-forward resolves in April 2026. The April 2026 1-month rent change is the sixth root of a 12-month change, not of a 6-month change. The same sentence is the one [[bls-mlr-2026-housing-imputation]] cites.

KEEP. Question 10, checked on CUUR0000SA0. The 2025 annual for a series not published in October is the average of the 11 published months. The second-half semiannual average uses 5. For a bi-monthly even series the annual uses 5 and the second half uses 2. The eleven published 2025 all-items months sum to 3541.373 and average 321.943, the API period M13. The eleven published CUUR0000SEHA months sum to 4783.779 and average 434.889, that series’ M13.

KEEP. Question 12. Seasonal factors use X-13ARIMA-SEATS. For that process only, the missing October index was approximated by the geometric mean of September and November. Two series were also missing November: motor vehicle insurance in the CPI-U, and moving, storage, and freight expense in the CPI-W. Those two used the geometric mean of September and December, with equal percentage changes in the two missing months. The API omits 2025 M11 for CUUR0000SETE and for CWUR0000SEHP03. Both print 2025 M10 as a dash. CUUR0000SEHP03, the CPI-U freight series, does print November at 199.512.

KEEP. Question 14. Interview reports with one-third fewer expenditures in July and October 2025 are multiplied by 3. Reports with two-thirds fewer in August and September 2025 are multiplied by 3/2. Diary weights for the final C-CPI-U copy September into October and December into November.

KEEP. Question 16. For indexes without an October 2025 value, BLS will not publish a 12-month percent change for October 2026. USDL-26-1685, already read, prints no 12-month all-items rate for that month.

KEEP. One-screen database extract for CUUR0000SETE, dated December 8, 2026, 8:03:01 AM. The 2025 row matches the API months already on this page: January through September 887.651, 895.970, 890.353, 892.553, 895.262, 895.281, 896.018, 894.075, and 890.473; October is -(X); November is blank; December is 892.879. HALF1 is 892.845. HALF2 is 894.384. Footnote X is “Data unavailable due to the 2025 lapse in appropriations.” The annual-average checkbox was off, so this extract has no M13 column. The six published first-half months sum to 5357.07. 5357.07 / 6 = 892.845.

KEEP. One-screen database extract for CWUR0000SEHP03, dated December 8, 2026, 8:03:23 AM. The 2025 row is 221.276, 220.635, 221.358, 223.092, 229.741, 232.595, 231.788, 227.137, 226.834, -(X), a blank November, and 184.986. HALF1 is 224.783. HALF2 is 218.311. The six published first-half months sum to 1348.697. 1348.697 / 6 = 224.782833, which rounds to 224.783.

## Contested Claims

CONTESTED inside questions 2 and 3. Question 2 says the April carry-forward yielded unchanged rent and owners’ equivalent rent index values for October. Question 3 says published products show a dash. CUUR0000SEHA does not print 438.212 in 2025 M10. The filled October cell on [[bls-mlr-2026-housing-imputation]] is a research display of the September level.

CONTESTED on the September release date. Question 1 says publication moved from October 15 to October 24. USDL-25-1502 confirms October 24. The revised-dates table does not list a September 2025 CPI row. Its October 15, 2025 row is September Real Earnings, later moved to Friday, November 21, 2025.

CONTESTED on question 9. The FAQ says CPI weights would be updated with the January 2026 CPI on February 13, 2026, “as planned,” and that November 2025 changed no weights. The revised-dates table lists the January 2026 CPI as previously scheduled Wednesday, February 11, 2026, and revised to Friday, February 13, 2026.

CONTESTED on question 10. The 11-month rule recovers the all-items annual 321.943 and the rent annual 434.889. It does not describe motor vehicle insurance. CUUR0000SETE has no 2025 M11. The ten published 2025 months sum to 8930.515 and average 893.0515. Period M13 prints 893.544. The equal-percentage inserts between September 890.473 and December 892.879 are 891.274279 and 892.076279. Neither insert, added to those ten months, recovers 893.544. Those inserts are not published index levels. The same API call on 2026-12-07 recovers CUUR0000SEHP03 at 201.694 from its eleven published months, and it does not recover CWUR0000SEHP03 at 221.841 from its ten. The ten published CPI-W freight months sum to 2219.442 and average 221.9442. The handbook annual formula, twelve months divided by 12, is on [[bls-cex-shutdown-2025]]. The February 9, 2023 carry-forward sentence is on [[bls-cpi-percent-changes]].

CONTESTED on the 2025 second-half prints, read 2026-12-08. CUUR0000SETE HALF2 is 894.384. The four published second-half months sum to 3573.445 and average 893.36125. CWUR0000SEHP03 HALF2 is 218.311. Those four months sum to 870.745 and average 217.68625. The mean of the two printed halves is 893.6145 for insurance and 221.547 for CPI-W freight. Neither mean is the annual, 893.544 or 221.841. Question 10 says a series missing October uses 11 published months for the annual and 5 published months for the second half. It does not say that an unpublished November is one of those counts. One shared add-in, counted once in an 11-month annual and once in a 5-month second half, has a rounding band that meets both prints: for insurance, [898.4725, 898.4745); for CPI-W freight, [220.8075, 220.8125). The insurance band sits above both September 890.473 and December 892.879. The freight band sits between September 226.834 and December 184.986, and the geometric mean of those two months is 204.844122. No primary read on this pass prints either add-in. The bands are a calculation. They are not official index levels.

CONTESTED with [[bls-cex-shutdown-2025]]. Question 14 multiplies the one-third Interview shortfall by 3 and the two-thirds shortfall by 3/2. The CE page, last modified October 29, 2026, and the PUMD instructions print 3/2 and 3. Both pairings stay.

CONTESTED with the missing-data fact sheet on [[bls-cpi-u]]. That sheet says a geometric mean of the adjacent months is not an official CPI. Question 12 uses that mean inside the seasonal-factor calculation and does not publish it as the October index.

## Disproven Ideas / Dead Ends

DROP. Question 15 prints “C-CPU-U” once. The same answer also prints C-CPI-U. C-CPU-U is not a series id on this page.

DROP. The geometric-mean inserts for motor vehicle insurance are not official October or November index levels. Treating 891.274279 or 892.076279 as published values is not this page. The four-month means 893.36125 and 217.68625 are not the printed second-half averages 894.384 and 218.311. The rounding-band add-ins near 898.473 and 220.810 are not printed index levels.

DROP. Carrying September forward through October and November does not recover either annual. For insurance that 12-month mean is 892.62175, not 893.544. The equal-percentage freight inserts between September 226.834 and December 184.986 are 211.926397 and 197.998526. They are not published levels, and they are not 221.841.

DROP. Campbell’s approximately 3.0 percent is not on this page. The June 2005 OECD pages 10–11 were not opened. Randolph’s page 365 was not opened. OpenAlex for Lucas, DOI 10.1111/1468-0262.00109, still returns `updated_date` 2026-12-06T13:09:03.798945, `is_oa` false, and `any_repository_has_fulltext` false. That timestamp was already logged. Claim 45 stays DROP.

## Next Open Hypothesis

See [[next-hypotheses]]. The 2025 annual and second-half rule for a series missing both October and November is still unstated. HALF1 matches the six published months. HALF2 does not match the four published second-half months. [[bls-cpi-percent-changes]] and the 2018 footnote 42 on [[bls-cpi-methods]] do not state the two-month lapse formula. Seasonal-adjustment question 8, last modified February 13, 2026, restates question 12 and limits that geometric mean to seasonal factors. [[bls-cpi-motor-vehicle-insurance]], last modified May 20, 2026, was read and still does not print the annual formula. The June 2005 OECD pages 10–11 and Randolph’s page 365 are still unread. The owners’ equivalent rent column in the May 2026 article is still unmatched to a public series id.
