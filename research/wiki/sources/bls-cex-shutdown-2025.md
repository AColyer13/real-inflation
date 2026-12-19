# 2025 lapse and the Consumer Expenditure Surveys

Read 2026-12-07. The CPI shutdown FAQ, question 14, points here for the weight adjustment. `raw/` has no copy. The June 2005 OECD conference paper was not opened. Randolph’s page 365 was not opened.

## Citation

- Remote primary: U.S. Bureau of Labor Statistics, “The impact of the 2025 federal lapse in appropriations on the Consumer Expenditure Surveys,” questions 1–11, last modified October 29, 2026. https://www.bls.gov/cex/2025-federal-government-shutdown-impact-ce.htm
- PUMD instructions, last modified October 27, 2026: https://www.bls.gov/cex/ce-pumd-2025-shutdown-impact.htm
- Background paper for the expert panels, corrections dated May 7 and May 13, 2026. The options section through the weight-adjustment paragraph, the missing-data impact section, and the conclusion were read. The domain-estimation tables were not re-keyed. https://www.bls.gov/cpi/additional-resources/handling-missing-2025-CE-data.htm
- Handbook annual-average section, last modified January 30, 2025: https://www.bls.gov/opub/hom/cpi/calculation.htm
- Local raw: missing (`research/raw/` is empty)
- Related: [[bls-cpi-shutdown-2025-faq]], [[bls-cpi-weights]], [[cpi-u]], [[bureau-of-labor-statistics]]

## Core thesis

Census collected no Consumer Expenditure data in October or November 2025 and resumed on December 5. For the Interview Survey, the CE page and the PUMD instructions multiply July and October by 3/2 and August and September by 3. The CPI shutdown FAQ and the 2027 weight page print those factors the other way around. Diary weights for the CE estimates are doubled in September and December. The final C-CPI-U copies September into October and December into November.

## Verified Facts & Numbers

KEEP. Question 1. The lapse left no CE collection in October and November 2025. Census resumed on December 5, 2025. The missing months affect the 2025 annual CE release, the final 2025 chained CPI-U, and the 2027 CPI-U and CPI-W weights.

KEEP. Question 2. The Interview Survey uses a 3-month recall, so later interviews still report some of the missed months. BLS estimates approximately 33 percent fewer expenditures in July and October, and 66 percent fewer in August and September.

KEEP. Question 4, matched by the PUMD page. Interview reports with one-third fewer expenditures, July and October 2025, are multiplied by 3/2. Reports with two-thirds fewer, August and September 2025, are multiplied by 3. The PUMD code is the same pairing: REF_MO 07 and 10 use 3/2, and REF_MO 08 and 09 use 3. Diary weights for September and December are multiplied by 2. Fourth-quarter 2025 consumer units represent one third of the usual count, because only December was collected.

KEEP. PUMD months in scope, Interview Survey. If the interview year is 2025, month 8 is 3.5, month 9 is 5.5, and month 12 is 5.5. If the interview year is 2026, month 1 is 3.5. Diary MO_SCOPE stays 3. BLS does not apply these weight adjustments to the public-use microdata file.

KEEP. Question 9. CPI weights use the same weight-adjustment method. The final C-CPI-U needs a weight in every month, so October is a copy of September and November is a copy of December. That copy is not the doubling used for the CE estimates.

KEEP. Background paper, the paragraph that was read. In 2024, 189 Diary UCCs were 19.8 percent of total expenditures, $15,565 of $78,535. Interview UCCs were 392 and 80.2 percent. 15,565 / 78,535 is 0.198065. September Diary response was 30 percent in 2025 and 43 percent in September 2024. The paper says a no-adjustment simulation made July–December final C-CPI-U inflation 0.58 percentage points higher than the published measure. Its conclusion still says the method had not been selected. The CE page of October 29, 2026 is the later statement of the factors.

KEEP. Handbook calculation chapter, last modified January 30, 2025. An annual average is the sum of 12 successive monthly index values divided by 12. A semiannual average uses 6. For a bimonthly index, the unpublished intermediate month is the geometric mean of the adjacent months.

KEEP. API v2, this pass, status returned with the series. CUUR0000SEHP03, missing only October, has an 11-month sum of 2218.633. That mean is 201.693909, which rounds to period M13, 201.694. CUUR0000SETE has no 2025 M11. Its ten published months sum to 8930.515 and average 893.0515. Period M13 is 893.544. CWUR0000SEHP03 also has no 2025 M11. Its ten published months sum to 2219.442 and average 221.9442. Period M13 is 221.841.

## Contested Claims

CONTESTED with [[bls-cpi-shutdown-2025-faq]] question 14 and with [[bls-cpi-weights]], the 2027 page last modified July 30, 2026. Those two CPI pages multiply the one-third shortfall, July and October, by 3, and the two-thirds shortfall, August and September, by 3/2. This page and the PUMD instructions print 3/2 and 3. A one-third shortfall leaves two thirds, and 3/2 restores a full month. A two-thirds shortfall leaves one third, and 3 restores it. The background paper’s weight paragraph uses that same pairing: multiply by 3 for two-thirds missing and by 3/2 for one-third missing. The CPI pages were not withdrawn.

CONTESTED on the 2025 annual of a series missing both October and November. Question 10 of the shutdown FAQ states the 11-month rule only for a series missing October. The handbook states a 12-month sum. Neither rule is the insurance annual 893.544 or the CPI-W freight annual 221.841. The 11-month rule does recover the CPI-U freight annual 201.694. On 2026-12-08 the one-screen extracts printed CUUR0000SETE HALF1 892.845 and HALF2 894.384, and CWUR0000SEHP03 HALF1 224.783 and HALF2 218.311. Those second-half figures are on [[bls-cpi-shutdown-2025-faq]]. The February 9, 2023 carry-forward sentence is on [[bls-cpi-percent-changes]]. The 2018 footnote 42 is on [[bls-cpi-methods]]. None of those texts prints the two-missing-month formula.

## Disproven Ideas / Dead Ends

DROP. Question 10 prints “C-CPU-U” once, beside C-CPI-U. C-CPU-U is not a series id. The same typo is already DROP on the CPI FAQ.

DROP. The handbook’s 12-month formula is not a reading of CUUR0000SETE 893.544. Two of the twelve months are unpublished. The ten-month mean 893.0515 is not that annual either.

DROP. Campbell’s approximately 3.0 percent is not on these pages. OpenAlex for Lucas, DOI 10.1111/1468-0262.00109, still returns `updated_date` 2026-12-06T13:09:03.798945, `is_oa` false, and `any_repository_has_fulltext` false. That timestamp was already logged. Claim 45 stays DROP.

## Next Open Hypothesis

See [[next-hypotheses]]. The published rule for a 2025 annual and second-half average when both October and November are missing is still unstated. The first-half prints match the six published months. The second-half prints do not. The June 2005 OECD pages 10–11 and Randolph’s page 365 are still unread.
