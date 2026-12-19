# Exploratory redefinition of the CPI housing “old” dummy, November 2024

Read 2026-12-06 from the official PDF, 16 pages, fetched in a browser from https://www.bls.gov/osmr/research-papers/2024/pdf/st240090.pdf. The catalog page https://www.bls.gov/osmr/research-papers/2024/st240090.htm was opened the same day and prints the abstract only. `raw/` has no copy. The June 2005 OECD conference paper named in [[bls-cpi-age-bias-2006]] was searched again and was not opened. Archive.org returned `numFound` 0 for the conference title.

## Citation

- Remote primary: Alice Yu, Ayme Tomson, Ben Houck, and Chun Wing Tse, “Exploratory Analysis that Redefined the Parameter of a Structure’s Year Built in Consumer Price Index Housing Age,” Office of Survey Methods Research, U.S. Bureau of Labor Statistics, November 2024, statistical survey paper st240090. https://www.bls.gov/osmr/research-papers/2024/pdf/st240090.pdf
- Local raw: missing (`research/raw/` is empty)
- Related: [[bls-mlr-2023-age-bias]], [[bls-cpi-age-bias-2006]], [[bls-mlr-2006-price-measurement]], [[gallin-verbrugge-wp411]], [[bls-cpi-methods]], [[ben-houck]], [[william-c-randolph]], [[cpi-measurement-bias]], [[bureau-of-labor-statistics]]

## Core thesis

The paper redefines the binary “old” term in the CPI housing age-bias regression. Equation (3), printed page 4, sets the current definition at age at least 40 years and the previous definition at a year built from 1900 through 1919. Figure 9, printed page 9, plots 2023 factors for 75 pricing areas under both definitions and says the lines overlap, with no significant impact. The paper’s own disclaimer, printed page 1, says it is not an official BLS series.

## Verified Facts & Numbers

KEEP. Printed page 1. Shelter is about one-third of the CPI market basket. The age-bias factors are calculated each December, run in January, and used for the following 12 months. The regression has 35 independent variables besides the location dummies, and rent is the dependent variable. The disclaimer says the paper does not represent an existing or a forthcoming official BLS statistical series.

KEEP. Printed page 3. Equation (1) groups those 35 variables as 17 structural, occupancy, and income variables, 9 neighborhood variables, 3 rent-service variables, and 6 depreciation variables. A special collection of 7,100 housing units raised known year-built from 57 percent to 75 percent over 4 months at the end of 2020. Those two counts match [[bls-mlr-2023-age-bias]]. This paper does not print that article’s 4.90 or 1.89 year errors. The same page says that in 2024 the new threshold for “old” is a 40-year dynamic window.

KEEP. Printed page 4, equation (2). The age-bias factor F is one-twelfth of the partial derivative of log rent with respect to age. Equation (3) is the negative of the six depreciation terms, divided by 12. The current `old` indicator is 1 when age is greater than or equal to 40 years. The previous indicator is 1 when year built is between 1900 and 1919.

KEEP. Printed page 4, section 3.1. In 1988, “old” referred to a unit built before 1900. Since 2007, “old” referred to units aged 100 and older. Those two sentences are not the 1900–1919 band in equation (3).

KEEP. Table 1, printed page 5. The 2022 region sample is 4 areas, mean 5195.75, standard deviation 1920.87, minimum 4113, maximum 8067. The 2014 region sample is mean 10876.75, standard deviation 2476.34, minimum 8139, maximum 14061. The 2022 division sample is 9 areas, mean 2309.22, standard deviation 1359.2, minimum 897, maximum 4828. The 2014 division sample is mean 4834.11, standard deviation 1967.96, minimum 2385, maximum 7195. Four times 5195.75 is 20783. Nine times 2309.22 is 20782.98. Four times 10876.75 is 43507. Nine times 4834.11 is 43506.99. The printed means are the same samples split two ways. The page also prints 75 primary sampling units for 2022 and 87 for 2014.

KEEP. Printed pages 6–8. Every year from 1919 through 2014 was tested as a threshold. The windows kept in the comparison are 50, 45, 40, 35, 30, 25, and 20 years. The paper’s example of a 50-year window on the 2022 data is the threshold year 1972. For 2022, the 45-year, 40-year, and 35-year windows have the lowest mean p-values. For 2014, the 35-year and 30-year windows do. No mean p-value is printed. The 2022 test ran 75 models for each year of interest. The 2014 test ran 87. Section 5.2.3 calls those charts Figures 8 and 9. The captions on that page are Figure 5 and Figure 6.

KEEP. Printed page 9. An average of about five rental units are selected in each segment. Age-bias factors for rent and owners’ equivalent rent are estimated for the January index and stay constant for one calendar year. Figure 9 uses 2023 data and 75 pricing areas. The axis labels run from 0 to 0.0006 in steps of 0.0001. The series names are AGEFACT_OLD_1919 and AGEFACT_OLD_40. The prose says the lines overlap and that the change had no significant impact. The page does not print a difference, a mean, or a test statistic. The 2023 published range on [[bls-mlr-2023-age-bias]], 0.000042 to 0.000544, sits inside that axis.

KEEP. Printed pages 9–10. The conclusion’s previous definition is units built between 1900 and 1919. The domain recommendation is units built in 1978 or earlier, plus a rolling window. The chosen replacement is a 40-year dynamic threshold. Removing `age2` straightens the U-shaped curves in Figure 7, shown as Figure 8 without that term. The paper says `age2` stays in the model.

## Contested Claims

CONTESTED inside the definition of “old.” Equation (3) and Figure 9 call age at least 40 years the current definition, and year built from 1900 through 1919 the previous one. Section 3.1 says 1988 used “before 1900” and that since 2007 the term meant age 100 or older. The official abstract says the binary is 1 if the unit was built in 1919 or earlier, or if it was built in 1920 or later. That sentence covers every year. Attachment 1 says the current rule is “more than 40 years ago,” which is age greater than 40, not age at least 40. The conclusion also recommends a 1978 cutoff. A 40-year window in 2024 is year built 1984 or earlier. The National Park Service fifty-year rule and the 1948 date are citations to Sprinkle, *The Public Historian* 29, no. 2 (2007), pp. 81–103. That article was not opened.

CONTESTED with the paper’s disclaimer. Printed page 1 says this is not an official series. Printed page 3 and Figure 9 describe the 40-year window as the 2024 definition already in use, and printed page 9 says the update “has been addressed.”

CONTESTED with the sixth-root relative already KEEP on [[bls-cpi-methods]]. Equation (4), printed page 8, is labeled the 1-month price relative and prints the 6-month rent ratio raised to −6. The denominator, the previous rent, is shaded. A ratio of 1.02 raised to −6 is 0.887971. The same ratio to the power 1/6 is 1.003306. The handbook sentence uses the sixth root of the 6-month change, not the power −6.

CONTESTED with the dollar formula already KEEP on [[bls-mlr-2023-age-bias]], PDF page 30. Equation (5), read from the page image, is prior rent plus the bracket [prior rent times e to the −6F, minus 1]. The closing parenthesis sits immediately after F. That expression equals prior rent plus prior rent times e to the −6F, minus 1. For the Washington inputs already gated, 2000 and F = 0.000171, it equals 3996.949052. The 2023 article’s worked line is 2000 times (e to the −6F, minus 1) = −$2.05, and the adjusted rent is 1997.95. Those are not the same expression. This is the adversarial check on the formula that applies the new “old” definition.

## Disproven Ideas / Dead Ends

DROP. No yearly p-value was read off Figures 1 through 6. The charts are not a printed number. “No significant impact” is the prose on printed page 9. It is not a printed test.

DROP. Campbell’s approximately 3.0 percent is not in this file. The plumbing, refrigerator, air-conditioning, window, and lead-paint dates are citations. Walker, the Whirlpool page, the Department of Energy page, the NREL page, and the CDC page were not opened. Treating those dates as read primaries is a broken chain.

DROP. Reference [8] prints Randolph, *Journal of Business & Economics*, July 1988, vol. 6, no. 3, pp. 359–371. The journal title on [[bls-cpi-age-bias-2006]] is *Journal of Business & Economic Statistics*. Page 365 was not opened, so 0.3 to 0.4 stays a citation. OpenAlex for Lucas, DOI 10.1111/1468-0262.00109, updated 2026-12-06T13:09:03.798945, returns `is_oa` false, `oa_status` closed, `any_repository_has_fulltext` false, and `has_fulltext` false. That timestamp is later than 2026-12-04T08:57:22.847569. Claim 45 stays DROP.

## Next Open Hypothesis

See [[next-hypotheses]]. The June 2005 OECD conference pages 10–11 are still the unread source of Campbell’s approximately 3.0 percent. Randolph’s pages 359–371, including page 365, are still the unread source of the 0.3 to 0.4 sentence. The mean p-values behind the 40-year choice are drawn and not printed. The January 23, 1953 supplement and the reverse factor sheet named on Bulletin 1256 printed page 126 are still unread.
