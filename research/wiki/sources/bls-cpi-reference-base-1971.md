# CPI reference-base change, 1971

Read 2026-11-23 from the FRASER PDF of the January 1971 CPI Detailed Report, 21 PDF pages, and from the BLS Public Data API v1. The issue is the release that put the index on a 1967=100 base. It prints paired all-items levels. It does not print a conversion factor. `raw/` has no copy.

## Citation

- Remote primary: U.S. Bureau of Labor Statistics, *The Consumer Price Index*, January 1971. FRASER PDF: https://fraser.stlouisfed.org/files/docs/publications/cpi/1970s/cpi_011971.pdf. Printed page 2 is the January movement. Printed page 5 is “New Base Period for Consumer Price Index.” Printed page 6 is Table 1. Printed page 7 is Table 2. Printed page 18 is the 1970 standard-error table. Printed page 19 is the brief explanation.
- API this pass: `https://api.bls.gov/publicAPI/v1/timeseries/data/`, POST, status `REQUEST_SUCCEEDED`. Series CWUR0000AA0 and CUUR0000AA0, 1970–71.
- Local raw: missing (`research/raw/` is empty)
- Related: [[bls-cpi-reference-base-1988]], [[bls-bulletin-699]], [[bls-cpi-u]], [[long-run-price-index]], [[bureau-of-labor-statistics]]

## Core thesis

Beginning with the January 1971 release, the CPI reference base is 1967=100. The U.S. city average all-items index for that month is 119.2 on the new base and 138.6 on the 1957–59 base. The report says the rebasing method is available on request. It does not print the factor that would carry a 1935–39=100 index onto 1967=100, and it does not print Bulletin 699’s 70.7.

## Verified Facts & Numbers

### This pass — 2026-11-23 — KEEP

- KEEP. Printed page 2. The Consumer Price Index rose 0.1 percent in January to 119.2 percent of its 1967 base. The January CPI was 5.2 percent higher than a year ago. On a seasonally adjusted basis, the January increase was 0.3 percent.
- KEEP. Printed page 5. Beginning with the release of data for January 1971, the reference base is 1967=100. The change does not affect percentage changes over time except for rounding differences. The new base was established by the U.S. Office of Management and Budget. All-items indexes for the U.S. city average and the 23 major cities will also be published on their former official reference base, 1957–59 in most cases. “A description of the methodology of rebasing the index will be available on request.” The same page’s worked example is January 1971 at 119.2 less December 1970 at 119.1, an index-point difference of 0.1, and (119.2 − 119.1) / 119.1 × 100 = 0.1.
- KEEP. Table 1, printed page 6. U.S. city average, urban wage earners and clerical workers. All items, 1967=100: January 1971 is 119.2, December 1970 is 119.1, October 1970 is 118.1, and January 1970 is 113.3. All items (1957–59=100): 138.6, 138.5, 137.4, and 131.8. Purchasing power of the consumer dollar, 1967=$1.00: .839, .840, .847, and .883. Purchasing power, 1957–59=$1.00: .722, .722, .728, and .759.
- KEEP. Table 2, printed page 7. U.S. city average, January 1971, is 119.2 on 1967=100 and 138.6 on 1957–59=100. The percent changes from December 1970, October 1970, and January 1970 are 0.1, 0.9, and 5.2.
- KEEP. Printed page 18. Average standard errors of percent changes, based on 1970 data. All items: monthly .04, quarterly .06, annual .09. The chances are about 95 out of 100 that the computed percent change differs from the complete-coverage change by less than twice the standard error. A published change of 0.1 percent may or may not be significant. A published change of 0.2 percent is almost always significant. This table replaces the 1969 table included through December 1970. The method note cites Marvin Wilkerson, Journal of the American Statistical Association, September 1967. That article was not opened.
- KEEP. Printed page 19. The index uses prices of about 400 items, from the urban portions of 39 SMSAs and 17 smaller cities. Foods, fuels, and a few other items are priced every month in all 56 locations. Most other commodities and services are priced every month in the 5 largest SMSAs and every 3 months elsewhere. City data are combined with weights based on the 1960 populations. Index numbers are computed on 1967=100 and are also available on 1957–59=100. Separate indexes are published for 23 SMSAs. Those indexes cannot be used to measure differences in price levels or living costs between areas.
- KEEP. API v1, `REQUEST_SUCCEEDED`. CWUR0000AA0 and CUUR0000AA0 are the same four cells: 1971 M01 is 119.2, 1970 M12 is 119.1, 1970 M10 is 118.1, and 1970 M01 is 113.3. Those are the four 1967=100 all-items cells in Table 1. The API call did not return a 1957–59=100 series.

Adversarial check on the strongest KEEP, the January 1971 pair 119.2 and 138.6. (119.2 − 119.1) / 119.1 × 100 = 0.083964, which rounds to the printed 0.1. (119.2 − 118.1) / 118.1 × 100 = 0.931414, which rounds to the printed 0.9. (119.2 − 113.3) / 113.3 × 100 = 5.207414, which rounds to the printed 5.2. 100 / 119.2 = 0.838926, which rounds to the printed .839. 100 / 138.6 = 0.721501, which rounds to the printed .722. The same one-decimal check holds for the other three months: 100 / 119.1 rounds to .840, 100 / 138.5 rounds to .722, 100 / 118.1 rounds to .847, 100 / 137.4 rounds to .728, 100 / 113.3 rounds to .883, and 100 / 131.8 rounds to .759. The API matches every 1967=100 cell.

The reverse direction is the miss. 100 / .722 = 138.504155, which rounds to 138.5, not the printed January 1971 old-base level 138.6. 100 / .840 = 119.047619, which rounds to 119.0, not the printed December 1970 level 119.1. 100 / .839 = 119.189511, which does round to 119.2. The index-to-purchasing-power direction matches all eight cells. The purchasing-power-to-index direction misses two of them by 0.1. Both printed pairs stay.

138.6 / 119.2 = 1.162752. 138.5 / 119.1 = 1.162888. 137.4 / 118.1 = 1.163421. 131.8 / 113.3 = 1.163283. The four quotients are not one printed factor. The report does not print a multiplier.

## Contested Claims

CONTESTED inside Table 1. The purchasing-power cells are the reciprocals of the index cells at three decimals, and two of those reciprocals do not return the printed index when the division is reversed. January 1971’s .722 returns 138.5 against a printed 138.6. December 1970’s .840 returns 119.0 against a printed 119.1. The page 5 warning is about rounding in percent changes. It does not mention this purchasing-power gap. Both columns stay as printed.

CONTESTED with [[bls-bulletin-699]]. That bulletin’s 1913 all-items cell is 70.7 on a 1935–39=100 base. This report’s old base is 1957–59=100, and its January 1971 cell on that base is 138.6. 70.7 is not on that base. 70.7 × 138.6 / 119.2 = 82.206, which is not 9.9, 9.900, or 9.60, and it is not a factor this report prints.

## Disproven Ideas / Dead Ends

DROP. The January 1971 report does not print a conversion factor from 1935–39=100 to 1967=100, and it does not print 9.60, 9.900, or 70.7. Treating 138.6 / 119.2 as that missing factor is a broken citation. The nine-page BLS pamphlet “Conversion of the consumer price index to 1967 standard reference base period” (1971) is the item the page says is available on request. HathiTrust lists it as full view, htids uiug.30112045299861 and uiug.30112011724751. Both retrievals returned HTTP 403. The pamphlet was not opened. Claim 45 stays DROP. OpenAlex for DOI 10.1111/1468-0262.00109, updated 2026-11-23T12:01:36.302904, still returns `is_oa` false, `any_repository_has_fulltext` false, and `has_fulltext` false. That timestamp is later than 2026-11-22T12:46:00.618207. The March 2000 body was not opened.

## Next Open Hypothesis

See [[next-hypotheses]]. Question 6(a) still needs the Econometrica results section. [[bls-handbook-1705]] Table 111, read later on 2026-11-23, prints 1913 at 29.7 on 1967=100 and the 1935–39 annuals at 41.1, 41.5, 43.0, 42.2, and 41.6. It still does not print one factor. The 1971 conversion pamphlet did not open.
