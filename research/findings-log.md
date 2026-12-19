# Findings log

## Cycle 1 — Question 1

### Verified Facts & Numbers

The not-seasonally-adjusted CPI-U, U.S. city average, all items, series CUUR0000SA0, base 1982–84=100, stands at 77.8 in January 1980, 168.8 in January 2000, 257.971 in January 2020, and 336.940 in September 2026. September 2026 is the latest month in the BLS all-items flat file read on November 2, 2026. Those levels imply cumulative increases of 116.966581 percent from January 1980 to January 2000, 52.826422 percent from January 2000 to January 2020, and 30.611580 percent from January 2020 to September 2026.

The seasonally adjusted series CUSR0000SA0 is 78.00, 169.30, 259.127, and 336.298 on those same four dates. FRED series CPIAUCSL matches the seasonally adjusted levels, and FRED series CPIAUCNS matches the unadjusted levels. The FRED CPIAUCSL page was updated October 14, 2026, with the next release dated November 10, 2026. The BLS Handbook of Methods says the CPI-U is final when released, so the September 2026 CPI-U figure is not a preliminary chained-index print.

### Disproven Ideas / Dead Ends

FRED's CPIAUCSL notes still say the index covers roughly 88 percent of the population and that prices come from about 4,000 housing units and 26,000 retail establishments in 87 urban areas. That description is not the current BLS account. The Handbook of Methods says about 93 percent of the population, 75 urban areas, about 6,000 housing units, and approximately 23,000 retail establishments, and the FRED note itself sends the reader to that handbook. The stale paragraph does not change the index levels, which match the BLS file.

An adversarial comparison with the seasonally adjusted index does not overturn the unadjusted cumulative changes, but it does show they are not interchangeable. From January 2020 to September 2026 the seasonally adjusted rise is 29.781150 percent, 0.830430 percentage points below the unadjusted rise of 30.611580 percent. The kept cumulative answers for this question are the unadjusted ones.

A chained CPI comparison was not kept. The FRED download for SUUR0000SA0 did not return a readable file in this cycle, so no chained level is logged.

### Next Open Hypothesis

Question 2: MeasuringWorth's Officer–Williamson annual CPI and Historical Statistics of the United States, Millennial Edition, series Cc1, may not print the same 1982–84=100 index for 1774 or for 1913. Read both tables and record the published figures.

## Cycle 2 — Question 2

### Verified Facts & Numbers

The two annual series do not print the same 1982–84=100 index. MeasuringWorth's Officer–Williamson CPI is 7.82 in 1774 and 9.60 in 1913. Historical Statistics of the United States, Millennial Edition, series Cc1, is 8.070 in 1774 (row 1) and 9.900 in 1913 (row 140). The gaps are 0.250 index points in 1774 and 0.300 index points in 1913.

Officer's data study accounts for the 1913 gap directly. Table 11 lists the BLS CPI-U as 9.9 and his new series as 9.6, a divergence of 0.3 index points, or 3.2 percent, because the new series uses Rees and Douglas-2 for 1913–1916 instead of the BLS CPI. He also states that the official CPI-U on the 1982–84 base is identical to the HSUS BLS-based series for 1913–2005, which is what Cc1's 9.900 records. MeasuringWorth is identical to the BLS series only from 1978 onward: BLS from 1917 (CPI-U from 1978, CPI-W for 1917–1978), Paul Douglas for 1914–1917, and David and Solar for 1774–1914. The HSUS essay says the pre-1851 part of Table Cc1–2 is David and Solar, the 1890–1914 part is Rees, and the BLS figure that starts in 1913 is an extrapolation from retail food prices and wholesale prices of some consumer goods.

### Disproven Ideas / Dead Ends

The hypothesis that the two compilations match at the published precision is false for both years. A single proportional rebase also fails to reconcile them: 8.070 / 7.82 = 1.031969, while 9.900 / 9.60 = 1.03125. The 1913 difference is a documented choice of component series, not a rounding of the same BLS annual figure.

### Next Open Hypothesis

Question 3: BLS average prices for white pan bread (APU0000702111), grade A large eggs (APU0000708111), whole milk (APU0000709112), and all-types gasoline (APU00007471A) can be restated in comparison-month dollars with CUUR0000SA0. Read the earliest usable month and the latest month for each series.

## Cycle 3 — Question 3

### Verified Facts & Numbers

All four staple series are BLS U.S. city average average prices, not seasonally adjusted. White pan bread, APU0000702111, is $0.501 per pound in January 1980 and $1.830 in September 2026. Grade A large eggs, APU0000708111, are $0.879 and $2.272 per dozen. Gasoline, all types, APU00007471A, is $1.110 and $4.631 per gallon. Fresh whole fortified milk per gallon, APU0000709112, does not exist for January 1980; the series starts in July 1995 at $2.477 and is $4.106 in September 2026. The BLS public API supplied the early observations, and the BLS database pages extracted on November 2, 2026 supplied the September 2026 observations. FRED's republication matches both ends.

Using CUUR0000SA0, 77.8 in January 1980 and 336.940 in September 2026, the September 2026 prices in January 1980 dollars are $0.422550 for bread, $0.524609 for eggs, and $1.069306 for gasoline. Each is below its January 1980 sticker price. Milk uses July 1995, when CUUR0000SA0 is 152.5: the September 2026 price is $1.858387 in July 1995 dollars, below the $2.477 price that month. The formula is latest price times the earlier index divided by 336.940.

### Disproven Ideas / Dead Ends

There is no January 1980 observation for the gallon milk series. A half-gallon series exists under a different item code and is not a substitute. BLS also warns that these average prices measure the level in a month and are not the right tool for price change over time; the item CPI is. The real-dollar figures answer the question's all-items deflator. They are not item-index inflation rates, so a lower real price here does not by itself mean the item's own CPI fell.

### Next Open Hypothesis

Question 4: The Boskin Commission's December 4, 1996 report puts a number, in percentage points per year, on total CPI bias and on its components, and the BLS Handbook records dated changes after that report, including the January 1999 geometric mean.

## Cycle 4 — Question 4

### Verified Facts & Numbers

The Advisory Commission's December 4, 1996 final report says its best estimate of the upward bias in CPI changes as a cost-of-living measure, looking forward, is 1.1 percentage points per year. The plausible range is 0.8 to 1.6. Table 3 splits the 1.10 point total into 0.15 for upper-level substitution, 0.25 for lower-level substitution, 0.60 for new products and quality change, and 0.10 for new outlets. The report also says that before 1996 the overstatement was about 1.3 points a year, and that 0.2 point of that was formula bias introduced in 1978 and fixed in 1996.

BLS later changed the index in the directions the commission named. Its chronology, last modified April 9, 2020, says a geometric mean formula for most basic indexes began in January 1999 and mitigates lower-level substitution bias. It says the Chained CPI-U, added in August 2002, uses a Tornqvist formula and corrects upper-level substitution bias. Those sentences are also in the February 14, 2018 Handbook chapter.

### Disproven Ideas / Dead Ends

The 1.1 point figure is the commission's estimate. It is not a number BLS prints as its own remaining bias on the chronology page. The commission itself said upper-level substitution bias would persist in the CPI because BLS planned to keep a Laspeyres formula at the upper level. The later chained index is a separate series that BLS says corrects that bias. It is not a restatement of the published CPI-U history.

### Next Open Hypothesis

Question 5: Cavallo and Rigobon's 2016 Journal of Economic Perspectives paper reports a United States online inflation rate and an official CPI rate for the same window, and those two rates may differ by a stated number of percentage points.

## Cycle 5 — Question 5

### Verified Facts & Numbers

Cavallo and Rigobon, in the Spring 2016 Journal of Economic Perspectives, compare a United States online price index with the BLS CPI from January 2008 to January 2016. They say the online index co-moved closely with the official CPI for over seven years and that the differences were relatively small and temporary. They do not print an average annual rate for each index over that whole window.

The numerical US comparison they do print is the Lehman Brothers break. The online index peaked on September 16, 2008, and by October 15 it had lost almost 1.2 percent in a single month. The official September CPI, released October 16, showed only a 0.14 percent drop. The official October CPI, published November 19, fell another 1.01 percent. Those official drops match CUUR0000SA0: August 2008 was 219.086, September was 218.783 (down 0.138 percent), and October was 216.573 (down 1.010 percent).

### Disproven Ideas / Dead Ends

There is no kept full-window percentage-point gap, because the article does not state one. The familiar 8 percent versus over 20 percent contrast in the same paper is Argentina from 2007 to 2011, not the United States. Applying that gap to the US CPI is a misreading.

### Next Open Hypothesis

Question 6: Lucas (Econometrica, March 2000), Levy, Bergen, Dutta, and Venable (Quarterly Journal of Economics, August 1997), and the Congressional Budget Office (June 2019) each print a magnitude for a cost of inflation: a welfare gain from cutting inflation from 10 percent to zero, supermarket menu costs, and real bracket creep as a share of GDP.

## Cycle 6 — Question 6

### Verified Facts & Numbers

The March 2000 Econometrica article itself did not open. What did open is Lucas's 2003 presidential address, which cites that article and says his replication of Bailey estimated the welfare gain from cutting annual inflation from 10 percent to 0 as a perpetual consumption flow of 1 percent of income.

Levy, Bergen, Dutta, and Venable, in the August 1997 Quarterly Journal of Economics, measure supermarket menu costs directly. For the four chains in the conclusion, the average is $105,887 per store per year, 0.70 percent of revenues, 35.2 percent of net profit margins, and $0.52 per price change. Table III puts the store-level range at $91,416 to $114,188. The chain covered by an item-pricing law costs $1.33 per price change, against $0.52 for the other four. The underlying prices were collected in 1991-1992.

### Disproven Ideas / Dead Ends

The publisher abstract's phrase "slightly less than one percent" is not kept, because the article body was not read. The June 2019 CBO bracket-creep PDF did not open, so no percent-of-GDP figure for 2019-2049 is kept. An adversarial read of Ireland's June 2008 NBER Working Paper 14098 does not erase Lucas's statement, but it does put a much smaller number on the same 10 percent inflation experiment: less than 0.25 percent of income on post-1980 semi-log money demand, and 0.20 to 0.22 percent of income for ten percent inflation relative to price stability. Ireland writes that those estimates lie far below Lucas (2000).

### Next Open Hypothesis

Question 7: BLS series LES1252881600, real median usual weekly earnings in 1982-84 CPI-U dollars, can be read for 1980 Q1, 2000 Q1, and the latest quarter, and the percent changes between those dates may be small relative to the CPI rise already measured.

## Cycle 7 — Question 7

### Verified Facts & Numbers

LES1252881600 is the seasonally adjusted median usual weekly earnings of full-time wage and salary workers age 16 and over, in constant 1982-84 CPI-U dollars. The BLS API gives 321 dollars in 1980 Q1 and 334 dollars in 2000 Q1. The BLS series page extracted on November 2, 2026 gives 370 dollars in 2026 Q3, which is the latest quarter, and the API returns the same 370. From 1980 Q1 to 2000 Q1 the series rose 4.049844 percent. From 2000 Q1 to 2026 Q3 it rose 10.778443 percent. Those are already real dollars, so they are not a second inflation adjustment on top of the CPI.

2025 Q4 was not produced. The page footnote says October 2025 was not collected because of the federal government shutdown. 2026 Q2 was 378 dollars, so the latest quarter is 8 dollars below the quarter before it. The percent change to 2026 Q3 is the one the question asks for.

### Disproven Ideas / Dead Ends

Real median weekly earnings were not flat from 1980 Q1 to 2000 Q1. They rose from 321 to 334 dollars. That rise is small next to the 116.966581 percent increase in CUUR0000SA0 from January 1980 to January 2000, but the earnings series is already in 1982-84 dollars, so the comparison is between real pay and the price index, not between two nominal series.

### Next Open Hypothesis

None of the seven brief questions remains unopened. The June 2019 CBO bracket-creep PDF and the body of Lucas, Econometrica, March 2000, still did not load, so those two clauses stay unresolved rather than filled in. The loop stops here.
