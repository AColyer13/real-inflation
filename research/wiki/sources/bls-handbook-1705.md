# Handbook of Labor Statistics 1971, Bulletin 1705

Read 2026-11-23 from the FRASER PDF of BLS Bulletin 1705, Handbook of Labor Statistics 1971. Table 111, printed page 253, was read from the page image. It puts the U.S. city average all-items index on a 1967=100 base back through 1913. It does not print one multiplier from the 1935–39 base. `raw/` has no copy.

## Citation

- Remote primary: U.S. Bureau of Labor Statistics, *Handbook of Labor Statistics 1971*, Bulletin 1705. FRASER PDF: https://fraser.stlouisfed.org/files/docs/publications/bls/bls_1705_1971.pdf. The title page names Bulletin 1705. Table 111 is printed page 253. Footnote 1 is at the foot of that page.
- API this pass: `https://api.bls.gov/publicAPI/v1/timeseries/data/`, POST, status `REQUEST_SUCCEEDED`. Series CWUR0000AA0 and CUUR0000AA0, years 1913, 1935–39, and 1967. No period M13 was returned.
- Local raw: missing (`research/raw/` is empty)
- Related: [[bls-bulletin-699]], [[bls-cpi-reference-base-1971]], [[bls-cpi-reference-base-1988]], [[bls-cpi-u]], [[long-run-price-index]], [[albert-rees]], [[bureau-of-labor-statistics]]

## Core thesis

Bulletin 1705 prints the 1913 all-items index at 29.7 when 1967 is 100. The same table prints the 1935–39 all-items annuals at 41.1, 41.5, 43.0, 42.2, and 41.6. Those five cells are the base-period levels on the 1967 base. The page does not label their average as a conversion factor, and it does not print 70.7, 9.60, or 9.900.

## Verified Facts & Numbers

### This pass — 2026-11-23 — KEEP

- KEEP. Title page. Handbook of Labor Statistics 1971, U.S. Department of Labor, Bureau of Labor Statistics, Bulletin 1705.
- KEEP. Table 111, printed page 253, header. Consumer Price Index, U.S. city average for all items, 1800–1970, and for selected groups, and purchasing power of the consumer dollar, 1913–70. The bracket is 1967=100. The right-hand columns are all items, food, rent, apparel and upkeep, and purchasing power of the consumer dollar, 1967=$1.00. The table does not print the words CPI-U or CPI-W.
- KEEP. Table 111, 1913 row. All items 29.7, food 29.2, rent 49.6, apparel and upkeep 29.2, purchasing power $3.322.
- KEEP. Table 111, 1935–39 all-items annuals, the same column as the 1913 cell. 1935 is 41.1, 1936 is 41.5, 1937 is 43.0, 1938 is 42.2, and 1939 is 41.6. The 1935 purchasing-power cell is 2.433. The 1967 all-items cell is 100.0, and its purchasing-power cell is 1.000. The 1970 all-items cell is 116.3, and its purchasing-power cell is .860.
- KEEP. Footnote 1, printed page 253. Indexes from 1800 to 1912 are estimated by splicing three series: 1800 to 1851, the index of prices paid by Vermont farmers for family living; 1851 to 1890, the consumer price index by Ethel D. Hoover; 1890 to 1912, the cost-of-living index by Albert Rees. The footnote stops at 1912. The 1913 row is outside that splice.
- KEEP. API v1, `REQUEST_SUCCEEDED`. CWUR0000AA0 and CUUR0000AA0 are the same series in every month requested. The twelve 1913 months, January through December, are 29.4, 29.3, 29.3, 29.4, 29.2, 29.3, 29.6, 29.8, 29.9, 30.1, 30.2, and 30.1. Their sum is 355.6. Their mean is 29.633333. The 1935–39 yearly sums are 493.3, 498.2, 516.6, 506.4, and 499.9. The sixty-month sum is 2,514.4. The sixty-month mean is 41.906667. The yearly means are 41.108333, 41.516667, 43.05, 42.2, and 41.658333. The twelve 1967 months sum to 1,199.7. Their mean is 99.975.

Adversarial check on the strongest KEEP, the 1913 all-items cell of 29.7. 100 / 29.7 = 3.367003, which rounds to 3.367, not the printed purchasing power $3.322. 100 / 3.322 = 30.102348, which rounds to 30.1, the printed 1914 all-items cell, not 29.7. The same column matches later: 100 / 41.1 = 2.433090, which rounds to the printed 1935 purchasing power 2.433, and 100 / 116.3 = 0.859845, which rounds to the printed 1970 cell .860. The 1913 pair stays as printed. The twelve API months average 29.633333, which rounds to 29.6, not 29.7. The five printed 1935–39 annuals sum to 209.4 and average 41.88. Bulletin 699’s 70.7 times 41.88 / 100 is 29.60916, which rounds to 29.6, not 29.7. The API sixty-month mean gives 70.7 × 41.906667 / 100 = 29.628013, against the API 1913 mean 29.633333. Neither path prints a factor, and neither path returns 29.7.

## Contested Claims

CONTESTED inside Table 111. The 1913 purchasing-power cell is not the reciprocal of the 1913 all-items cell. 3.367003 against a printed 3.322 is a larger miss than the one-decimal purchasing-power gaps already gated on [[bls-cpi-reference-base-1971]]. The 1935 and 1970 reciprocals in the same column match. Both 1913 cells stay.

CONTESTED with the BLS API read this pass. The handbook’s 1913 annual is 29.7. The twelve CWUR0000AA0 months average 29.633333 and round to 29.6. The handbook’s 1939 annual is 41.6. The twelve 1939 months average 41.658333 and round to 41.7. The 1937 mean is 43.05, and the handbook prints 43.0. The 1967 mean is 99.975, which does round to the printed 100.0. CUUR0000AA0 matched CWUR0000AA0 in every month, so the split is not a CPI-U versus CPI-W split inside the API.

CONTESTED with [[bls-bulletin-699]]. That bulletin’s 1913 all-items cell is 70.7 on a 1935–39=100 base. This table does not print 70.7 and does not print a multiplier. Using the five printed 1967-base annuals as the base-period average carries 70.7 to 29.60916, not to the printed 29.7. The 0.300 gap on the 1982–84 base, 9.60 against 9.900, is unchanged. 29.7 is not 9.60 or 9.900.

CONTESTED with [[hsus-prices-essay]]. That essay assigns the 1890–1914 portion of Table Cc1–2 to Rees. Footnote 1 of this table assigns Rees’s index to 1890–1912 and does not mention Table Cc1. The 1913 cell here is 29.7 on a 1967=100 base, not Rees’s 99 on a 1914=100 base.

## Disproven Ideas / Dead Ends

DROP. Table 111 does not print a conversion factor from 1935–39=100 to 1967=100. Treating 41.88, the average of the five annuals, as a factor the Bureau printed is a broken citation. The page does not print 9.60, 9.900, or 70.7. The 1971 conversion pamphlet named on [[bls-cpi-reference-base-1971]] was not reopened. Claim 45 stays DROP. OpenAlex for DOI 10.1111/1468-0262.00109, updated 2026-11-23T12:01:36.302904, still returns `is_oa` false, `any_repository_has_fulltext` false, and `has_fulltext` false. That timestamp was already logged earlier on 2026-11-23. The March 2000 body was not opened.

## Next Open Hypothesis

See [[next-hypotheses]]. Question 6(a) still needs the Econometrica results section. [[bls-handbook-1555]] Table 104, read later on 2026-11-23, prints 1913 at 34.5 on 1957–59=100. [[bls-cpi-december-1967]] prints the 1967 average at 116.3. 34.5 × 100 / 116.3 = 29.664660, which rounds to this table’s 29.7. Neither page prints one 1935–39 factor. The 1971 conversion pamphlet did not open.
