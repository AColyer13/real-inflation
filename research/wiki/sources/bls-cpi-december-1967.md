# CPI Detailed Report, December 1967

Read 2026-11-23 from the FRASER PDF. On 2026-12-03 Table 4, PDF page 9, printed page 7, was read from the page image. The all-items column was checked against the text layer. The other group columns were not re-keyed. `raw/` has no copy.

## Citation

- Remote primary: U.S. Bureau of Labor Statistics, *Consumer Price Index*, December 1967. Released January 25, 1968. FRASER PDF: https://fraser.stlouisfed.org/files/docs/publications/cpi/1960s/cpi_121967.pdf. The file has 23 PDF pages. The December movement is the first text page. Table 1-A is PDF page 7 and has no printed page number. Table 4 is PDF page 9, printed page 7. The brief explanation is printed page 20.

## Core thesis

The December 1967 report prints the 1967 annual average all-items index at 116.3 when 1957–59 is 100, and at 142.7 and 240.1 on the 1947–49 and 1939 bases. Table 4 prints the twelve 1967 all-items months on the 1957–59 base. They sum to 1395.4. It does not print a 1935–39 base, a factor onto 1967=100, or the factsheet factor 0.2870447. Dividing the 34.5 on [[bls-handbook-1555]] by this 116.3 and multiplying by 100 gives 29.664660, which rounds to the 29.7 on [[bls-handbook-1705]].

## Verified Facts & Numbers

KEEP. The release page: the index rose 0.3 percent in December, to 118.2 (1957–59=100). Since December 1966 the total index increased 3.1 percent.

KEEP. Table 1-A, 1967 average, unadjusted, indexes (1957–59=100): all items 116.3. The 1966 average in the next column is 113.1. All items on other bases, 1967 average: 142.7 on 1947–49=100 and 240.1 on 1939=100. Purchasing power of the consumer dollar, 1967 average: $0.860 on 1957–59=$1.00, .701 on 1947–49=$1.00, and .416 on 1939=$1.00. The 1966 average on those other bases is 138.8 and 233.6, with purchasing power $0.884, .720, and .428.

KEEP. Printed page 20: index numbers are computed on the base 1957–59=100 and are also available on the 1947–49 and 1939 bases. The page does not name a 1935–39 base.

The Table 1-A cells above were read from page images. 100 / 116.3 = 0.859845, which rounds to $0.860. 100 / 142.7 = 0.700771, which rounds to .701. 100 / 240.1 = 0.416493, which rounds to .416. 100 / 113.1 = 0.884173, which rounds to $0.884.

KEEP. Table 4, PDF page 9, printed page 7, header 1957–59=100. United States city average, urban wage earners and clerical workers. The all-items column, 1967, from December back to January, is 118.2, 117.8, 117.5, 117.1, 116.9, 116.5, 116.0, 115.6, 115.3, 115.0, 114.8, and 114.7. December 1966 is 114.7. The annual averages are 116.3 for 1967, 113.1 for 1966, 109.9 for 1965, 108.1 for 1964, 106.7 for 1963, 105.4 for 1962, and 98.0 for 1957. The twelve 1967 months were read from the page image and match the text layer. December 118.2 and the 1967 average 116.3 were already KEEP from the release page and Table 1-A. The 1966 average 113.1 was already KEEP from Table 1-A.

The twelve 1967 months sum to 1395.4. Their mean is 116.283333. That mean rounds to the printed annual 116.3. 116.3 is not the unrounded mean.

Adversarial check on those twelve months. BLS API v2, `REQUEST_SUCCEEDED`, CUUR0000AA0 and CWUR0000AA0 for 1967 are the same twelve cells, January through December: 98.6, 98.7, 98.9, 99.1, 99.4, 99.7, 100.2, 100.5, 100.7, 101.0, 101.3, and 101.6. Dividing each Table 4 month by 1.163, which is 116.3/100, and rounding half up to one decimal recovers every API cell. January 114.7 / 1.163 = 98.624248, which rounds to 98.6. December 118.2 / 1.163 = 101.633706, which rounds to 101.6. Dividing by the unrounded mean 1.16283333 does not. April 115.3 / 1.16283333 = 99.154364, which rounds to 99.2, not 99.1. June 116.0 / 1.16283333 = 99.756342, which rounds to 99.8, not 99.7. The CPI-U factor .3338279 divided by 1.163 is 0.287040327. Divided by 1.16283333 it is 0.287081468. The factsheet factor on [[bls-cpi-math-calculations]] is 0.2870447. Neither quotient is that factor. The CPI-W factor .3357176 divided by 1.163 is 0.288665176, which is not 0.2870447 either.

## Contested Claims

CONTESTED only as a link, not inside this table’s reciprocals. [[bls-handbook-1555]] prints 1913 all items at 34.5 on the same 1957–59 base. 34.5 × 100 / 116.3 = 29.664660, which rounds to 29.7. The path through Bulletin 699’s 70.7 and the mean of the five 1935–39 annuals, 48.72, is 70.7 × 48.72 / 116.3 = 29.617403, which rounds to 29.6. The report prints neither product.

CONTESTED with the factsheet factor 0.2870447. Table 4’s printed annual 116.3 recovers the twelve 1967-base API cells when each month is divided by 1.163. The monthly mean 116.283333 does not: April rounds to 99.2 and June to 99.8. Chained with the CPI-U factor .3338279, the two divisors give 0.287040327 and 0.287081468. The factsheet prints 0.2870447. The unrounded 1967 average that would produce that factor from .3338279 is 116.298228. Table 4 does not print 116.298228.

The 1939=100 cell, 240.1, is not a 1935–39 index. 70.7 × 0.416493 = 29.446, which is not 29.7.

## Disproven Ideas / Dead Ends

DROP. The report does not print a conversion factor from 1935–39=100 to 1967=100, and it does not print 9.60, 9.900, 70.7, or 29.7. Treating 100 / 116.3, or 100 / 240.1, as that missing factor is a broken citation. Treating .3338279 / 1.163, or .3338279 / 1.16283333, as the factsheet’s 0.2870447 is a calculation. Table 4 does not print 0.2870447. The 1971 conversion pamphlet was not opened. Claim 45 stays DROP. OpenAlex for DOI 10.1111/1468-0262.00109, updated 2026-12-03T09:09:56.398399, still returns `is_oa` false, `oa_status` closed, `any_repository_has_fulltext` false, and `has_fulltext` false. That timestamp was already logged earlier on 2026-12-03. The March 2000 body was not opened.

## Next Open Hypothesis

See [[next-hypotheses]]. Question 6(a) still needs the Econometrica results section. Table 4 now supplies the twelve 1967 all-items months. Their mean does not produce 0.2870447. The factor sheet for the shift to 1967=100 is still the unread 1971 pamphlet. The January 23, 1953 supplement and the reverse factor sheet named on Bulletin 1256 printed page 126 are still unread. The 0.300 gap on the 1982–84 base is unchanged.
