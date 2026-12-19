# Rebasing an index

Read 2026-12-03. The live BLS page was fetched the same day. Its markdown conversion dropped the month and year labels in the two tables. Those labels were then read from the Internet Archive capture of the same URL, 28 May 2023, `https://web.archive.org/web/20230528110200/https://www.bls.gov/cpi/factsheets/rebasing.htm`. The capture’s last-modified line is February 9, 2023, the same date the live page prints. The index cells read on the live page match the capture. `raw/` has no copy. A direct download of the live HTML was refused as automated traffic.

## Citation

- Remote primary: Bureau of Labor Statistics, “Rebasing an index,” https://www.bls.gov/cpi/factsheets/rebasing.htm, last modified February 9, 2023. Table 1 is the 2000–2005 percent-change comparison. Table 2 is the January 2015=100 chain. The closing paragraph is the sentence on rounding.
- Archive copy used for the row labels: https://web.archive.org/web/20230528110200/https://www.bls.gov/cpi/factsheets/rebasing.htm
- Local raw: missing (`research/raw/` is empty)
- Related: [[bls-cpi-math-calculations]], [[bls-cpi-reference-base-1988]], [[bls-cpi-u]], [[long-run-price-index]], [[bureau-of-labor-statistics]]

## Core thesis

The page is the Bureau’s current worksheet for a base that is not published. It says the only alternate base still published for the CPI-U, besides 1982–84=100, is 1967=100. Its worked method chains monthly relatives. It tells the reader to use the official series because rebasing can introduce rounding differences. It does not print the factsheet factor 0.2870447 or the factsheet quotient 819.4.

## Verified Facts & Numbers

KEEP. The page, last modified February 9, 2023, says one alternate base is published for the CPI-U besides 1982–84=100, and that base is 1967=100. Table 1, labeled as December-to-December 12-month percent changes for 2000 through 2005, prints the same change on CUUR0000AA0 and on CUUR0000SA0 in each year: 3.4, 1.6, 2.4, 1.9, 3.3, and 3.4. The prose says the only difference between the series is the year set equal to 100, and that the rate of change is the same.

KEEP. Table 2 prints CUUR0000SA0 and rebases it to January 2015=100 by chaining relatives. December 2015 is 236.525. The row is 236.525 / 237.336 = 0.99658, and 101.553 × 0.99658 = 101.206. May 2016 is 240.229. The row is 240.229 / 239.261 = 1.00405, and 102.376 × 1.00405 = 102.791. April 2016, the preceding row, is 239.261. The BLS API v2 values for CUUR0000SA0, read the same day, are 237.336 in 2015 M11, 236.525 in 2015 M12, 239.261 in 2016 M04, and 240.229 in 2016 M05. 240.229 / 239.261 = 1.004045791, which rounds to the printed 1.00405. 236.525 / 237.336 = 0.996582904, which rounds to the printed 0.99658.

KEEP. The closing paragraph says that when new base years are introduced, BLS recalculates each index back to the beginning of that series, and that using the official series will minimize rounding differences occasionally caused by rebasing.

## Contested Claims

CONTESTED with [[bls-cpi-math-calculations]]. That factsheet prints May 2016 at 240.236 and prints a 1967-base companion of 719.641. This page prints May 2016 at 240.229. The API CUUR0000AA0 value for 2016 M05 is 719.619. This page does not print 719.641 or 240.236.

CONTESTED with the same factsheet’s 1957–59 example. This page does not print 0.2870447 or 819.4. Its method is a chain of relatives, not division by a constant factor.

## Disproven Ideas / Dead Ends

DROP. The page does not print a 1957–59 rebasing factor, a 1935–39 factor, or a city factor. It does not print 9.60 or 9.900. Treating the January 2015=100 chain as an official 1957–59 index is not what the table says.

The March 2000 body was not opened. OpenAlex for DOI 10.1111/1468-0262.00109, updated 2026-12-03T09:09:56.398399, still returns `is_oa` false, `oa_status` closed, `any_repository_has_fulltext` false, and `has_fulltext` false. That timestamp is later than 2026-12-01T09:48:08.866793. Claim 45 stays DROP.

## Next Open Hypothesis

See [[next-hypotheses]]. The page says a discontinued base should be handled from the official series, or by chaining. It does not print the six-decimal city factors. The January 23, 1953 supplement and the reverse factor sheet named on Bulletin 1256 printed page 126 are still unread. The 0.300 gap on the 1982–84 base is unchanged.
