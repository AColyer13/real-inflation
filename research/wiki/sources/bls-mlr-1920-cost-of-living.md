# BLS cost-of-living estimate, 1913 to October 1919

Read 2026-11-20 from the Internet Archive scan of Monthly Labor Review, Volume X, Number 1, January 1920. The cited article is printed pages 97–98. `raw/` has no copy. This is the page [[hsus-prices-essay]] cites for the 1913 extrapolation. It is not the later CPI-U and it is not Table Cc1.

## Citation

- Remote primary: U.S. Bureau of Labor Statistics, “Changes in Cost of Living in the United States, 1913, to October, 1919,” Monthly Labor Review 10, no. 1 (January 1920): 97–98. Issue: https://archive.org/details/sim_monthly-labor-review_1920-01_10_1. PDF: https://archive.org/download/sim_monthly-labor-review_1920-01_10_1/sim_monthly-labor-review_1920-01_10_1.pdf. The scan has 310 PDF pages. Printed page 97 is PDF page 97.
- The Hanes bibliography prints the title without the comma after 1913 and stops the locator at page 97. The article’s own title has that comma, and the table is on printed page 98.
- The FRASER issue page was requested and timed out. It was not opened. The Archive scan is the text that was read.
- Local raw: missing (`research/raw/` is empty)
- Related: [[hsus-prices-essay]], [[long-run-price-index]], [[historical-statistics-cc1]], [[fred-cpi]], [[bureau-of-labor-statistics]], [[christopher-hanes]]

## Core thesis

The Bureau’s own January 1920 estimate says it did not have complete retail prices back to 1913. It bridges 1913 to December 1914, and June 1919 to October 1919, with food prices and wholesale prices, and it prints an 83.1 percent increase in the cost of living from 1913 to October 1919. It does not print 9.60 or 9.900.

## Verified Facts & Numbers

### This pass — 2026-11-20 — KEEP

- KEEP. Printed page 97, title and first paragraph. “Changes in Cost of Living in the United States, 1913, to October, 1919.” “The following table is an estimate, made by the Bureau of Labor Statistics, of the average increase in the cost of living in the United States since 1913. The Bureau has not complete retail price data back to 1913 and it has taken the average increase in the prices of the different groups of items for a number of industrial centers for the period from December, 1914, to June, 1919.” The same paragraph says those centers are “fairly representative of changes in the country generally except as to rents.”
- KEEP. Printed page 97, second paragraph. “From data relating to food prices and to the wholesale prices of other groups of commodities, the changes from 1913 to December, 1914, and from June, 1919, to October, 1919, have been computed and the increases for these periods added to those from December, 1914, to June, 1919. The final results are shown in the table.” On the page image, the word “wholesale” is italicized.
- KEEP. Printed page 97. The expenditure percents “are based on figures obtained from over 12,000 families in 92 localities.” The illustration in the same paragraph: “38.2 per cent of the total expenditure goes for food; food costs have increased 80.7 per cent; this makes the per cent of increase in the price of food, as related to the total family expenditure, 30.8 per cent.”
- KEEP. Printed page 98, table title: “ESTIMATED PER CENT OF INCREASE IN COST OF LIVING IN THE UNITED STATES FROM 1913 TO OCTOBER, 1919.” Columns: per cent of total expenditure; average per cent of increase in prices from 1913 to October, 1919; per cent of increase as applied to the family budget. Rows: Food 38.2, 80.70, 30.8. Clothing 16.6, 139.30, 23.1. Housing 13.4, 17.75, 2.4. Fuel and light 5.3, 45.07, 2.4. Furniture and furnishings 5.1, 139.62, 7.1. Miscellaneous 21.3, 81.31, 17.3. Total, dashes in the first two columns, 83.1 in the budget column. Page 97’s “80.7” and the table’s “80.70” are the same food increase at two precisions.
- KEEP, as a different article that begins on the same page. Printed page 98, “Changes in Cost of Living in the District of Columbia.” “the cost of living in the District of Columbia increased 88.4 per cent from 1913 to November, 1919. The increase from April, 1919, to November, was 8.0 per cent.” For the longer period, “the changes in the several groups of items entering into the family budget ranged from 3.4 per cent for housing to 156.7 per cent for furniture and furnishings.” The District table is not on this page. It was not read. The 88.4 is not the United States total of 83.1.

Adversarial check on the strongest KEEP, the United States total of 83.1 percent. The six budget cells add to 83.1: 30.8 + 23.1 + 2.4 + 2.4 + 7.1 + 17.3. That sum is this pass’s arithmetic, and it matches the printed total. The expenditure weights add to 99.9, not 100. The table prints dashes for that total, so 99.9 is not a second printed figure. Page 97 says the budget column is the product of the first two. Housing is 13.4 × 17.75 / 100 = 2.3785, and the table prints 2.4. That is one-decimal rounding of the product the page says it is printing.

The same check was run against the later unadjusted CPI-U on [[fred-cpi]]. The graph CSV for CPIAUCNS, header `observation_date,CPIAUCNS`, was opened on 2026-11-20 from `https://fred.stlouisfed.org/graph/fredgraph.csv?id=CPIAUCNS`. October 1919 is 18.100. The twelve 1913 months are 9.800, 9.800, 9.800, 9.800, 9.700, 9.800, 9.900, 9.900, 10.000, 10.000, 10.100, and 10.000. Their sum is 118.6 and their mean is 9.883333. Both are this pass’s arithmetic. The CSV does not print an annual. 18.100 / (118.6 / 12) − 1 = 83.13659 percent, which rounds to the table’s 83.1. January 1913 at 9.800 gives 84.693878 percent. December 1913 at 10.000 gives 81.0 percent. The match appears only when 1913 is the twelve-month mean. The 1920 page never names that base. The agreement does not make page 98 the later CPI-U, and it does not choose between 9.60 and 9.900.

## Contested Claims

CONTESTED with [[hsus-prices-essay]], printed page 3-154. The essay says later BLS publications “began consumer price series with a number for 1913, but that is merely an extrapolation based on data for retail food prices and wholesale prices of some consumer commodities,” and it cites this article at page 97. Page 97 says “food prices” and “the wholesale prices of other groups of commodities,” and it uses that bridge for two spans, 1913 to December 1914 and June 1919 to October 1919. It does not say “retail food prices,” and it does not print a 1913 index level. Both wordings stay.

## Disproven Ideas / Dead Ends

DROP. Printed pages 97–98 do not state 9.60 or 9.900. Treating the 83.1 as an index on a 1913=100 base, which would be 183.1, is not what the table prints. The total cell is a percent of increase. The March 2000 Lucas body was checked again. OpenAlex, updated 2026-11-20T13:11:24Z, still returns `is_oa` false and `any_repository_has_fulltext` false. That timestamp is the one already logged earlier today. Claim 45 stays DROP. This article is not that results section.

## Next Open Hypothesis

See [[next-hypotheses]]. Question 6(a) still needs the Econometrica results section. Bulletin 269, page 15, was opened on 2026-11-21 as [[bls-bulletin-269]]. The 1966 page was opened the same day as [[bls-cpi-history-1966]]. Bulletin 357 was opened later the same day as [[bls-bulletin-357]]. Its Table K uses this page’s six expenditure weights and prints a December 1923 all-items increase of 73.2 percent. It has no October 1919 column.
