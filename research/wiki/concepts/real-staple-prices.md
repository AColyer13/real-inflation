# Real staple prices

[[bls-average-prices]] holds the legacy sticker prices and the all-items rescaling. The deflator is [[cpi-u]] series CUUR0000SA0. On 2026-11-06 the BLS API re-read the four nominal endpoints and the deflator months. Those reads are KEEP. The table below is the legacy layout; the this-pass numbers match it.

| Item | Series | Comparison month | Nominal then | September 2026 | In comparison-month dollars | Claims |
| --- | --- | --- | --- | --- | --- | --- |
| White pan bread, per lb | APU0000702111 | January 1980 | 0.501 | 1.830 | 0.422550 | 25, 26 |
| Grade A large eggs, per dozen | APU0000708111 | January 1980 | 0.879 | 2.272 | 0.524609 | 27, 28 |
| Gasoline, all types, per gallon | APU00007471A | January 1980 | 1.110 | 4.631 | 1.069306 | 29, 30 |
| Whole fortified milk, per gallon | APU0000709112 | July 1995 | 2.477 | 4.106 | 1.858387 | 31, 32 |

The milk series does not have a January 1980 price. Claim 34 drops that idea. Claim 32 uses CUUR0000SA0 of 152.5 in July 1995 and 336.940 in September 2026. The formula in the ledger is latest price times the earlier index divided by the later index.

On 2026-11-18 the BLS API marked October 2026 as `latest`. The September rows above stay the September comparison. The October nominal prices are 1.861, 2.320, 4.608, and 4.101. CUUR0000SA0 is 337.511. In the same comparison-month dollars the October prices are 0.428981, 0.534786, 1.062195, and 1.852984. October 2025 is a dash, footnote X, so no 12-month change from that month is kept. The September statement that 2026 M09 was latest is SUPERSEDED on [[bls-average-prices]].

On 2026-11-06 the BLS fact sheet and the FRED notes for APU0000702111 were re-read. Both say average prices are price levels, not a pure price index. That use rule is CONTESTED in tone: FRED says they are best not used to measure price change and that the item CPI is more appropriate; the fact sheet also tells readers what a time-series comparison mixes in. The real-dollar figures use all-items [[cpi-u]], which is a purchasing-power comparison, not the item-index change the fact sheet describes. Food average prices are published without sales tax. Gasoline, item 7471A, is published with federal, state, and local taxes. Average prices are not seasonally adjusted. Series from before 1978 are not comparable with series after 1980; these staples start in 1980 or 1995.
