# A review of recent improvements to the CPI’s housing age-bias adjustment, August 2023

Read 2026-12-05 from the FRASER web-print PDF of the August 2023 *Monthly Labor Review*, https://fraser.stlouisfed.org/files/docs/publications/bls_mlr/bls_mlr_202308.pdf. The article is the HTML reprint on PDF pages 23–33. PDF page 34 is the issue footer. Page numbers below are those PDF pages, not a printed journal page. `raw/` has no copy. The live article URL and the December 2022 relative-importance table both returned HTTP 403. The DOI resolver https://doi.org/10.21916/mlr.2023.18 also returned HTTP 403. The citation line in the PDF prints that DOI.

## Citation

- Remote primary: Ben Houck, “A review of recent improvements to the CPI’s housing age-bias adjustment,” *Monthly Labor Review*, U.S. Bureau of Labor Statistics, August 2023, https://doi.org/10.21916/mlr.2023.18. Opened text: FRASER PDF pages 23–33.
- Live URL, not opened: https://www.bls.gov/opub/mlr/2023/article/a-review-of-recent-improvements-to-the-cpis-housing-age-bias-adjustment.htm.
- Archived article HTML, read 2026-12-06: https://web.archive.org/web/20250803144041/https://www.bls.gov/opub/mlr/2023/article/a-review-of-recent-improvements-to-the-cpis-housing-age-bias-adjustment.htm. Tables 4–7 are the archived pages houck-table-4.stm through houck-table-7.stm, captures 20231205020603, 20231209215219, 20231205024256, and 20231209223818.
- Local raw: missing (`research/raw/` is empty)
- Related: [[bls-mlr-2006-price-measurement]], [[bls-cpi-age-bias-2006]], [[bls-fesac-housing-2005]], [[bls-mlr-1988-shelter-depreciation]], [[bls-cpi-methods]], [[gallin-verbrugge-wp411]], [[william-c-randolph]], [[ben-houck]], [[cpi-measurement-bias]], [[bureau-of-labor-statistics]]

## Core thesis

The age-bias adjustment, introduced with the January 1988 CPI, is applied when BLS calculates a constant-quality price relative for a housing unit. Houck prints the initial U.S. yearly depreciation rates as 0.31 percent for rent units and 0.44 percent for owners’ equivalent rent units. For December 2014 to December 2020, 12-month changes in rent and owners’ equivalent rent indexes calculated without the adjustment were approximately 0.3 percentage point lower than the published indexes. The article does not print Campbell’s approximately 3.0 percent.

## Verified Facts & Numbers

KEEP. PDF page 24. An age-bias adjustment “is always applied in the process of calculating a constant-quality price relative for a housing unit.” From 2017 to 2022, less than 1 percent of housing units used in the rent index included a facilities adjustment or a structural adjustment.

KEEP. PDF page 23. In December 2022 the housing major group had a relative importance of 44.4 percent in the CPI-U. Rent and owners’ equivalent rent together were 31.6 percent of the all-items U.S. city average CPI-U and 71.1 percent of the housing major group. Footnote 1 cites https://www.bls.gov/cpi/tables/relative-importance/2022.htm. That page returned HTTP 403, so the unrounded weights were not re-read. Chart 1 prose: from January 2018 to December 2022 each of the rent and owners’ equivalent rent index levels increased between 21.3 and 22.5 percent. Monthly change was 0.2 to 0.4 percent through 2018 and 2019, then 0.1 to 0.2 percent from April 2020 to April 2021. Each index increased 0.8 percent in December 2022. The chart’s point values are not in the text layer.

KEEP. PDF page 23. BLS collects rents for about 8,000 housing units within 75 areas each month. PDF page 24. In 2021, 65 percent of Consumer Expenditure Survey respondents were homeowners. Footnote 3 prints a handbook PDF URL. That handbook file was not opened in this pass.

KEEP. PDF page 24. The adjustment was initially applied to the percent change in the rent and owners’ equivalent rent indexes each month. The average yearly depreciation rates at the U.S. level were 0.31 percent for units used in the rent index and 0.44 percent for units used in the owners’ equivalent rent index. The 1999 update used a shortened survey and a sample based on the 1990 census, matched by zip code rather than census tract. The earlier model used the 1980 census. Year built then increased from 45 to 89 percent. Footnote 9 cites Campbell, November 2006. In 2007 the model added length of occupancy and zip-code IRS income, dropped rent-controlled units and units built before 1900, and estimated unit-level coefficients instead of area averages.

KEEP. PDF pages 24–25. Factors are estimated annually for the January index and remain constant for one calendar year. Exclusions include first-time units, rent-controlled units, units built before 1900, imputed rent, and, beginning with calendar-year 2021 factors, units with extreme price declines. In January 2023, year built was known for 76 percent of units and imputed for 24 percent. Table 1 prints: known, none, 76; same-decade zip-code average, 5; same-decade pricing-area average, 6; midpoint of decade, less than 1; same street, 3; same block group, 5; same zip code, 3; same pricing area, 2.

KEEP. PDF page 26. The area-average weight is 20 percent of the weight in rent and 80 percent of the weight in owners’ equivalent rent, times previously collected rent. The area factor is the log of the combined-unit sum divided by the combined-unit weighted sum, then divided by 6. The same within-area average is applied to every unit. The appendix prints the formulas and does not evaluate them.

KEEP. PDF page 27. A special collection began in September 2020. Over 4 months, year built was obtained for 7,100 housing units. Known year built rose from 57 to 75 percent. Against later actual years, the 2020 comparison had a standard deviation of approximately 30 years and an average difference of 4.90 years. The 2021 comparison had a standard deviation of approximately 20 years and an average difference of 1.89 years. The January 2021 model had 30 continuous and discrete variables. Adjusted R-squared ranged from 66.4 percent in the Midwest to 73.0 percent in the West. The dependent variable is the natural logarithm of monthly rent.

KEEP. Table 3, PDF page 28. Adjusted R-squared, 2020 through 2023: Northeast 0.68, 0.67, 0.73, 0.70; Midwest 0.64, 0.66, 0.76, 0.74; South 0.71, 0.72, 0.78, 0.75; West 0.76, 0.73, 0.76, 0.75. Two variables were removed: other heating fuel, and an American Community Survey race variable. Seven were added for 2022: Mobilehome, Elevator, Extracharges, New_tenant, In_senior_cmmty, Density, and PCT_COLLEGE. All seven were statistically significant in all regions at the 99-percent level. The final model has 35 variables, excluding pricing-area dummies. Testing coefficients for the senior-community variable ranged from 0.87 to 1.11. The college-enrollment partial effect was positive in the Northeast and negative in the other regions. Population density had a positive effect on rent.

KEEP. PDF page 28. Calendar-year 2023 area factors range from 0.000042 in urban Honolulu, HI, to 0.000544 in the Charlotte, NC, pricing area. In percentage terms they subtract between 0.0 and 0.3 percent from the rent collected 6 months prior. Table 8’s text layer prints Urban Honolulu, HI, at 0.000042 and Charlotte-Concord-Gastonia, NC-SC, at 0.000544. It also prints the three areas used in the examples: Washington-Arlington-Alexandria, DC-VA-MD-WV, 0.000171; Chicago-Naperville-Elgin, IL-IN-WI, 0.000276; Moses Lake, WA, 0.000231. The text layer was not treated as a certified count of every pricing area.

KEEP. PDF page 30, Washington example. Both months are $2,000. The printed line is $2,000.00 × (e^(−6.00 × 0.000171) − 1) = −$2.05. The relative is $2,000 / ($2,000 − $2.05) = 1.00103. The aged rent is $1,997.95, called 0.1 percent less. Unrounded, 2000 × (e^(−6 × 0.000171) − 1) = −2.050948, which rounds to −$2.05. 2000 / (2000 − 2.05) = 1.001026, which prints as 1.00103.

KEEP. PDF page 30, Chicago inputs. Collected rent is $1,500 in July 2022 and January 2023. Pure rent in July 2022 is $1,500 − $44.05 = $1,455.95. Pure rent in January 2023 is $1,500 − $45.30 = $1,454.70. The dollar result of the aging formula is contested below. The printed relative that uses −$2.40 is $1,454.70 / ($1,455.95 − $2.40) = 1.000791. That quotient is 1.000791166.

KEEP. Tables 9 and 10, PDF page 31, Moses Lake. Unadjusted rents are 450 and 475, 350 and 325, and 1,100 and 1,150. The unadjusted sums are 1,900 and 1,950. The unadjusted segment relative is 2.63 percent. 1,950 / 1,900 − 1 = 0.026316. Adjusted July rents print $449.38, $349.52, and $1,098.48. The adjusted January rents are the unadjusted January rents. The adjusted relative is 2.77 percent. 1,950 / 1,897.37 − 1 = 0.027738. Unrounded July rents at factor 0.000231 are 449.376732, 349.515236, and 1,098.476456, summing to 1,897.368424. The printed line-item total is contested below.

KEEP. PDF pages 31–32. From December 2014 to December 2020, 12-month percent changes in the rent and owners’ equivalent rent indexes without the age-bias adjustment were approximately 0.3 percentage point lower than the published indexes. The summary repeats that figure and uses the plural “percentage points.” Charts 2 and 3 are titled December 2014–October 2020. The FRASER text layer prints axis ticks from 90.000 to 130.000 and the note December 2014 = 100. It does not print the chart points. The archived HTML, read 2026-12-06, does print those points.

KEEP. Archived article HTML, capture 20250803144041. Chart 2 and Chart 3 each have 73 months, December 2014 through December 2020, both starting at 100. Chart 2, rent: December 2019 is 119.891 with the adjustment and 118.338 without; December 2020 is 122.628 and 120.749. Chart 3, owners’ equivalent rent: December 2019 is 117.565 and 115.934; December 2020 is 120.11 and 118.134. Table 8 lists 75 CPI pricing areas. Urban Honolulu, HI, is 0.000042. Charlotte-Concord-Gastonia, NC-SC, is 0.000544.

KEEP. Archived Tables 4–7, January 2023. The Age coefficient, a log-rent slope on years since construction, is Northeast −0.0109 (standard error 0.0016), Midwest −0.0118 (0.0014), South −0.0165 (0.0012), and West −0.015 (0.002). IN_SENIOR_CMMTY is Northeast 1.0353 (0.0558), Midwest 0.8650 (0.0267), South 0.8683 (0.0289), and West 0.953 (0.051). Each of those four p-values is <.0001. Each table prints 35 regressors besides the intercept and the pricing-area dummies. Those dummies number 8, 15, 32, and 16. South elevator is 0.0214, t 1.86, p 0.064. West PCT_COLLEGE is 0.142, t 2.24, p 0.025. West Age2 and Age3 print 0.000, with t-values 5.05 and −4.15.

KEEP as a quotation printed by Houck. Footnote 8, PDF page 32: the CPI was downward biased because it did “not control for quality change that results from systematic physical depreciation of rental housing,” citing William C. Randolph, *Journal of Urban Economics* 23, no. 2 (March 1988), pp. 162–178. That journal body was not opened. This is not the *Journal of Business and Economic Statistics* sentence of 0.3 to 0.4 percent on page 365.

## Contested Claims

CONTESTED with [[bls-mlr-2006-price-measurement]]. This article’s initial U.S. rates are 0.31 percent a year on rent units and 0.44 percent a year on owners’ equivalent rent units. The May 2006 article, printed page 16, estimates the 1988 housing age adjustment at +0.31 percent a year on the affected indexes, and footnote 35 puts the past 3 years at 0.26. Using the already-KEEP December 2004 relative importance, rent 6.133 and owners’ equivalent rent 23.158, the weight-blended initial rates are (6.133 × 0.31 + 23.158 × 0.44) / 29.291 = 0.412780. That is not 0.31. The two sentences name different objects and different dates. Both stay KEEP. The 2006 +0.31 is not superseded. The initial 0.44 rate is outside the later 0.2 to 0.3 national band on [[bls-cpi-age-bias-2006]].

CONTESTED inside this article. The research-series sentence dates the comparison December 2014 to December 2020. Charts 2 and 3 title the span through October 2020. The archived data arrays include November 2020 and December 2020. Both dates stay.

CONTESTED, the 0.3 percentage-point sentence against those levels. December 2020 rent: 122.628 / 119.891 − 120.749 / 118.338 = 0.002455225, which is 0.245523 percentage point. December 2020 owners’ equivalent rent: 120.11 / 117.565 − 118.134 / 115.934 = 0.002671285, which is 0.267129 percentage point. Over the 61 overlapping 12-month windows, the rent gaps run from 0.245523 to 0.289995 and the owners’ equivalent rent gaps run from 0.266460 to 0.323968. The rent series does not reach 0.3. The owners’ equivalent rent series does, at 0.323968 in December 2017. The prose’s “approximately 0.3” stays as the article’s summary. It is not the December 2020 cells.

CONTESTED at one decimal. 31.6 / 44.4 = 0.711712, which rounds to 71.2 percent, not the printed 71.1 percent of housing. 44.4 × 0.711 = 31.568, which rounds to 31.6. The unrounded relative-importance weights were not opened.

CONTESTED, Chicago dollar line. 1,454.70 × (e^(−6 × 0.000276) − 1) = −2.406990, which rounds to −$2.41. The article prints −$2.40. The printed relative 1.000791 matches the displayed −$2.40, not the unrounded −2.406990, which gives 1.000796.

CONTESTED, Moses Lake total. The three printed July cents sum to 1,897.38. The table prints 1,897.37. The unrounded sum 1,897.368 rounds to 1,897.37. The relatives 2.63 and 2.77 still match.

CONTESTED, Table 1. The integer cells 76, 5, 6, 3, 5, 3, and 2 sum to 100. The table also prints a midpoint-of-decade cell as less than 1. If that cell is not zero, the column is over 100.

CONTESTED, unit label. The prose says adjusted R-squared increased between 0.06 and 0.1 percentage point from 2021 to 2022 in the Midwest, Northeast, and South. Table 3’s differences are Northeast 0.06, Midwest 0.10, and South 0.06. Those digits match. On the table’s 0-to-1 scale, 0.06 is 6 percentage points of R-squared, not 0.06 of a percentage point. The West difference is 0.03, which the prose calls more modest.

CONTESTED, senior-community effect. The January 2023 prose says the estimates “indicate that rents for units in senior-living communities are approximately double.” Tables 4–7 print 1.0353, 0.8650, 0.8683, and 0.953. e^0.8650 = 2.375006 and e^1.0353 = 2.815951. A doubling is ln 2 = 0.693147. The testing range 0.87 to 1.11 is not these four cells. Midwest 0.8650 is below 0.87, and Northeast 1.0353 is below 1.11.

CONTESTED, the 99-percent sentence against the January 2023 tables. The prose says the seven variables added for 2022 were statistically significant in all regions at the 99-percent level. In Tables 4–7, South elevator has p 0.064 and West PCT_COLLEGE has p 0.025. MOBILEHOME, the unit dummy, is significant in all four regions. MOBLHOME, the block-group share, has p 0.413 in the South. The 2022 sentence and the January 2023 cells both stay.

CONTESTED with [[bls-cpi-methods]]. This article says about 8,000 housing units within 75 areas. The design page says about 6,000 housing units. October 2026 targeted 6,051 housing units. The handbook says about 8,000 rental quotes. The words are units in one place and quotes in the other.

## Disproven Ideas / Dead Ends

DROP. This article does not print Campbell’s approximately 3.0 percent. The 0.3 percentage-point research-series gap is not that sentence, not Table 2’s housing 3.0 in the May 2006 article, and not an all-items cumulative effect. It does not replace the October 1988 area table of 0.11 to 0.36 or the FESAC factors 0.0025 and 0.0029.

DROP as data for the FRASER text layer only. That layer does not print the Chart 2 and Chart 3 points. The archived HTML does. Axis ticks are not those points.

DROP. The Age coefficients −0.0109, −0.0118, −0.0165, and −0.015 are not the calendar-year factors 0.000042 to 0.000544, and they are not the initial 0.31 and 0.44 percent rates. Treating the log-rent slope as the age-bias factor is not this article.

UNVERIFIED. Randolph’s *Journal of Urban Economics* body, March 1988, pp. 162–178, was not opened. His *Journal of Business and Economic Statistics* page 365 was not opened. Footnote 11 cites Joshua Gallin and Randal Verbrugge, Working Paper 411, October 2007. That paper was opened on 2026-12-05 as [[gallin-verbrugge-wp411]]. It prints −0.00201 and −0.00278. It does not print this article’s 0.31 and 0.44, and it does not print Campbell’s approximately 3.0 percent. The June 2005 OECD conference pages 10–11 are still unread. OpenAlex for Lucas, DOI 10.1111/1468-0262.00109, updated 2026-12-04T08:57:22.847569, still returns `is_oa` false and `has_fulltext` false. That timestamp was already logged. Claim 45 stays DROP.

## Next Open Hypothesis

See [[next-hypotheses]]. Tables 4–7 were read on 2026-12-06 from the archived HTML. [[bls-osmr-st240090]] was read later the same day. It sets the current “old” dummy at age at least 40 years and does not replace this article’s −$2.05. The OECD conference pages 10–11 remain the unread source of Campbell’s approximately 3.0 percent. Randolph’s page 365 remains the unread source of the 0.3 to 0.4 sentence. The January 23, 1953 supplement and the reverse factor sheet named on Bulletin 1256 printed page 126 are still unread.
