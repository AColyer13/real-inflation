# Motor vehicle insurance in the CPI

Read 2026-12-09 from the official factsheet and from the January 2026 CPI news release. The factsheet was last modified May 20, 2026. The news-release archive was last modified February 13, 2026. `raw/` has no copy. On 2026-12-12 the revised seasonally adjusted workbook was opened from the November 28 archive. See [[bls-cpi-revised-sa-2025]].

## Citation

- Remote primary: U.S. Bureau of Labor Statistics, “Measuring Price Change in the CPI: Motor vehicle insurance.” https://www.bls.gov/cpi/factsheets/motor-vehicle-insurance.htm. Last modified May 20, 2026.
- Adversarial print: U.S. Bureau of Labor Statistics, “Consumer Price Index — January 2026,” archived news release. https://www.bls.gov/news.release/archives/cpi_02132026.htm. Last Modified Date February 13, 2026.
- API read the same day: https://api.bls.gov/publicAPI/v1/timeseries/data/CUUR0000SETE and https://api.bls.gov/publicAPI/v1/timeseries/data/CWUR0000SEHP03. Status REQUEST_SUCCEEDED. The insurance call was asked for 2025 and returned 2024 through 2026.
- Local raw: missing (`research/raw/` is empty)
- Related: [[cpi-u]], [[bls-cpi-shutdown-2025-faq]], [[bls-cpi-percent-changes]], [[bls-cpi-methods]], [[bureau-of-labor-statistics]]

## Core thesis

The factsheet prices calculated premiums for a fixed set of private-passenger policies and prints the December 2025 relative importance of motor vehicle insurance at 2.754. It does not print the 2025 annual average 893.544, and it does not state how an annual is formed when both October and November are unpublished. When all twelve 2024 months are published, the annual is the twelve-month mean.

## Verified Facts & Numbers

KEEP. Table A is captioned “Table A. Relative importance, December 2025.” The page says relative importance is the percent of CPI weight as of December of the most recent year. The labeled rows are private transportation 14.832, new and used motor vehicles 7.204, motor fuel 2.981, motor vehicle parts and equipment 0.349, motor vehicle maintenance and repair 1.039, motor vehicle insurance 2.754, and motor vehicle fees 0.505. The index is published at the U.S. city average. The data link is CUUR0000SETE.

Adversarial check on 2.754. The six component rows sum to 14.832, the printed private-transportation row: 7.204 + 2.981 + 0.349 + 1.039 + 2.754 + 0.505 = 14.832. The February 13, 2026 news release prints 2.754 in the same flattened neighborhood as the API levels January 2025 887.651, December 2025 892.879, and January 2026 892.491. The next table on that page is headed “Relative importance Dec. 2025,” and a later motor-vehicle-insurance row on that page also prints 2.754. Nearby rows that match Table A are motor fuel 2.981, with indexes 276.532, 262.906, and 256.211, and motor vehicle maintenance and repair 1.039, with indexes 419.417, 439.752, and 440.175. The HTML converter drops blank cells, so the percent figures that follow those index levels are not assigned to columns here.

KEEP. The priced sample covers collision, comprehensive, bodily injury, property damage, medical payments, uninsured motorist, and personal-injury protection for private passenger automobiles, vans, SUVs, and trucks. Motorcycles and assigned-risk policies are in the weight and are excluded from pricing. Business vehicles and farm and ranch policies are excluded. The entire insurance sample is replaced at once. The sample was last replaced in 2004 and was partially replaced in 2018 for new geographic areas. Carriers are selected from a national insurance trade organization’s universe by eligible private-passenger premium written in each state. The CPI holds driver and vehicle characteristics constant and prices the calculated premium. Pricing is spread over three periods in the month. Once a year, usually in October or November, the model year of each sample vehicle is updated by one year, and those premium changes enter the index. Dividends that reduce the premium are price reductions. A separate dividend payment is not.

KEEP. The 2024 CUUR0000SETE months are 794.142, 806.444, 827.852, 839.077, 836.941, 843.579, 851.007, 854.307, 863.292, 865.985, 866.133, and 868.417. They sum to 10117.176. Their mean is 843.098, the printed 2024 annual, period M13. The 2024 CWUR0000SEHP03 months are 208.441, 213.808, 215.652, 220.260, 219.379, 224.056, 226.617, 224.937, 223.851, 225.575, 224.841, and 221.896. They sum to 2649.313. Their mean is 220.77608333333333, which rounds to the printed 2024 annual 220.776. The API’s latest published CUUR0000SETE month on this call is 2026 M10 at 854.597. The 2025 insurance annual remains 893.544, October is a dash with footnote X, and November is absent. Those 2025 cells were already on [[bls-cpi-shutdown-2025-faq]].

KEEP, as a limit on the seasonal procedure, not as an annual formula. The seasonal-adjustment questions and answers, https://www.bls.gov/cpi/seasonal-adjustment/questions-and-answers.htm, last modified February 13, 2026, question 8, restates shutdown question 12 and limits the geometric mean to seasonal factors. The 2026 intervention-analysis page, https://www.bls.gov/cpi/seasonal-adjustment/intervention-analysis-seasonal-adjustment-2026.htm, last modified February 19, 2026, lists motor vehicle insurance, examines January 2018 through December 2025, and points the October 2025 method at that questions-and-answers page. It does not print imputed October or November index levels. The January 2026 news release notes that the October 2025 data values are not available because of the 2025 lapse in appropriations.

### This pass — 2026-12-10 — KEEP

Table 1 of USDL-26-1764, `https://www.bls.gov/news.release/cpi.t01.htm`, last modified December 10, 2026. The relative-importance column is dated October 2026.

KEEP. Motor vehicle insurance relative importance is 2.531. The November 2025 index and the November 2025–November 2026 percent change are dashes. October 2026 is 854.597 and November 2026 is 858.676. The unadjusted October–November change is 0.5. The seasonally adjusted November change is 0.8, which is the increase named in the news-release body. API CUUR0000SETE, status `REQUEST_SUCCEEDED`, prints 2026 M11 at 858.676 and 2026 M10 at 854.597. The 2025 response has M10 as a dash and has no M11 row. (858.676 / 854.597 − 1) × 100 = 0.477301, which rounds to 0.5.

The October 2026 weight 2.531 and the factsheet’s December 2025 weight 2.754 are different dates. This table does not print 893.544.

### This pass — 2026-12-11 — KEEP

USDL-26-0042, archived PDF page 8, Table 1. `https://www.bls.gov/news.release/archives/cpi_01132026.pdf`. The HTML archive was not used for the header.

KEEP. The relative-importance column is dated Nov. 2025. Motor vehicle insurance is 2.816. The unadjusted indexes are Dec. 2024 868.417, Nov. 2025 a dash, and Dec. 2025 892.879. The Dec. 2024–Dec. 2025 change is 2.8. API CUUR0000SETE, status `REQUEST_SUCCEEDED`, prints 2024 M12 at 868.417 and 2025 M12 at 892.879. The 2025 response has M10 as a dash, footnote X, and has no M11 row. (892.879 / 868.417 − 1) × 100 = 2.8168495089340606, which rounds to 2.8. The earlier sentence that this header was unread is SUPERSEDED. 2.816 is the November 2025 relative importance. It is not a correction of the factsheet’s December 2025 weight 2.754.

## Contested Claims

The factsheet’s December 2025 weight 2.754, this November 2025 weight 2.816, and the October 2026 weight 2.531 are three dates. PDF page 1 and the Table A note say October and November 2025 values are not available. The Table 1 note names October only. Table 1 prints November 2025 all items at 324.122 and a dash for November 2025 insurance. The full split is on [[bls-cpi-u]].

## Disproven Ideas / Dead Ends

On 2026-12-17 the linked intervention workbook was read. See [[bls-cpi-intervention-2026]]. Its motor-vehicle-insurance rows are 2020 level shifts only. It does not print 893.544.

DROP. Equal-percentage geometric inserts between September 2025 at 890.473 and December 2025 at 892.879 do not recover the 2025 insurance annual or the second half. The cube-root inserts are 891.2742787650627 and 892.0762785487968. The twelve-month mean that uses those two inserts is 892.8221297761548, not 893.544. The six-month second-half mean that uses them is 892.79925955231, not HALF2 894.384. The two-point geometric mean of September and December is 891.6751884890596. Filling both missing months with that one value gives a twelve-month mean of 892.8221147481767, also not 893.544. Those inserts are calculations. They are not printed index levels. Question 8 of the seasonal-adjustment FAQ limits that geometric procedure to seasonal factors.

DROP. The factsheet does not print 893.544, 894.384, 221.841, or 218.311, and it does not state the two-missing-month annual formula. The usual October or November model-year update is not stated as the cause of the unpublished November 2025 index. [[bls-cpi-shutdown-2025-faq]] already says November collection was attempted and was inadequate for publication.

DROP. Campbell’s approximately 3.0 percent is not on this page. OpenAlex for Lucas, DOI 10.1111/1468-0262.00109, returned `updated_date` 2026-12-09T08:50:49.936800, `is_oa` false, `oa_status` closed, and `any_repository_has_fulltext` false. That timestamp is later than 2026-12-06T13:09:03.798945. The March 2000 results section was not opened. Claim 45 stays DROP.

## Next Open Hypothesis

See [[next-hypotheses]]. USDL-26-0042 dates 2.816 as November 2025 relative importance and still does not state the two-missing-month annual formula. [[bls-cpi-revised-sa-2025]], opened 2026-12-12, leaves CPI-U insurance blank in October and November and prints factors 99.785 and 99.503. It does not print imputed index levels. [[bls-cpi-november-2025]] reprints the August–September insurance change as −0.4. The revised adjusted levels round to −0.1. USDL-25-1502 prints the August 2025 weight at 2.804. CPI-W insurance, CWUR0000SETE, prints November 907.835, and the annual 904.686 is the eleven-month mean. The ten-month formula for 893.544 is still unstated.
