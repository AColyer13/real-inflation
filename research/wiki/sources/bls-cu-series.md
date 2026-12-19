# CPI and CPI-W series catalog

Read 2026-12-15. `cu.txt` and `cu.period` were read in full. Every `cu.series` and `cw.series` row with item code SETE was read, 93 rows in each file. Every row with item code SEHP03 was read, 3 rows in each file. The other rows of those series files were not read. A direct download from this machine returned HTTP 403. The files were read from the public URLs below. `raw/` has no copy.

The March 2000 Lucas body was checked the same day and was not opened.

## Citation

- Remote primary: U.S. Bureau of Labor Statistics, “Consumer Price Index (CU), cu.txt.” https://download.bls.gov/pub/time.series/cu/cu.txt. Sections 1 through 7.
- Period file, read in full, 17 lines: https://download.bls.gov/pub/time.series/cu/cu.period.
- Series catalogs, item-code rows only: https://download.bls.gov/pub/time.series/cu/cu.series and https://download.bls.gov/pub/time.series/cw/cw.series.
- Adversarial API, status `REQUEST_SUCCEEDED`: https://api.bls.gov/publicAPI/v2/timeseries/data/ with `annualaverage` true, queried 2026-12-15 for CUUR0100SETE, CUURS49ASETE, CUUS0000SETE, CWUS0000SETE, CUUS0000SEHP03, and CWUS0000SEHP03.
- Local raw: missing (`research/raw/` is empty)
- Related: [[bls-cpi-shutdown-2025-faq]], [[bls-cpi-motor-vehicle-insurance]], [[bls-cpi-u]], [[bls-cpi-percent-changes]], [[bureau-of-labor-statistics]]

## Core thesis

The catalog still publishes motor vehicle insurance for the U.S. city average only. Every subnational insurance series ends in 2021. The 2025 U.S. annual cannot be an average of published local insurance indexes. The semiannual U.S. series reprints the same annual and half-year figures already on the monthly series. It does not state how a series missing both October and November is averaged.

## Verified Facts & Numbers

KEEP. `cu.period`, lines 14–17. M13 is abbreviation AN AV, name “Annual Average.” S01 is HALF1, “First Half.” S02 is HALF2, “Second Half.” S03 is AN AV, “Annual Average.” The file has no quarterly code.

KEEP. `cu.txt`, section 1. “Annual Averages: Annual averages are available for all unadjusted series in the CW and CU.” Section 3 says M13, Q05, and S03 indicate annual averages. Section 7 defines M13 as Annual Avg and S as semi-annual. The file does not name motor vehicle insurance, and it does not print 893.544.

KEEP. `cu.series` item code SETE, 93 rows. Three series are still open. CUSR0000SETE runs from 1985 M01 to 2026 M11. CUUR0000SETE runs from 1935 M13 to 2026 M11. CUUS0000SETE runs from 2018 S01 to 2026 S01. The other 90 end in 2021. The 45 monthly subnational series end at 2021 M13. The 45 semiannual subnational series end at 2021 S03. The areas include the four regions, nine divisions, size classes A and B/C, and the published metropolitan series from New York through Urban Alaska.

KEEP. `cw.series` item code SETE, 93 rows, the CPI-W counterparts. Three series are still open. CWSR0000SETE runs from 1985 M01 to 2026 M11. CWUR0000SETE runs from 1935 M13 to 2026 M11. CWUS0000SETE runs from 2018 S01 to 2026 S01. The other 90 end in 2021, monthly at M13 and semiannual at S03, on the same area list.

KEEP. Item code SEHP03, moving, storage, freight expense. `cu.series` has three rows, all area 0000: CUSR0000SEHP03 from 1998 M01 to 2026 M11, CUUR0000SEHP03 from 1997 M12 to 2026 M11, and CUUS0000SEHP03 from 2018 S01 to 2026 S01. `cw.series` has the same three national rows: CWSR0000SEHP03, CWUR0000SEHP03, and CWUS0000SEHP03, with those same spans. No subnational freight series is in either catalog.

KEEP, API countercheck of the catalog end dates. CUUR0100SETE, Northeast, returns no data for 2022, 2023, 2024, or 2025. Its 2021 M13 value is 611.103 and is marked `latest`. The twelve 2021 months sum to 7333.234. 7333.234 / 12 = 611.102833333333, which rounds to 611.103. CUURS49ASETE, Los Angeles-Long Beach-Anaheim, also returns no data for those four years. Its 2021 M13 value is 818.443 and is marked `latest`. Those twelve months sum to 9821.318. 9821.318 / 12 = 818.443166666667, which rounds to 818.443.

KEEP. CUUS0000SETE for 2025 prints S01 892.845, S02 894.384, and S03 893.544. Each footnote array is empty. Those three figures are the monthly HALF1, HALF2, and M13 already on [[bls-cpi-shutdown-2025-faq]] and [[bls-cpi-u]]. CWUS0000SEHP03 for 2025 prints S01 224.783, S02 218.311, and S03 221.841, the CPI-W freight figures already on that FAQ page.

KEEP. Two series that are missing October and not November follow the 11-and-5 rule in question 10 of [[bls-cpi-shutdown-2025-faq]]. CWUS0000SETE for 2025 prints S01 904.655, S02 904.723, and S03 904.686. The six published first-half months of CWUR0000SETE, already read, sum to 5427.927. 5427.927 / 6 = 904.6545, which rounds to 904.655. The five published second-half months, July, August, September, November, and December, sum to 4523.615. 4523.615 / 5 = 904.723. CUUS0000SEHP03 for 2025 prints S01 204.557, S02 198.259, and S03 201.694. The six published first-half months of CUUR0000SEHP03 sum to 1227.34. 1227.34 / 6 = 204.556666666667, which rounds to 204.557. The five published second-half months sum to 991.293. 991.293 / 5 = 198.2586, which rounds to 198.259.

### Adversarial check

The strongest catalog claim is that no published local insurance index exists after 2021, so 893.544 is not an average of local annuals. The API agrees for the Northeast and for Los Angeles: both stop at 2021 M13, and each last annual is the ordinary 12-month mean. The same check on the two series that still have a November value shows that question 10’s shorter average is what BLS prints. CPI-U insurance and CPI-W freight do not have that November value. Their S03 prints remain 893.544 and 221.841, which are not the means of the ten published months.

## Contested Claims

CONTESTED inside the documentation. `cu.txt` section 3 names Q05 with M13 and S03 as codes that indicate annual averages. `cu.period` has 17 lines and does not list Q05. M13 and S03 are both named “Annual Average,” and for CUUS0000SETE the 2025 S03 value equals the monthly M13 value 893.544.

CONTESTED on the half-year label. `cu.period` names S01 “First Half” and S02 “Second Half.” The API `periodName` on the semiannual series is “1st Half” and “2nd Half.” The values match.

CONTESTED with question 10, unchanged. That question computes an annual from 11 published values and a second half from 5 when October is unpublished. It recovers CWUR0000SETE and CUUR0000SEHP03. It does not describe CUUR0000SETE or CWUR0000SEHP03, which have no November row. The catalog does not add that case.

## Disproven Ideas / Dead Ends

DROP. The 2025 U.S. insurance annual is not the mean of published local insurance annuals. Ninety of the 93 CPI-U insurance series, and ninety of the 93 CPI-W insurance series, end in 2021. The freight item has no subnational series at all.

DROP. S03 is not a second formula. CUUS0000SETE S03 is 893.544, the same print as monthly M13. The catalog and `cu.txt` do not print a two-missing-month rule, and they do not print an imputed October or November level.

DROP. Campbell’s approximately 3.0 percent is not in these files. OpenAlex for Lucas, DOI 10.1111/1468-0262.00109, updated 2026-12-15T07:48:57.085620, still returns `is_oa` false, `oa_status` closed, `oa_url` null, `any_repository_has_fulltext` false, and `has_fulltext` false. That timestamp is later than 2026-12-14T07:07:11.269271. Claim 45 stays DROP.

## Next Open Hypothesis

See [[next-hypotheses]]. The published procedure that turns the ten CUUR0000SETE months into 893.544, and the ten CWUR0000SEHP03 months into 221.841, is still unstated. The 11-and-5 rule is confirmed only where November was published. The June 2005 OECD pages 10–11 and Randolph’s page 365 are still unread.
