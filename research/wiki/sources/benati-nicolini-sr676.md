# Benati and Nicolini, Staff Report 676

Read 2026-11-18 from the Minneapolis Fed PDF. `raw/` has no copy. This file is the online appendix to [[benati-nicolini-2025]]. It is not Lucas, Econometrica, March 2000.

## Citation

- Remote primary: Luca Benati and Juan-Pablo Nicolini, “Online Appendix for: The Welfare Costs of Inflation Reconsidered,” [[federal-reserve-bank-of-minneapolis]] Staff Report 676, October 2025, https://doi.org/10.21034/sr.676. The public file link is https://www.minneapolisfed.org/research/sr/sr676.pdf. The download that opened resolved to https://researchdatabase.minneapolisfed.org/downloads/5h73pw30w. The PDF is 14 pages: a cover, then printed pages 1–13. Header: Staff Report No. 676, DOI https://doi.org/10.21034/sr.676.
- Local raw: missing (`research/raw/` is empty)
- Related: [[benati-nicolini-2025]], [[inflation-welfare-costs]], [[lucas-inflation-and-welfare]], [[ireland-welfare-cost-2008]]

## Core thesis

The appendix writes the three closed-form welfare integrals, the data sources, and the cointegration tests. Appendix E, the section Staff Report 675 points to for the semi-log comparison, is a figure. It does not print a U.S. welfare cost at a 5 percent short rate.

## Verified Facts & Numbers

### This pass — 2026-11-18 — KEEP

Opened text: the 14-page PDF named above. Locators below are the printed page numbers at the foot of the pages, not the PDF index.

- KEEP. Printed page 3, after the proof of the bound already stated in Staff Report 675: ω^D(r) / (1 + ω^D(r)) ≤ ω^W(r) ≤ ω^D(r). The same page prints the three integrals it assigns to equations (3), (4), and (5) of the paper. Log-log: ω(r) = a¹ × (η / (1 − η)) × r^(1−η). Semi-log: ω(r) = (a² / γ) × (1 − (1 + γr) / e^(γr)). Selden-Latané: ω(r) = (1/φ) × ln((a³ + φr) / a³) − r / (a³ + φr). The superscripts on a are the print.
- KEEP. Printed page 5, section C.1. U.S. nominal GDP, standard M1, the three-month Treasury bill rate, and the 10-year yield are FRED series GDP, M1SL, TB3MS, and GS10. Standard M1 starts in 1959Q1. Before that it is linked to series M173Q4 in the Philadelphia Fed spreadsheet m1QvMd.xlsx, which starts in 1947Q1. Money-market deposit accounts start in 1982Q4 and come from the Federal Reserve’s mainframe. A currency series is from the Federal Reserve’s website.
- KEEP. Table A.1, printed page 7, Elliot, Rothenberg, and Stock unit-root p-values, 10,000 bootstrap replications, intercept and no time trend. United States, 1950Q1–2024Q2, log M1 velocity: 0.9322, 0.8615, 0.8587, and 0.8640 at lags 2, 4, 6, and 8. Log short rate: 0.0887, 0.0574, 0.1416, and 0.1520.
- KEEP. Table A.2, printed page 7, Johansen maximum-eigenvalue p-values, null of 0 versus 1 cointegrating vector, 10,000 bootstrap replications. United States, 1950Q1–2024Q2: Selden-Latané 0.019, semi-log 0.079, log-log 0.112.
- KEEP. Table A.3, printed page 8, Wright 90 percent intervals for the second element of the normalized cointegrating vector, a = b = 0, 10,000 bootstrap replications. United States, 1950Q1–2024Q2: Selden-Latané [−0.672, −0.435], semi-log [−0.180, −0.036], log-log [−0.513, 0.031]. Canada 1947Q3–2006Q4 and Japan are marked NCD in the semi-log column.
- KEEP, as the figure’s caption and scales, not as a point on a curve. Appendix E, printed page 9, is Figure 1. The caption says the curves are Selden-Latané and semi-log with a = b = 0, and that the lines are point estimates of the lower and upper bounds, the 5th and 16th percentiles of the lower bounds, and the 84th and 95th percentiles of the upper bounds. The axes are labeled “Percentage points of GDP” and “Short rate (%).” The United States Selden-Latané panel is marked up to 1.2. The United States semi-log panel is marked up to 0.5. No numeric welfare cost at a 5 percent short rate is printed on the figure.
- KEEP. Printed page 10. The appendix attributes to Alvarez and Lippi (2009) a return on cash of −0.02, and it says Kurlat (2019) finds a linear deposit-rate function whose slope is precisely estimated and whose constant is not statistically different from zero. Those two sentences are this appendix’s citations. The two cited papers were not opened. The benchmark case in this appendix is a = b = 0. The other cases set b = 0.15 and take the constant from the set {1, 2}. With a = 1 and b = 0.15, the printed lower bound is r^b ≥ −1.17 percent. The same page says euro-area and Swedish rates were always above −1 percent, and that Swiss rates went down to −1.85 percent.
- KEEP. Table G.3, printed page 13. The cells are the semi-log log-likelihood mode minus the log-log mode, p = 8. United States, 1950Q1–2024Q2: 35.00 when a = 0 and b = 0; 2.53 when a = −1 and b = 0.15; 18.34 when a = −2 and b = 0.15. A positive cell means the semi-log mode is higher. Table G.1, printed page 11, same U.S. sample, Johansen p-values under those three columns: 0.112, 0.009, and 0.183. The 0.112 cell matches Table A.2’s U.S. log-log cell. Table G.1’s title does not print the words “log-log.”

Adversarial check on the U.S. 35.00 cell. Table G.3’s header defines the cell as a difference of likelihood modes, not as a percent of consumption. It does not replace the 0.35 percent benchmark in [[benati-nicolini-2025]]. The same row stays positive in all three columns, so the U.S. semi-log mode is higher at each printed lower bound. The paragraph under Table G.2 says that, Canada aside, the log-log does not dominate the semi-log. Table G.3 prints negative differences, which mean the log-log mode is higher, for the United Kingdom (−0.16 and −1.25), Australia (−1.03 and −3.69), and for Sweden and the euro area at both nonzero bounds. The 35.00 cell survives. The “single exception of Canada” sentence does not.

## Contested Claims

CONTESTED inside this PDF. Printed page 10 says the further case is “b = 2,” and that this case “implies a lower bound of −2.35%.” The equation on that page, r^b − r^m = r^b + a − b r^b ≥ 0, gives −2.35 percent when a = 2 and b = 0.15, which is −2 / 0.85. Setting the slope b equal to 2 does not produce that bound. Table G.1’s third column is labeled a = −2 and b = 0.15, the sign convention in which the table’s a is the intercept of r^m. Appendix G’s prose, printed page 11, instead says the U.S. test “detect[s] cointegration at the 10% level, when the lower bound is -2.4%.” Table G.1 prints 0.183 in the a = −2, b = 0.15 column and 0.009 in the a = −1, b = 0.15 column. The 10 percent detection is the middle column. The −2.4 percent wording is also not the −2.35 percent on printed page 10.

CONTESTED, same pages. The Appendix G prose says that as the bound is reduced, all p-values go down except Canada’s second sample and Japan. Table G.1 also rises for Australia (0.002, 0.048, 0.072) and New Zealand (0.005, 0.079, 0.140), and the U.S. row falls from 0.112 to 0.009 and then rises to 0.183. The same prose says the semi-log dominates the log-log for the four countries that had negative rates, and that Canada is the single exception to semi-log dominance. Table G.3’s negative cells for Sweden, the euro area, the United Kingdom, and Australia are the other side of that sentence.

## Disproven Ideas / Dead Ends

DROP, as contents of this PDF. Printed page 11 names “Table RE − NAME” and then “Tables A.1a and A.1b in the Online Appendix.” This file’s tables are A.1, A.2, A.3, G.1, G.2, and G.3. There is no Table A.1a and no Table A.1b. The table under the unfilled label is Table G.1.

DROP, as a reading of Lucas. This appendix does not state a gain from cutting annual inflation from 10 percent to zero. Claim 45 stays DROP. The March 2000 Econometrica body was not in this file. This pass did not open that body. The Econometric Society and Wiley records located in the same search still showed the abstract.

Appendix E does not print the 0.35 percent of permanent consumption that Staff Report 675 states on its own printed pages 2, 29, and 37. That KEEP stays on [[benati-nicolini-2025]]. The figure is not a substitute table.

## Next Open Hypothesis

See [[next-hypotheses]]. Question 6(a) still needs the Econometrica results section. The 0.037 and 0.036 percent citations of Ireland (2009) in Staff Report 675 were not in this appendix.
