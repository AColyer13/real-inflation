# Counterfactual imputation for the October 2025 CPI housing component

Read 2026-12-06 from the official Monthly Labor Review HTML, https://www.bls.gov/opub/mlr/2026/article/counterfactual-imputation-approaches-for-the-housing-component-of-the-october-2025-cpi.htm. The page date is 05/12/2026. Appendix A says it was added in November 2026. `raw/` has no copy. The month labels in the charts and tables were dropped by the text conversion. The eight data rows under a September 2025–April 2026 title are read in that order. The June 2005 OECD conference paper named in [[bls-cpi-age-bias-2006]] was not opened.

## Citation

- Remote primary: Mark Bowman and Craig Brown, “Counterfactual imputation approaches for the housing component of the October 2025 CPI,” *Monthly Labor Review*, U.S. Bureau of Labor Statistics, May 2026. https://doi.org/10.21916/mlr.2026.12
- Local raw: missing (`research/raw/` is empty)
- Related: [[bls-mlr-2023-age-bias]], [[bls-osmr-st240090]], [[bls-cpi-age-bias-2006]], [[bls-cpi-methods]], [[bls-cpi-u]], [[ben-houck]], [[mark-bowman]], [[craig-brown]], [[cpi-measurement-bias]], [[bureau-of-labor-statistics]]

## Core thesis

The 2025 lapse in appropriations left October 2025 rent uncollected. BLS carried April 2025 rents forward, so the October 2025 rent and owners’ equivalent rent indexes were unchanged from September 2025. Age bias was not applied, because every October unit was imputed. Four research approaches, including a categorical average with and without age bias, were aggregated with the standard CPI Laspeyres formula. The article says the published and research rent and owners’ equivalent rent indexes returned to the same general level in April 2026.

## Verified Facts & Numbers

KEEP. Opening section. BLS could not collect CPI housing survey data for October 2025. The April/October panel’s April 2025 rents were copied into October. Relatives were chained onto the September indexes. The October 2025 rent and owners’ equivalent rent indexes were unchanged from September 2025. The article says the April 2026 1-month rent change would be the 1/6th root of a 12-month change, not a 6-month change. Footnotes 2 and 4 point to questions 2 and 8 of the shutdown FAQ. That FAQ was not opened.

KEEP. Technical background. For October 2025, every unit was imputed by carry-forward. No age-bias adjustments were applied to the April 2025 rents. The rent and owners’ equivalent rent indexes use the sixth root of the 6-month rent change. Footnote 6 cites [[bls-mlr-2023-age-bias]], DOI 10.21916/mlr.2023.18.

KEEP. Results, and Chart 1. The research indexes cover the 32 basic geographic areas. The note says the October 2025 value shown was carried forward from the published September 2025 value. The published rent column, in the titled September 2025–April 2026 order, is 438.212, 438.212, 439.275, 440.667, 441.718, 442.157, 442.864, and 445.029. The October research levels are backcast 439.275, interpolate 439.361, forecast 440.133, categorical average without age bias 440.353, and with age bias 440.536. The April levels are 445.101, 445.063, 445.021, 445.050, and 445.051. The prose says April rent converges between 445.021 and 445.101. Those six April cells match that sentence.

KEEP. The same published rent column matches BLS API v1 series CUUR0000SEHA, queried 2026-12-06, status REQUEST_SUCCEEDED: 2025 M09 438.212, M10 a dash, M11 439.275, M12 440.667, 2026 M01 441.718, M02 442.157, M03 442.864, and M04 445.029. The article’s filled October cell 438.212 is not an API October index. Chart 3’s published 12-month cells 3.40, 3.02, 2.96, and 2.92 match that series against its own year-ago levels 423.821, 425.381, 426.651, and 428.151. October uses the carried-forward September level. 438.212 / 425.381 − 1 is 3.016355 percent, which rounds to 3.02.

KEEP. Table 1, October row. Differences in 1-month percent changes, research minus published, are 0.24, 0.26, 0.44, 0.49, and 0.53. From the Chart 1 levels, 440.536 / 438.212 − 1 is 0.530337 percent. The other four October gaps are 0.242577, 0.262202, 0.438372, and 0.488576. Each rounds to the printed cell. The with-age-bias figure is a research counterfactual. It was not applied to the published October index.

KEEP. Chart 2, April owners’ equivalent rent. The six April cells are 439.100, 439.115, 439.108, 439.099, 439.096, and 439.082. The prose says they lie between 439.082 and 439.115. Chart 4’s April 12-month cells are 3.29 five times and 3.28 for the with-age-bias column. The prose says April owners’ equivalent rent 12-month changes lie between 3.28 and 3.29.

KEEP. Footnote 9, with age bias included. A unit is a decrease if its price fell more than 0.01 percent and an increase if it rose more than 0.01 percent. Only units that were not imputed enter the historical count. With age bias, 20 percent of units decrease, 1 percent are unchanged, and 79 percent increase. Those three shares sum to 100.

KEEP. Appendix A, added November 2026. Five approaches were simulated for each month from July 2022 through March 2026. Table A-1 prints two rows of root mean square errors. The item names were dropped. Under the header order, the interpolate column is 0.00080 and 0.00090. Each is the lowest number in its row. The prose says interpolation produced the lowest root mean squared errors. The summary says the ARIMA(1,1,1) approach had the strongest correlations with observed index changes. In Table A-2 the last column is 0.38, 0.34, 0.99, and 0.99, the highest positive value in each row.

KEEP. Conclusion. The published and research rent and owners’ equivalent rent indexes returned to the same general level in April 2026. The remaining gaps are attributed to routine sample rotation, age-bias adjustments, and updated unit-level weights.

## Contested Claims

CONTESTED against the API. Chart 1 fills October 2025 published rent at 438.212. CUUR0000SEHA prints a dash for 2025 M10. The article’s note says that cell was carried forward from September. The dash on [[bls-cpi-u]] stays.

CONTESTED inside Table 1. The April with-age-bias cell prints −0.52. Chart 1 prints March 445.213 and April 445.051 for that column, and published March 442.864 and April 445.029. The research 1-month change minus the published 1-month change is −0.525250, which rounds to −0.53. The other four April rent gaps round to the printed −0.23, −0.26, −0.44, and −0.48. This is the adversarial check on the 0.53 October gap.

CONTESTED inside footnote 9. Without age bias, the shares are 23 percent decrease, 34 percent unchanged, and 42 percent increase. Those three sum to 99.

CONTESTED against CUUR0000SEHC, the same API call. Chart 2’s published owners’ equivalent rent column is 431.246, 431.246, 432.722, 434.153, 435.222, 435.998, 437.059, and 439.100. The API prints 2025 M09 431.245, M10 a dash, M11 432.724, M12 434.166, and 2026 M01 through M04 at 435.241, 436.026, 437.086, and 439.137. September differs by 0.001. April differs by 0.037. The series that would print 431.246 was not identified.

CONTESTED inside Charts 3 and 4 against Tables 3 and 4. Chart 3’s October with-age-bias cell 3.56 minus published 3.02 is 0.54. Table 3 prints 0.55. February is 3.23 − 2.68 = 0.55 against a printed 0.54. March is 3.11 − 2.56 = 0.55 against a printed 0.54. April chart cells are both 2.79, and Table 3 prints 0.01. Chart 4’s October differences from 3.29 are 0.36, 0.28, 0.44, 0.49, and 0.61. Table 4 prints 0.35, 0.28, 0.43, 0.48, and 0.61. April’s with-age-bias chart cell is 3.28 against published 3.29. Table 4 prints 0.

CONTESTED against the API year-ago owners’ equivalent rent levels. Chart 4 prints October at 3.29 and November at 3.35. The article’s October level 431.246 over CUUR0000SEHC 2024 M10 at 417.477 is 3.298146 percent, which rounds to 3.30. The November level 432.722 over 2024 M11 at 418.669 is 3.356590 percent, which rounds to 3.36. September’s 431.246 over 415.601 is 3.764428 percent, which rounds to the printed 3.76.

CONTESTED inside Appendix A. The paragraph before Table A-2 says the moving average model performs best. The summary says the ARIMA(1,1,1) approach had the strongest correlations. The last column is the highest positive correlation in every row. The forecast 1-month column is not.

## Disproven Ideas / Dead Ends

DROP. Campbell’s approximately 3.0 percent is not in this article. The 0.53 and 0.59 October gaps are one-month research differences, not that sentence. The June 2005 OECD pages 10–11 were not opened. Randolph’s page 365 was not opened.

DROP. The Chart A-1 and Chart A-2 annualized series were not gated month by month. The conversion dropped the date labels. Assigning those rows to July 2022 onward would be an inference.

DROP. OpenAlex for Lucas, DOI 10.1111/1468-0262.00109, still returns `updated_date` 2026-12-06T13:09:03.798945, `is_oa` false, `oa_status` closed, and `has_fulltext` false. That timestamp was already logged. Claim 45 stays DROP. This article is not that paper.

## Next Open Hypothesis

See [[next-hypotheses]]. Questions 2 and 8 were read on 2026-12-07 on [[bls-cpi-shutdown-2025-faq]]. The owners’ equivalent rent column was not matched to a public series id. The June 2005 OECD pages 10–11 and Randolph’s page 365 are still unread.
