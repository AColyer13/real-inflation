# Improving the CPI’s age-bias adjustment, Working Paper 411, October 2007

Read 2026-12-05 from the Internet Archive capture `20250131233828` of the official PDF, https://web.archive.org/web/20250131233828/https://www.bls.gov/osmr/research-papers/2007/pdf/ec070100.pdf. The live BLS URL returned HTTP 403. The file is 40 PDF pages. Printed page numbers run from 2 on PDF page 3 through 39 on PDF page 40. Page numbers below are the printed pages unless a PDF page is named. The results page, the abstract, Table 1, Table 2, and the Chicago approximation paragraph were also read from the page images. `raw/` has no copy.

## Citation

- Remote primary: Joshua Gallin and Randal Verbrugge, “Improving the CPI’s Age-Bias Adjustment: Leverage, Disaggregation and Model Averaging,” Working Paper 411, U.S. Bureau of Labor Statistics, Office of Prices and Living Conditions, October 2007. This version completed October 17, 2007. First version December 6, 2004. Opened text: the archived official PDF.
- Live URL, not opened: https://www.bls.gov/osmr/research-papers/2007/pdf/ec070100.pdf.
- Local raw: missing (`research/raw/` is empty)
- Related: [[bls-mlr-2023-age-bias]], [[bls-mlr-2006-price-measurement]], [[bls-cpi-age-bias-2006]], [[bls-fesac-housing-2005]], [[bls-mlr-1988-shelter-depreciation]], [[joshua-gallin]], [[randal-verbrugge]], [[william-c-randolph]], [[cpi-measurement-bias]], [[bureau-of-labor-statistics]]

## Core thesis

The authors re-estimate the CPI housing age-bias factor on July–December 2004 rental microdata. Within the official regression, the two formula approximations are small. The official age specification fits the conditional log-rent profile poorly. Their trimmed average of seven models puts the average annual age-bias factor at −0.00278, against −0.00201 for their replication of the BLS method. Aggregate rent and owners’ equivalent rent inflation for 2004–2005 are downward-biased by 0.06 percent and 0.04 percent. The paper does not print Campbell’s approximately 3.0 percent.

## Verified Facts & Numbers

KEEP. Cover and title page. Working Paper 411, October 2007. Joshua Gallin, Board of Governors of the Federal Reserve System. Randal J. Verbrugge, Division of Price and Index Number Research, Bureau of Labor Statistics. This version completed October 17, 2007. First version December 6, 2004. The views are the authors’ and do not necessarily reflect BLS policy.

KEEP. Printed page 2, the abstract. In 2004 data, BLS age-bias factors were too small, on average, by nearly 40 percent. The implied downward bias of the aggregate indexes is modest. Annual downward bias in particular metropolitan areas was as large as 0.6 percent.

KEEP. Printed page 3. Housing costs account for about one-third of the CPI weight. The BLS adjustments for aging are based on Randolph (1988a). The reference list, printed pages 36–39, does not print a Randolph entry, so 1988a is not resolved here.

KEEP. Printed page 9 and Table 1, printed page 10. The microdata are confidential BLS rental housing records from the second half of 2004, merged with 2000 Census neighborhood data. Age percentiles are 4, 23, 35, 54, and 128. Structure shares are single-family detached 21 percent, duplex or townhouse 18 percent, multi-unit with elevator 9 percent, multi-unit without elevator 50 percent, and mobile home 2 percent. Those five shares sum to 100. Footnote 9 says 2003 data yield results which, if anything, are more striking.

KEEP. Printed page 11, footnote 10. The authors’ estimates of the BLS factors correlate about .95 with the actual BLS factors across 87 PSUs. They do not have the production programs.

KEEP. Printed page 12. In 2004 data the age-squared coefficient is on the order of 10^−3 or smaller. The infinitesimal-time error is a downward bias of less than .003 percent in almost every PSU, and about .001 percent overall.

KEEP. Printed page 13. For the PSU-average approximation, still inside the official model, the largest rent-relative adjustment for a published PSU was 0.99944 for Chicago. Inflation was understated in Phoenix by about .05 percent. The U.S. rent index was biased upward by less than .001 percent.

KEEP. Printed page 15. Units aged 101 years or more are about 5 percent of the sample and, as a group, have leverage on the order of twice a typical unit. Units aged 201 years or more are 0.2 percent of the sample and have about ten times the leverage. About 30 percent of the sample is under age 26. Restricting the sample to units aged 100 and less triples the estimated coefficient on age and raises the coefficient on age squared by an order of magnitude, despite a 5 percent change in sample size.

KEEP. Table 2, printed page 29, 500 iterations. The official four-region BLS specification wins 0 percent of iterations. Its average MSFE loss is 45 percent and its maximum is 56 percent. The restricted Chebyshev model wins 79 percent, with an average loss of 0.2 percent and a maximum of 7 percent. Adding only PSU dummies cuts the official specification’s average loss to 3.6 percent.

KEEP. Printed pages 31–32. The average annual age-bias factor from the BLS method was −0.00201. The authors’ average is −0.00278, which the body calls about 38 percent larger. Over 2004–2005, aggregate rent inflation was downward-biased by 0.06 percent and aggregate owners’ equivalent rent inflation by 0.04 percent. The PSU relative adjustments lie in [−0.2 percent, +0.6 percent]. Reported Phoenix rent inflation was 0.6 percent. Their factors put it at 1.2 percent, and they say that would have raised overall Phoenix inflation by about 0.2 percent.

KEEP. Printed page 32. Replacing the preferred factors with the four-region augmented age–age-squared model widens the rent-relative range to [−0.7 percent, +0.7 percent]. The absolute gap versus the averaged factors averages 0.001 and reaches 0.005. The correlation across PSUs is 0.89. The conclusion repeats that the 2004 BLS factors were too small by almost 40 percent, and that area shelter inflation was downward-biased by as much as 0.6 percent.

KEEP. Printed page 33. As a result of this study, BLS was investigating model averaging, a richer age specification, different treatment of old units, more disaggregation, and unit-by-unit factors. That sentence is the paper’s account of an investigation. It is not a later production table.

## Contested Claims

CONTESTED inside this paper. −0.00278 / −0.00201 − 1 = 0.383084577, which is 38.3 percent. Printed page 31 says about 38 percent. The abstract says nearly 40 percent. The conclusion says almost 40 percent. The three wordings stay. The printed factors stay.

CONTESTED inside the Chicago sentence. 1 − 0.99944 = 0.00056, which is 0.056 percentage point. The same sentence says inflation was overstated in Chicago by perhaps .06 percent. Both figures are printed. Phoenix’s about .05 percent in that paragraph is the approximation error, not the later 0.6 percent rent result.

CONTESTED with [[bls-mlr-2006-price-measurement]] and [[bls-fesac-housing-2005]]. This paper’s BLS-method average is −0.00201, which is 0.201 percent a year in magnitude. May 2006 footnote 35 puts the average adjustment over the past 3 years at 0.26 percent a year. The December 2005 FESAC paper puts the 2005 production U.S. factor at 0.0025 and a ten-year average at about 0.0029. Footnote 10 says the authors’ mimic correlates about .95 with the actual factors, so −0.00201 is not a pasted production cell. The three magnitudes stay.

CONTESTED with [[bls-mlr-2023-age-bias]]. The initial U.S. rates in that article are 0.31 percent for rent and 0.44 percent for owners’ equivalent rent. Those are the rates at introduction, not this 2004 average. December 2022 housing is 44.4 percent of the CPI-U, and rent plus owners’ equivalent rent is 31.6 percent. This paper’s “about one-third,” printed page 3, is an earlier housing-cost sentence. The dates differ. Both stay.

CONTESTED with the rent FAQ on [[bls-cpi-methods]]. Table 1 puts single-family detached units at 21 percent of the 2004 rental sample. The later FAQ says about 25 percent of the housing sample. The samples and dates differ.

## Disproven Ideas / Dead Ends

DROP. This paper does not print Campbell’s approximately 3.0 percent. The 0.6 percent figure is the largest printed area shelter downward bias. The aggregate gaps are 0.06 percent for rent and 0.04 percent for owners’ equivalent rent. None of those is 3.0 percent, and none replaces Table 2’s housing 3.0 in the May 2006 article.

DROP as a resolved citation. The body cites Randolph (1988a), Lane, Randolph, and Berenson (1988), BLS (2006), Diewert (2003), Crone, Nakamura, and Voith (2006), and a companion paper, Gallin and Verbrugge 2007. The printed reference list does not contain those entries. Campbell (2006) is in the list and is the November 2006 CPI Detailed Report already read as [[bls-cpi-age-bias-2006]]. The internal memo of 26 January 2006 was not opened.

UNVERIFIED, not false. Figure 2’s bar heights were not keyed. The prose ranges are the kept figures. The chart axis runs from 0.992 to 1.008.

## Next Open Hypothesis

See [[next-hypotheses]]. The June 2005 OECD conference pages 10–11 are still the unread source of Campbell’s approximately 3.0 percent. Randolph’s page 365 is still the unread source of the 0.3 to 0.4 sentence. Tables 4–7 of [[bls-mlr-2023-age-bias]] were read on 2026-12-06. [[bls-osmr-st240090]], read the same day, sets the current “old” dummy at age at least 40 years and does not print −0.00201. The companion paper named on printed page 4 was not opened.
