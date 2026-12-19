# Long-run price index

Two annual 1982–84=100 series cover 1774 and 1913. On 2026-11-06 both tables were reopened. Each source's printed level is KEEP on its source page. The statement that those levels are the same number is DROP, already recorded as legacy claim 24. The disagreement itself is CONTESTED: two primaries, same stated base, different prints. Neither series is discarded.

## This pass — 2026-11-06 — CONTESTED

| Year | [[measuringworth-uscpi]] | [[historical-statistics-cc1]] Cc1 | Gap |
| --- | --- | --- | --- |
| 1774 | 7.82 | 8.070 | 0.250 |
| 1913 | 9.60 | 9.900 | 0.300 |

Locators: MeasuringWorth year table, rows 1774 and 1913, footnote "Average 1982-84 = 100," at `https://www.measuringworth.com/datasets/uscpi/result.php?year_result=1913&year_source=1774`. HSUS Table Cc1-2, row 1 and row 140, column Cc1, header "Index 1982-1984 = 100," at `https://hsus.cambridge.org/HSUSWeb/toc/treeTablePathIdCc1-2.html`.

8.070 / 7.82 = 1.031969. 9.900 / 9.60 = 1.03125. One proportional rebase does not make both years agree.

Adversarial check on the 1913 pair, using the BLS Public Data API v2 for CUUR0000SA0, year 1913, status `REQUEST_SUCCEEDED`. The response has twelve monthly values and no annual period: M01 9.8, M02 9.8, M03 9.8, M04 9.8, M05 9.7, M06 9.8, M07 9.9, M08 9.9, M09 10.0, M10 10.0, M11 10.1, M12 10.0. Their unweighted mean is 9.883333. That mean is not MeasuringWorth's 9.60, and this API response does not print HSUS's 9.900. Rounded to one decimal, 9.883333 is 9.9, which matches the one-decimal scale of the monthly prints and the first three characters of 9.900, but it is not a BLS annual figure read from this call. The 1774 split has no BLS monthly series to appeal to. Both 1774 prints stay.

The legacy ledger never used status `contested`. This section is the new gate. Legacy rows on the source pages were not rewritten.

| Year | [[measuringworth-uscpi]] | [[historical-statistics-cc1]] Cc1 | Legacy ids |
| --- | --- | --- | --- |
| 1774 | 7.82 | 8.070 | 15, 17 |
| 1913 | 9.60 | 9.900 | 16, 18 |

Claim 19 records the gaps: 0.250 index points in 1774 and 0.300 in 1913. Claim 23 records the ratios 1.031969 and 1.031250, so one proportional rebase does not reconcile both years. Claim 24, a DROP, is the false statement that the two series match.

Claim 20 records Officer's Table 11: BLS CPI-U for 1913 is 9.9 and his new series is 9.6, a 0.3 point (3.2 percent) divergence, because 1913–1916 uses Rees and Douglas-2 instead of the BLS CPI. He writes that the official CPI-U matches the HSUS BLS-based series for 1913–2005. Claim 21 records the splice: BLS from 1917, CPI-U only from 1978, Douglas for 1914–1917, David and Solar for 1774–1914. Claim 22 records the HSUS essay's assignment of the pre-1851 portion to David and Solar and of 1890–1914 to Rees, plus the statement that the 1913 BLS start is an extrapolation from retail food prices and some wholesale prices.

Both printed positions stay. The legacy rows were not rewritten into KEEP. The 2026-11-06 reread of the same four cells is KEEP, and the disagreement is CONTESTED. On a later 2026-11-06 read, Officer's data study Table 11 is KEEP on [[measuringworth-uscpi]]: BLS 1913 is 9.9 and the new series is 9.6. That explains the new series. It does not erase the CONTESTED gap with HSUS Cc1 at 9.900.

A further 2026-11-06 read leaves calendar year 1917 CONTESTED inside MeasuringWorth. The construction page says Douglas replaces the BLS series for 1914-1917. The data study says CPI-W is kept for 1917 and Douglas-2 is used for 1914-16. Table 9 prints 1917 on both the Douglas-2 row and the CPI-W row. The 1774 and 1913 level split is unchanged.

## This pass — 2026-11-20 — CONTESTED on who owns 1913

[[hsus-prices-essay]], printed page 3-156, says the 1890–1914 portion of Table Cc1–2 is Albert Rees’s index, and printed page 3-154 says a BLS consumer-price figure for 1913 is an extrapolation from retail food prices and some wholesale prices. The essay does not print 9.900 or 9.60. [[historical-statistics-cc1]] still prints 9.900 for 1913 under the header “BLS-based.” [[measuringworth-uscpi]] Table 11 still prints BLS 9.9 and the Rees-based new series 9.6, and it says the official CPI-U matches the HSUS BLS-based series for 1913–2005. The level gap of 0.300 stays. The new split is which series that 9.900 cell is: the table header and Officer call it BLS-based, and the essay places 1913 inside the Rees portion. All three statements stay.

## This pass — 2026-11-20 later — Rees’s own 1913 print

[[rees-cost-of-living-1961]] was read in full. Book page 74, Table 22, prints the 1913 all-items cost of living at 99 when 1914 is 100. Table 43, book page 117, prints the same 99, and it prints Douglas at 99 in that year. The food column is Douglas’s index, accepted without change on book page 79. The chapter does not print 9.60 or 9.900. The 0.300 gap on the 1982–84 base stays CONTESTED. It is not a 1913 difference between Rees and Douglas inside the 1961 book. The essay’s assignment of 1890–1914 to Rees, the “BLS-based” header, and Officer’s 9.9 versus 9.6 all stay.

## This pass — 2026-11-20 later — the 1920 page the essay cites

[[bls-mlr-1920-cost-of-living]] was read from the January 1920 Monthly Labor Review, printed pages 97–98. The Bureau says it has not complete retail price data back to 1913. Food prices and wholesale prices fill 1913 to December 1914 and June 1919 to October 1919. The table’s United States total is 83.1 percent, a percent of increase, not an index level. The page does not print 9.60 or 9.900. Hanes’s “retail food prices” and “a number for 1913” stay CONTESTED against that wording. The 0.300 gap on the 1982–84 base is unchanged.

## This pass — 2026-11-21 — wholesale levels, then two backcasts

[[bls-bulletin-269]] Table 5, printed page 15, prints the all-commodities wholesale index on a 1913=100 base. The 1890 level is 81. The 1913 and 1914 levels are both 100. The twenty-five yearly levels from 1890 through 1914 are the wholesale column of Rees’s Table 43, which labels the same numbers 1914=100. The match does not choose between 9.60 and 9.900. Neither of those consumer-price levels is in the bulletin.

[[bls-cpi-history-1966]] then splits the story of a consumer index carried back to 1913. Printed page 2 says the United States indexes were estimated back to 1913 on wholesale price movements, and that the early reference base was 1913=100. Printed page 10 says a monthly all-items index was estimated back to 1913 on food prices and an even rate of change for the other groups. The essay’s “interpolations based mainly on food prices” is not either sentence. The January 1920 bridge, food prices and wholesale prices for two date spans, is a third wording. All three stay. The 0.300 gap on the 1982–84 base is unchanged.

## This pass — 2026-11-21 later — the 1924 cost-of-living table

[[bls-bulletin-357]] Table K, printed page 466, is a percent of increase from the 1913 average, not an index level on the 1982–84 base. All items in December 1923 are 73.2 percent. The weights are food 38.2, clothing 16.6, housing 13.4, fuel and light 5.3, furniture 5.1, and miscellaneous 21.3. Those are the January 1920 weights. Table 2 in the same bulletin prints rent 13.0 and fuel and light 5.2. CPIAUCNS for December 1923 is 17.300, a 73.0 percent increase from December 1913 at 10.000 and a 75.042 percent increase from the 1913 monthly mean. None of those is 9.60 or 9.900. The 0.300 gap on the 1982–84 base is unchanged.

## This pass — 2026-11-21 later — the 1914 wholesale base

[[bls-bulletin-181]] Appendix I, printed pages 239–256, is the method [[bls-bulletin-269]] cites. The weighted all-commodities index in this bulletin uses 1909 quantities and a 1914 price base. Printed page 16 puts that index at 82 in 1890, 101 in 1913, and 100 in 1914. Bulletin 269, on a 1913 base, prints 81, 100, and 100 for those three years. Dividing the Bulletin 181 annual column by 101 and rounding does not reproduce Table 5 in 1891, 1892, 1895, 1897, 1910, or 1914. Both wholesale prints stay. Neither is 9.60 or 9.900. The 0.300 gap on the 1982–84 consumer-price base is unchanged.

## This pass — 2026-11-22 — the first monthly cost-of-living indexes

[[bls-mlr-1941-cost-of-living]], printed pages 146 and 149, is the article Bulletin 1517 cites for monthly indexes beginning October 1940. The November 15, 1940 all-items index is 100.1 on a 1935–39 base, three-tenths of 1 percent below September 15. Food is 95.9. The food article in the same issue dates that 95.9 to November 12. Neither page prints 9.60 or 9.900. The 0.300 gap on the 1982–84 base is unchanged.

## This pass — 2026-11-22 later — the 1913 level on a 1935–39 base

[[bls-bulletin-699]] Table 1 and Table 2 print the 1913 all-items cost of living at 70.7 when 1935–39 is 100. The group indexes are food 79.9, clothing 69.3, rent 92.2, fuel 61.9, housefurnishings 59.1, and miscellaneous 50.9. The BLS API annual for CPI-U in 1913, period M13, is 9.9. The five CPI-U annuals for 1935–39 average 14.00, and 70.7 × 14.00 / 100 is 9.898, which rounds to that 9.9. It is not HSUS 9.900 and it is not MeasuringWorth 9.60. The API annual for CPI-W in 1913 is 10.0. The five CPI-W annuals for 1935–39 average 14.06, and the same rebase is 9.940, which is not 10.0. The 0.300 gap stays. The printed weight columns do not reproduce 70.7.

## This pass — 2026-11-22 later — the 1909 wheat weights

[[bls-bulletin-181]] Appendix II, printed pages 257–263, is the 1909 quantity table the method chapter names. The five wheat rows, thousands of bushels omitted, are 26,984, 124,072, 248,144, 242,859, and 41,357. They sum to 683,416. That is the pre-1913 wheat weight on printed pages 253–254. The unrounded marketed quantity on page 253 is 683,416,528 bushels. Rounded to the nearest thousand, that single number is 683,417. The table and the stated 683,416,000-bushel weight stay. Neither figure is 9.60 or 9.900. The 0.300 gap on the 1982–84 consumer-price base is unchanged.

## This pass — 2026-11-23 — the 1967=100 factors

[[bls-cpi-reference-base-1988]] prints the factors that carry a 1967=100 U.S. city average all-items index onto 1982–84=100. The CPI-U factor is .3338279. The CPI-W factor is .3357176. The December 1987 page’s January 1987 examples, 333.1 to 111.2 and 327.7 to 110.0, match the API. 70.7 × .3338279 = 23.601633. That product is not 9.9, 9.900, or 9.60. Dividing the January 1988 CPI-U of 115.7 by .3338279 gives 346.585771, which rounds to 346.6, not the printed old-base level 346.7. The 0.300 gap on the 1982–84 consumer-price base is unchanged. The printed factor from the 1935–39 base onto 1967=100 was not in either detailed report.

## This pass — 2026-11-23 later — the 1971 base change

[[bls-cpi-reference-base-1971]] is the January 1971 release that set the reference base at 1967=100. Table 1 prints the U.S. city average all-items index at 119.2 on that base and 138.6 on 1957–59=100. The purchasing-power cells are .839 and .722. 100 / .722 = 138.504155, which rounds to 138.5, not 138.6. The report says the rebasing method is available on request and does not print a factor. 70.7 is not in the file. The 0.300 gap on the 1982–84 consumer-price base is unchanged.

## This pass — 2026-11-23 later — the 1967-base level for 1913

[[bls-handbook-1705]] Table 111, printed page 253, prints the 1913 all-items index at 29.7 when 1967 is 100. Food is 29.2, rent is 49.6, and apparel is 29.2. The purchasing-power cell is $3.322. 100 / 29.7 = 3.367003, which is not 3.322. The 1935–39 all-items annuals in that column are 41.1, 41.5, 43.0, 42.2, and 41.6. They sum to 209.4 and average 41.88. That average is not printed as a factor. 70.7 × 41.88 / 100 = 29.60916, which rounds to 29.6, not the printed 29.7. The API monthly mean for 1913 on CWUR0000AA0 is 29.633333, which also rounds to 29.6. Footnote 1 assigns Rees to 1890–1912 and leaves 1913 outside that splice. The table prints neither 9.60 nor 9.900. The 0.300 gap on the 1982–84 base is unchanged.

## This pass — 2026-11-23 later — the 1957–59 level for 1913

[[bls-handbook-1555]] Table 104, printed page 199, prints the 1913 all-items index at 34.5 when 1957–59 is 100. Food is 33.6, rent is 55.7, apparel is 33.3, and the purchasing-power cell is $2.901. 100 / 34.5 = 2.8985507246, which is not 2.901. The 1935–39 all-items annuals are 47.8, 48.3, 50.0, 49.1, and 48.4. They sum to 243.6 and average 48.72. 70.7 × 48.72 / 100 = 34.44504, which rounds to 34.4, not 34.5. [[bls-cpi-december-1967]] Table 1-A prints the 1967 average at 116.3 on that base, 142.7 on 1947–49=100, and 240.1 on 1939=100. 34.5 × 100 / 116.3 = 29.664660, which rounds to the 29.7 on [[bls-handbook-1705]]. 70.7 × 48.72 / 116.3 = 29.617403, which rounds to 29.6. Neither report prints a 1935–39 factor, 9.60, or 9.900. Footnote 1 again assigns Rees to 1890–1912. The 0.300 gap on the 1982–84 base is unchanged.

## This pass — 2026-11-24 — 1913 on the 1947–49 base

[[bls-mlr-1953-revised-cpi]], printed page 162, says the revised index was put on 1947–49 = 100 by simple division of the adjusted 1935–39 series. It does not print the divisor. March Table D-1b, printed page 345, prints the 1913 average at 42.3 on 1947–49 = 100 and at 70.7 on 1935–39 = 100. Total food in 1913 is 39.6 on the new base. The 1947, 1948, and 1949 all-items annuals are 95.5 and 159.6, 102.8 and 171.9, and 101.8 and 170.2. Those three old-base annuals average 167.233333. 70.7 × 100 / 167.233333 = 42.276261, which rounds to 42.3. The same divisor turns 159.6 into 95.435519, which rounds to 95.4, not 95.5. Footnote 1 names table D-1a for the old base. The 70.7 column is in table D-1b. 42.3 × 100 / 142.7 = 29.642607, which rounds to 29.6, not 29.7. The path through 34.5 still rounds to 29.7. Neither 1953 issue prints 9.60 or 9.900. The 0.300 gap on the 1982–84 base is unchanged.

## This pass — 2026-11-24 later — the 36 months from 1947–49 to 1957–59

[[bls-bulletin-1554]], printed page 5, says the January 1962 rebase divides each index on the 1947–49 base by the arithmetic average of the 36 monthly indexes for 1957–59, then multiplies by 100. A series without 36 months uses the three annual averages instead. Table B, printed page 63, prints the U.S. city average all-items months on 1947–49=100. They sum to 4418.7 and average 122.741667. The annuals are 120.2, 123.5, and 124.6, and each is the rounded mean of its twelve months. 42.3 × 100 / 122.741667 = 34.462625, which rounds to the 34.5 on [[bls-handbook-1555]]. 34.5 × 122.741667 / 100 = 42.345875, which rounds to 42.3. The three annuals average 122.766667, and 34.5 × 122.766667 / 100 = 42.354500, which rounds to 42.4, not 42.3. The bulletin does not print either quotient. Table A’s 1957 and 1958 all-items annuals, 98.0 and 100.7, are not the means of the twelve printed months, 97.941667 and 100.616667. The purchasing-power cells $1.021 and $.994 match those monthly means. The thirty-six new-base months average 100.036111, not 100. The page prints neither 9.60 nor 9.900. The 0.300 gap on the 1982–84 base is unchanged.

## This pass — 2026-11-24 later — January 1962 on two old bases

[[bls-cpi-january-1962]], released February 28, 1962, prints the U.S. city average all-items index at 104.5 on 1957–59=100, 128.2 on 1947–49=100, and 215.8 on 1939=100. Purchasing power is $0.957, $0.780, and $0.463. 100 divided by each index rounds to those three cells. The December 1961 release already printed 128.2 on the 1947–49 base, and the January report says the index was unchanged. [[bls-bulletin-1554]] says the conversion uses the average of the 36 months, 122.741667. 128.2 × 100 / 122.741667 = 104.447009, which rounds to 104.4, not 104.5. The February 1962 pair, read only as a countercheck, is 104.8 and 128.6, and that pair does recover 122.741667. Neither the January release nor Bulletin 1554 prints the quotient. Food in the same January table is 121.0 on the old base and 102.5 on the new one, a ratio of 1.180488, against the all-items ratio 1.226794. The file prints neither 9.60 nor 9.900. The 0.300 gap on the 1982–84 base is unchanged.

## This pass — 2026-11-25 — the converted annuals begin in 1935

[[scb-october-1962-cpi]], printed page 19 of the October 1962 *Survey of Current Business*, reprints the Bureau’s all-items index on 1957–59=100 from 47.8 in 1935 through 103.1 in 1960. The 1935–39 cells are 47.8, 48.3, 50.0, 49.1, and 48.4, the same five on [[bls-handbook-1555]]. Footnote 1 says earlier periods are available on request. The page does not print 1913 or a divisor. The 1947, 1948, and 1949 cells are 77.8, 83.8, and 83.0. Against the March 1953 levels 95.5, 102.8, and 101.8, the 36-month average 122.741667 recovers 77.8 and 83.8 and turns 101.8 into 82.938421, which rounds to 82.9, not 83.0. The services cell for 1948 is 70.7, between 66.5 and 74.0. That cell is not Bulletin 699’s 1913 all-items level of 70.7 on a 1935–39 base. The page prints neither 9.60 nor 9.900. The 0.300 gap on the 1982–84 base is unchanged.

## This pass — 2026-11-25 later — 1961 and 1962 on the 1957–59 base

[[business-statistics-1963]], printed page 38, continues the all-items column on 1957–59=100 through 104.2 in 1961 and 105.4 in 1962. The 1939–1960 cells match [[scb-october-1962-cpi]]. The twelve 1961 months average 104.191667. The twelve 1962 months average 105.408333. January 1962 is 104.5. Printed pages 214–215 say the 1962 reference-base change was routine arithmetic, that percent changes are the same except for rounding on the 1939, 1947–49, and 1957–59 bases, and that the 1953 link shifted the old series from 1935–39=100 to 1947–49=100 and changed the item classification. The note names the conversion pamphlet and does not print a divisor. The table starts in 1939. It does not print 1913, 70.7, 9.60, or 9.900. The 0.300 gap on the 1982–84 base is unchanged.

## This pass — 2026-11-25 later — 1913 on the 1947–49 base

[[bls-bulletin-1256]], Table B-1, printed page 39, puts the United States city average on 1947–49=100. The 1913 row is all items 42.3, food 39.6, rent 76.6, apparel 36.2, and housefurnishings 31.2. The 1935–39 all-items cells are 58.7, 59.3, 61.4, 60.3, and 59.4. The preface, printed page ii, says the 1953 rebase moved the index from 1935–39=100 to 1947–49=100 and converted the earlier years. Printed page 16 says the continuous series links the revised index to the adjusted series at December 1952. The mean of the March 1953 old-base annuals 159.6, 171.9, and 170.2 is 167.233333. Bulletin 699’s 70.7 times 100 over that mean is 42.276261, which rounds to 42.3, and its five 1935–39 annuals round to the five cells above. The same divisor turns Bulletin 699’s 1913 food 79.9 into 47.777556, which rounds to 47.8, not 39.6, and turns 1935 food 100.4 into 60.035878, which rounds to 60.0, not 49.7. Rent 92.2, clothing 69.3, and housefurnishings 59.1 become 55.132549, 41.439107, and 35.339845, not 76.6, 36.2, and 31.2. Printed page 126 names a factor sheet for converting all items from the 1947–49 base to the 1935–39 base and does not print a factor. The table prints neither 9.60 nor 9.900. The 0.300 gap on the 1982–84 base is unchanged.

## This pass — 2026-11-26 — food on its own 1947–49 average

[[bls-bulletin-1032]], Table 1, printed page 2, is the retail food index on 1935–39=100. The 1913 cell is 79.9. The 1935–39 cells are 100.4, 101.3, 105.3, 97.8, and 95.2. The 1947, 1948, and 1949 cells are 193.8, 210.2, and 201.9. Those three average 201.966667. The thirty-six months average 201.972222. Both round to 202.0. That figure is not printed. 79.9 times 100 over 202.0 is 39.554455, which rounds to Table B-1’s food cell 39.6. The same divisor recovers the food cells read on that table for 1914–1930 and the 1935–46 food cells on Table B-4, including 1936 at 50.1 and 1915 at 40.0. The unrounded means turn 80.9 into 40.055013, which rounds to 40.1, and 101.3 into 50.155412, which rounds to 50.2. The all-items mean 167.233333 still turns 79.9 into 47.777556, not 39.6. [[bls-bulletin-1141]], letter of June 1, 1953, says 1952 ends the adjusted food series on the old base. Its Table 1 reprints 193.8, 210.2, and 201.9 with no adjusted label, and prints the adjusted and old pair only from 1950. The one-decimal all-items figure 167.2 turns 159.6 into 95.454545, which rounds to 95.5. The unrounded mean still rounds to 95.4. Neither 202.0 nor 167.2 is a printed factor. The page prints neither 9.60 nor 9.900. The 0.300 gap on the 1982–84 base is unchanged.

## This pass — 2026-11-26 later — each old group on its own 1947–49 average

[[bls-mlr-1953-revised-cpi]] Table D-1, printed page 223, re-read the same day, prints the old groups on 1935–39=100. Apparel is 185.8, 198.0, and 190.1. Those sum to 573.9 and average 191.3. Bulletin 699’s 1913 apparel 69.3 times 100 over 191.3 is 36.225823, which rounds to Table B-1’s 36.2. Rent is 113.6, 121.2, and 126.4. Those sum to 361.2 and average 120.4. 92.2 times 100 over 120.4 is 76.578073, which rounds to 76.6. Housefurnishings is 184.4, 195.8, and 189.0. Those sum to 569.2 and average 189.733333, which rounds to 189.7. 59.1 times 100 over 189.7 is 31.154454, which rounds to 31.2. The unrounded mean turns 59.1 into 31.148981, which rounds to 31.1. Fuel, electricity, and refrigeration is 121.1, 133.9, and 137.5. That column was not used as a Table B-1 divisor. None of 191.3, 120.4, or 189.7 is printed.

[[bls-bulletin-966]] Table A is the countercheck. Its 1947 and 1948 apparel and housefurnishings months round to the February annuals. Its rent months average 111.2 and 117.391667, not 113.6 and 121.2. Its all-items months average 159.191667 and 171.216667, not 159.6 and 171.9. The table ends in 1948.

[[bls-bulletin-1165]], printed page 24, says the new commodity groups were regrouped back to 1947. Table 7 on printed page 18 lists the old published groups as food, rent, apparel, housefurnishings, fuel, and miscellaneous. [[bls-cpi-history-1966]], printed page 5, says the new major groups were computed by recombining old items onto 1947–49, and that the rent index was raised 6.8 points and all items by 1.8 points, spread back to 1940. Those two sentences are not the group divisors, and 6.8 is not 113.6 minus 111.2. February 1953 printed page 162 still calls the rebase a simple division of the adjusted 1935–39 series and still does not print the divisor. The factor sheet named on Bulletin 1256 printed page 126 is still unread. Neither page prints 9.60 or 9.900. The 0.300 gap on the 1982–84 base is unchanged.

## This pass — 2026-11-26 later — the adjusted rent series

[[bls-bulletin-1039]], letter June 29, 1951, is the interim-adjustment bulletin. Printed pages 2, 8, and 11 put the January 1950 correction at 6.8 index points on rent and 1.3 index points on all items. Table 4 prints 5.5 percent and 6.8 points for rent, and 0.8 percent and 1.3 points for all items. Table 5 splits the percentage adjustment into 1.4 and 0.2 for 1940–46, and 4.0 and 0.6 for 1947–49. Multiplying after adding 100 recovers 5.5 and 0.8. Printed page 9 puts the 19-in-20 range at 5.1 to 5.9 percent for rent and 0.7 to 0.9 percent for all items. Table A-1, printed page 21, 1935–39=100, prints the adjusted annuals: all items 159.6, 171.9, and 170.2, and rent 113.6, 121.2, and 126.4. The twelve months on that page recover each of those six annuals at one decimal. [[bls-bulletin-966]] still averages the unadjusted 1947 and 1948 rent months at 111.2 and 117.391667. 113.6 minus 111.2 is 2.4, and 121.2 minus 117.391667 is 3.808333. The all-items gaps against that table’s means are 0.408333 and 0.683333. [[bls-cpi-history-1966]] printed page 5, re-read the same day, still says 1.8 all-items points. The bulletin does not print 1.8, 9.60, or 9.900. The factor sheet is still unread. The 0.300 gap on the 1982–84 base is unchanged.

## This pass — 2026-11-27 — January 1950 on the 1935–39 base

[[bls-mlr-1951-relative-importance]], printed pages 698–700, puts the adjusted January 1950 all-items index at 168.2 and rent at 129.4, on 1935–39=100. The line under Table 3 puts February 1951 all items at 183.8 on that base. 109.2740 times 168.2 divided by 100 is 183.798868, which rounds to 183.8. The printed equation omits the division by 100. Table 1’s after-adjustment shares are food 33.3, apparel 12.8, rent 11.6, fuel 3.7, housefurnishings 5.7, and miscellaneous 32.9. Those are the April 1951 adjusted weights. The 1935–39 column repeats Bulletin 699’s new-index shares, 33.9, 10.5, 18.1, 6.4, 4.2, and 26.9. Apparel’s Table 2 share prints 11.6. 19.4250 divided by 168.2799 is 0.115433, which rounds to 11.5. Subtracting the April correction of 1.3 from 168.2 recovers the 0.8 percent. Subtracting 1.8 does not. The note does not print 9.60, 9.900, or the factor sheet. The 0.300 gap on the 1982–84 base is unchanged.

## This pass — 2026-11-27 later — October 1947 on the 1935–39 base

[[bls-mlr-1948-relative-importance]], printed page 158, puts October 1947 all items at 163.8 on 1935–39=100. Food is 201.6, apparel 189.0, rent 114.9, fuel 125.2, housefurnishings 187.8, and miscellaneous allocated 141.8. [[bls-bulletin-966]] Table A prints those seven cells for October 15, 1947. The less-food example prints 144.7. The unrounded non-food weights give 144.645234, which rounds to 144.6. The December item list prints 42.0, 12.1, 12.4, 4.9, 4.7, and 23.9. Column 7 prints 42.0, 12.0, 12.5, 4.9, 4.8, 19.6, and 4.2. The note does not print 9.60, 9.900, or the factor sheet. The 0.300 gap on the 1982–84 base is unchanged.

## This pass — 2026-11-28 — the printed conversion, not the factor

[[bls-cpi-december-1953]], issued January 22, 1954, prints December 1953 all items at 114.9 on 1947–49=100 and at 192.1 on 1935–39=100. Food is 112.3 on the new base. Table 2 footnote 2 says the 1935–39 column is the same indexes converted. The general explanation says those figures use the new samples, items, and weights, and that the revised index is linked to the interim adjusted index for 34 cities through December 1952, continuous back to 1913. 192.1 divided by 114.9 is 1.671889. 114.9 times 1.672 is 192.1128, which rounds to 192.1. 114.9 times 167.233333 divided by 100 is 192.1511, which rounds to 192.2, not 192.1. Neither 1.672 nor 167.2 is printed. Chicago and Detroit both print 116.4. Their converted cells are 198.2 and 196.5. January 1953 prints 113.9 and 190.4. January 1954 prints 115.2 and 192.6. Those two pairs also match multiplication by 1.672 at one decimal, and both miss the unrounded mean. The April 6, 1953 old-series table prints January 15, 1953 all items at 190.3. The revised January conversion is 190.4. The old-series prose prints 190.5 and a further decline of 0.9 percent to 188.6. The move from 190.3 to 188.6 is 0.893 percent, which rounds to 0.9. The move from 190.5 to 188.6 is 0.997 percent, which rounds to 1.0. The report prints neither 9.60 nor 9.900. The factor sheet named on Bulletin 1256 printed page 126 is still unread. The 0.300 gap on the 1982–84 base is unchanged.

## This pass — 2026-11-28 later — 1913–52 on both bases

[[bls-bulletin-1140]], Appendix D, printed page 33, prints the United States all-items annuals for 1913–52 on 1947–49=100. The page image prints 1952 at 113.5. Footnote 1 says the series was converted from 1935–39=100. All items, food, and rent run from 1913. Other groups run from January 1947. No divisor is printed. Appendix C, printed pages 31–32, puts the revised index at about 300 items and 46 cities, and puts the old index at about 200 items and 34 cities.

[[bls-mlr-december-1953]], Table D-3, printed page 1380, reprints those new-base annuals and adds the 1935–39 all-items column. 1913 is 42.3 and 70.7. 1952 is 113.5 and 189.8. December 1952 is 114.1 and 190.7. October 1953 is 115.4 and 192.9. July 1952 is also 114.1 on the new base, and its old-base cell is 190.8. Table D-1, footnote 1, says the 1935–39 column is printed for convenience and that mimeographed component tables are available on request.

113.5 times 1.672 is 189.772, which rounds to 189.8. 113.5 times 167.233333 divided by 100 is 189.809833, which also rounds to 189.8. 114.1 times 1.672 is 190.7752, which rounds to 190.8, not the printed December cell 190.7. The same product rounds to the printed July cell 190.8. 115.4 times 1.672 is 192.9488, which rounds to 192.9. 115.4 times 167.233333 divided by 100 is 192.987267, which rounds to 193.0. Neither factor is printed. The pages print neither 9.60 nor 9.900. The 0.300 gap on the 1982–84 base is unchanged. The December 1952 transition pamphlet was not opened.

## This pass — 2026-11-28 evening — February and January releases

[[bls-cpi-february-1953]], issued March 26, 1953, prints February 1953 all items at 113.4 on 1947–49=100 and at 189.6 on 1935–39=100. The page says that level is the same as June 1952, 0.9 percent above a year ago, and 11.4 percent above June 1950. Table 2’s U.S. row is 113.4, 113.9, 114.1, 112.4, 101.8, and 189.6. Footnote 2 says the old-base column is the same indexes converted. The general explanation says those indexes are calculated using the new samples, items, and weights, and that the revised index is linked to the interim adjusted index for 34 cities through December 1952. The January release, issued February 27, 1953, prints 113.9 and 190.4. Its Table 2 U.S. row also prints 114.1, 114.3, 113.1, and 101.8.

113.4 times 1.672 is 189.6048, which rounds to 189.6. 113.4 times 167.233333 divided by 100 is 189.642600, which also rounds to 189.6. 189.6 divided by 113.4 is 1.671958. 113.9 times 1.672 is 190.4408, which rounds to 190.4. 113.9 times 167.233333 divided by 100 is 190.478766, which rounds to 190.5. February does not choose the factor. January still favors 1.672 over the unrounded mean, and neither factor is printed.

[[scb-april-1953-cpi]], printed page 23, says the revision through 1952 reflects a shift in base period and changes in classifications, and that 1953 is the new index. That note contests the February 1953 *Monthly Labor Review* wording of a simple division. The pages print neither 9.60 nor 9.900. The 0.300 gap on the 1982–84 base is unchanged. The factor sheet and the two pamphlets named in the February bibliography were not opened.

## This pass — 2026-11-29 — December 15, 1952 on the adjusted series

[[bls-mlr-1953-revised-cpi]], printed page 162, re-read from the page image, prints the chain R_t = R_{t-1} times the ratio of Σ q_a p_{t-1} (p_t / p_{t-1}) to Σ q_a p_{t-1}. R_{t-1} is on the reference base 1947–49=100. q_a is the 1952 average quantity. The same paragraph says the 1947–49 base was set by simple division of the published adjusted series on 1935–39=100, and that R_t for December 1952 is the unrevised index on 1947–49=100. The first revised-weight calculation is the change from December 1952 to January 1953. Printed page 163’s base-period row prints 1935–39=100 for the old index, 1935–39=100 for the adjusted index, and 1947–49=100 for the revised index. No divisor is in the table.

Table D-1, printed page 223, base [1935–39=100], prints December 15, 1952 all items at 190.7. The italic old-series row for that date is 191.0. Table D-2, printed page 224, prints the same 190.7 as the Average for December 15, 1952. July 15, 1952 on that row is 190.8. June 15, 1952 is 189.6.

190.7 / 1.672 = 114.055024, which rounds to the 114.1 on [[bls-mlr-december-1953]] Table D-3. 190.7 × 100 / 167.233333 = 114.032290, which rounds to 114.0. 114.1 × 1.672 = 190.7752, and 114.1 × 167.233333 / 100 = 190.813233. Both round to 190.8. The italic cell 191.0 divided by 1.672 is 114.234450, and divided by the unrounded mean it is 114.211680. Both round to 114.2. The pages print neither 1.672, 167.2, 9.60, nor 9.900. The 0.300 gap on the 1982–84 base is unchanged. The December 1952 transition pamphlet was not opened.

## This pass — 2026-11-29 later — the printed food factor

[[bls-bulletin-1183]], Table C, printed page 36, prints the factor that carries a retail food index from 1935–39=100 onto 1947–49=100. All foods is .4950495. Foods at home is the same .4950495. Footnote 1 says those two indexes are identical before December 1952, and that food away from home begins in January 1953. Cereals and bakery products is .6049607. The note says the factor is 100 divided by the average index for the new base period on the previous base.

100 divided by 202 is 0.49504950495, which rounds to the printed .4950495. 100 divided by .4950495 is 202.000002. The three food annuals on [[bls-bulletin-1032]], 193.8, 210.2, and 201.9, average 201.966667. 100 divided by that mean is 0.495131210, which rounds to .4951312, not .4950495. Bulletin 699’s 1913 food cell 79.9 times .4950495 is 39.554455, which rounds to Table B-1’s 39.6. The page does not print 202.0. Printed page 28 says the revised food index is about 30 percent of the CPI and that the base change, from 1935–39 to 1947–49, follows the American Statistical Association and the Division of Statistical Standards. Printed page 33 links the revised food index at December 1952 after that conversion. The old food series was dropped at the end of 1952, reinstated in February 1953, and continued through June 1953 by direction of President Eisenhower and the Secretary of Labor.

.4950495 is a food factor. 70.7 times .4950495 is 34.970000, not the all-items cell 42.3. The table prints neither 1.672, 167.2, 9.60, nor 9.900.

## This pass — 2026-11-29 later — the printed all-items factor

[[bls-december-1952-transition]] is the December 1952 mimeograph named in Bulletin 1183 footnote 9. Table 4, roman page iv, prints the conversion factor for the adjusted all-items index, large cities combined, as 100.0 over 167.2 equals 0.5980861. Printed page 6, footnote 7, says the conversion divides every number on the 1935–39 base by 1.672 and rounds to one decimal. 100 divided by 167.2 is 0.5980861244, which is 0.5980861 at seven decimals, and 167.2 divided by 100 is 1.672.

The page 5 illustration recovers under that divisor. 159.6 divided by 1.672 is 95.454545, which rounds to the printed 95.5. The unrounded mean of 159.6, 171.9, and 170.2 is 167.233333. The same 159.6 divided by that mean, times 100, is 95.435519, which rounds to 95.4. The printed pairs follow 1.672. The unrounded mean stays a different calculation. Bulletin 699’s 70.7 times 0.5980861 is 42.284687, which rounds to Table 1’s 1913 cell 42.3. The mimeograph does not print 9.60 or 9.900. The 0.300 gap on the 1982–84 base is unchanged. The earlier statement that no all-items divisor was printed is SUPERSEDED by footnote 7 and Table 4.

## This pass — 2026-11-30 — city pairs on Table D-4

[[bls-mlr-december-1953]], Table D-4, printed page 1381, was read from the page image. October 1953 all items for the United States is 115.4 on 1947–49=100 and 192.9 on the revised 1935–39 series. 115.4 times 1.672 is 192.948800, which rounds to 192.9. 115.4 times 167.233333 divided by 100 is 192.987267, which rounds to 193.0. The U.S. pair follows the printed national divisor. The ten city pairs do not. Boston is 113.8 and 183.2. Chicago is 117.1 and 199.4. Detroit is 117.2 and 197.8. Kansas City is 115.7 and 186.3. Los Angeles is 116.3 and 194.3. Minneapolis is 116.6 and 193.1. New York is 113.3 and 187.5. Philadelphia is 115.3 and 191.9. Pittsburgh is 114.7 and 195.0. Portland, Oreg., is 116.1 and 201.1. Multiplying each new-base cell by 1.672 rounds to 190.3, 195.8, 196.0, 193.5, 194.5, 195.0, 189.4, 192.8, 191.8, and 194.1. The table does not print those quotients, and it does not print 9.60 or 9.900. The 0.300 gap on the 1982–84 base is unchanged. Table 6’s city digits were still unread on this pass.

## This pass — 2026-11-30 later — April 1953 pairs

[[bls-cpi-april-1953]], issued May 22, 1953, prints April all items at 113.7 on 1947–49=100 and at 190.1 on 1935–39=100. Table 2, footnote 2, says the 1935–39 column is the same indexes converted. 113.7 times 1.672 is 190.1064, which rounds to 190.1. 113.7 times 167.233333 divided by 100 is 190.144300, which also rounds to 190.1. April does not separate the two national trials. October did.

The October quotients recover the April cells for Boston, Chicago, Kansas City, Minneapolis, New York, Philadelphia, Pittsburgh, and Portland. Detroit and Los Angeles miss. 115.2 times 197.8/117.2 is 194.424533, which rounds to 194.4, not the printed 194.5. 115.6 times 194.3/116.3 is 193.130524, which rounds to 193.1, not the printed 193.2. A factor at least 1.688058 and below 1.688140 still rounds all three Detroit pairs. A factor at least 1.670984 and below 1.671109 still rounds all three Los Angeles pairs. Neither factor is printed.

The May 27 sheet in the same file prints the old series for April 15 at 188.3 on 1935–39=100. That is not 190.1. 190.1 minus 188.3 is 1.8, and that difference is not printed. The page does not print 9.60 or 9.900. The 0.300 gap on the 1982–84 base is unchanged.

## This pass — 2026-12-01 — Table 6 row count

Table 6 of [[bls-december-1952-transition]] rendered as Google Books leaf PT23. The factor column has 21 leading bullets. Verso show-through sits inside each band. Windows OCR returned no factor digits. No city factor is kept, and this leaf does not re-read the Table 4 factor 0.5980861. The 0.300 gap on the 1982–84 base is unchanged.

## This pass — 2026-12-01 afternoon — Table 6 names

The same leaf, on a 575 by 813 signed image, is roman page xiii. Table 6 converts adjusted city consumers' price indexes from 1935–39 = 100 to 1947–49 = 100. Footnote 1 says only the 20 cities carried into the new index after December 1952 are shown. Those names are Atlanta, Baltimore, Boston, Chicago, Cincinnati, Cleveland, Detroit, Houston, Kansas City, Los Angeles, Minneapolis, New York, Philadelphia, Pittsburgh, Portland, St. Louis, San Francisco, Scranton, Seattle, and Washington. The first row is Cities Combined. Its leading digit was not stable and is not kept. Atlanta's state abbreviation was not kept. The twenty names plus that combined row equal the 21 bands. The names are the same set as the April 1953 priced cities. No factor digit is kept, and 0.5980861 is still only the Table 4 print. The 0.300 gap on the 1982–84 base is unchanged.

## This pass — 2026-12-01 evening — Table B-1 city annuals

[[bls-bulletin-1039]] Table B-1, printed pages 22–26, header 1935–39=100, prints the adjusted all-items annuals for 1947, 1948, and 1949 for 34 cities. The combined row is 159.6, 171.9, and 170.2, the same cells as Table A-1. Chicago is 161.0, 175.1, and 174.9. Those three sum to 511.0 and average 170.333333, which rounds to 170.3. 100 divided by 170.3 is 0.587199. Neither 170.3 nor 0.587199 is printed. The twenty names on Table 6 are in this table. Portland on that sheet is the Oregon row. The page does not print a conversion factor. The 0.300 gap on the 1982–84 base is unchanged.

## This pass — 2026-12-02 — a printed 1957–59 rebasing factor

[[bls-cpi-math-calculations]], PDF page 3, prints the factor 0.2870447 for the CPI-U all-items index from 1982–84=100 onto 1957–59=100. The example is December 2015 at 236.525, and the page prints the result 819.4. 236.525 / 0.2870447 = 824.000582, which rounds to 824.0. 819.4 × 0.2870447 = 235.204427, not 236.525. The December 2015 level matches CUUR0000SA0. The factor and the quotient do not. The sheet does not print 0.5980861, a city factor, 9.60, or 9.900. The 0.300 gap on the 1982–84 base is unchanged.

## This pass — 2026-12-03 — the published 1957–59 average

The 36 CUUR0000SA0 months of 1957–59, read from the BLS API v2, sum to 1033.2 and average 28.7. 100 times the factsheet factor 0.2870447 is 28.70447, which is not 28.7. December 2015 at 236.525 times 100 over 28.7 is 824.128920, which rounds to 824.1, not the printed 819.4 and not the 824.0 from dividing by 0.2870447. The 36 CWUR0000SA0 months sum to 1039.3 and average 28.869444444. That average turns 236.525 into 819.291831, which rounds to 819.3, not 819.4. [[bls-cpi-rebasing]], last modified February 9, 2023, prints May 2016 at 240.229 and does not print 0.2870447 or 819.4. The 0.300 gap on the 1982–84 base is unchanged.

## This pass — 2026-12-03 later — December 1987 on the 1957–59 base

[[bls-cpi-reference-base-1988]], Table 1, printed page 13: December 1987 CPI-U all items is 402.0 on 1957–59=100 and 345.7 on 1967=100. November is 402.2 and 345.8. Table 7, printed page 37: CPI-W is 395.7 and 340.2 in December, and 395.9 and 340.4 in November. January 1988 Table 3, printed page 15, puts December 1987 at 115.4 and 114.2 on 1982–84=100. The 1967 average 116.3, already KEEP, recovers all four 1967-base cells: 402.0 × 100 / 116.3 = 345.657782, which rounds to 345.7. 115.4 / 402.0 = 0.287064677, which is not the factsheet factor 0.2870447. .3338279 × 100 / 116.3 = 0.287040327, which is not that factor either. The 0.300 gap on the 1982–84 base is unchanged.

## This pass — 2026-12-03 evening — the twelve 1967 months

[[bls-cpi-december-1967]] Table 4, printed page 7, prints the 1967 all-items months on 1957–59=100, December back to January: 118.2, 117.8, 117.5, 117.1, 116.9, 116.5, 116.0, 115.6, 115.3, 115.0, 114.8, and 114.7. They sum to 1395.4 and average 116.283333. The printed annual is 116.3. Dividing each month by 1.163 recovers the twelve CUUR0000AA0 cells for 1967, which are identical to CWUR0000AA0: 98.6, 98.7, 98.9, 99.1, 99.4, 99.7, 100.2, 100.5, 100.7, 101.0, 101.3, and 101.6. Dividing by the unrounded mean 1.16283333 misses two of them. April 115.3 becomes 99.154364, which rounds to 99.2, not 99.1. June 116.0 becomes 99.756342, which rounds to 99.8, not 99.7. .3338279 / 1.163 = 0.287040327. .3338279 / 1.16283333 = 0.287081468. The factsheet prints 0.2870447. The average that would chain .3338279 into that factor is 116.298228, and Table 4 does not print it. The 0.300 gap on the 1982–84 base is unchanged.
