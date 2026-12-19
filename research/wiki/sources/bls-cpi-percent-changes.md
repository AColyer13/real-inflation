# Calculating percent changes

Read 2026-12-08 from the official factsheet. The page was last modified February 9, 2023. `raw/` has no copy. The June 2005 OECD conference paper was not opened. Randolph’s page 365 was not opened.

## Citation

- Remote primary: U.S. Bureau of Labor Statistics, “Calculating percent changes.” https://www.bls.gov/cpi/factsheets/calculating-percent-changes.htm. Last modified February 9, 2023.
- Local raw: missing (`research/raw/` is empty)
- Related: [[bls-cpi-shutdown-2025-faq]], [[bls-cpi-methods]], [[bls-cpi-math-calculations]], [[cpi-u]], [[bureau-of-labor-statistics]]

## Core thesis

An annual average is the sum of 12 monthly index values divided by 12. For a series published every other month, the factsheet says the annual average still uses 12 months, and that unpublished off-cycle indexes are carried forward from the previous month. That carry-forward sentence does not recover the 2025 annuals of the two series that are also missing November.

## Verified Facts & Numbers

KEEP. The annual-average section. “Annual averages are the sum of the 12 monthly data points (i.e. index values), divided by 12.” “Annual averages represent an average index for a given year, not a particular month.”

KEEP. Table 3, the worked annual average for the CPI-U U.S. city average, all items. The twelve printed months are 261.582, 263.014, 264.877, 267.054, 269.195, 271.696, 273.003, 273.567, 274.310, 276.589, 277.948, and 278.802. The printed sum is 3251.637. The printed average is 270.970. 3251.637 / 12 = 270.96975, which rounds to 270.970. The table does not label the year. Table 1 identifies 278.802 as December 2021 and 277.948 as November 2021. A 2021 API call on this pass did not return those months, so the cells stay the factsheet’s print.

KEEP. Table 1, November 2021 to December 2021, CPI-U all items. The later index is 278.802 and the earlier index is 277.948. The difference is 0.854. 0.854 / 277.948 is printed as 0.003, and 0.003 × 100 is 0.3 percent.

KEEP. Table 2, December 2021 to December 2022. The indexes are 296.797 and 278.802. The difference is 17.995. 17.995 / 278.802 is printed as 0.065, and the percent change is 6.5. The note says a January-to-December calculation is an 11-month change, not a 12-month change.

KEEP. Table 4, the annual-average percent change. The later annual is 292.655 and the earlier annual is 270.970. The difference is 21.685. 21.685 / 270.970 is printed as 0.080, and the percent change is 8.0.

KEEP. The off-cycle sentence. “For an index series that is published every other month, such as those for many metropolitan areas, the annual average is based on 12 months of data. Many food and energy prices are collected for the off-cycle months, and the unpublished off-cycle indexes are carried forward from the previous month and used in the annual average.”

Adversarial check on that carry-forward sentence. [[bls-cpi-shutdown-2025-faq]] records CUUR0000SETE September 2025 at 890.473 and December at 892.879, with October a dash and November absent. Carrying September into both missing months, added to the ten published months, is a 12-month mean of 892.62175, not the printed annual 893.544. The same carry-forward on CWUR0000SEHP03, September 226.834 held through October and November, does not produce the printed annual 221.841. The sentence is a bimonthly off-cycle rule. It is not the published 2025 procedure for those two series.

## Contested Claims

CONTESTED with the current handbook calculation page, read the same day and recorded on [[bls-cpi-methods]]. That page says a bimonthly intermediate index is the geometric mean of the adjacent months. This factsheet says unpublished off-cycle indexes are carried forward from the previous month and used in the annual average. Both sentences were read. Neither was withdrawn.

CONTESTED with [[bls-cpi-math-calculations]] PDF page 2, archive `20261128083451`, read 2026-12-14. That page says the unpublished off-cycle indexes are interpolated and used in the annual average. This page, re-read the same day, still says they are carried forward. Last modified date remains February 9, 2023. The PDF sentence is limited to an all-items index published every other month, and to food and energy off-cycle prices. Neither page states the 2025 two-missing-month formula.

CONTESTED with the 2025 prints on [[bls-cpi-shutdown-2025-faq]]. The 12-month rule on this page does not recover CUUR0000SETE 893.544 or CWUR0000SEHP03 221.841. Question 10 of the shutdown FAQ states an 11-published-month rule for a series missing October. It does not state the two-missing-month case.

## Disproven Ideas / Dead Ends

DROP. The carry-forward rule on this page is not a reading of CUUR0000SETE 893.544 or of CWUR0000SEHP03 221.841. The ten-month means 893.0515 and 221.9442 are not those annuals either.

DROP. Campbell’s approximately 3.0 percent is not on this page. OpenAlex for Lucas, DOI 10.1111/1468-0262.00109, still returns `updated_date` 2026-12-06T13:09:03.798945, `is_oa` false, and `any_repository_has_fulltext` false. That timestamp was already logged. Claim 45 stays DROP.

## Next Open Hypothesis

See [[next-hypotheses]]. The published procedure that produces CUUR0000SETE 893.544 and second-half 894.384, and CWUR0000SEHP03 221.841 and second-half 218.311, is still unstated. [[bls-cpi-motor-vehicle-insurance]], last modified May 20, 2026, prints the December 2025 relative importance 2.754 and does not print that formula. Equal-percentage inserts between September and December 2025 give 892.8221297761548, not 893.544. The June 2005 OECD pages 10–11 and Randolph’s page 365 are still unread.
