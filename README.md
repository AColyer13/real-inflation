# Real inflation

A Next.js skeleton for a site about what counts as a good deal today, set against historical prices, and the true cost of inflation.

Pages are placeholders. The historical chart draws invented sample numbers and labels them as fake. The calculator form does not adjust a price. Copy, series, and calculations are left for the owner.

## Planned sections

| Route | Role |
| --- | --- |
| `/` | Landing page and map of the site |
| `/overview` | Nominal versus real prices, and the question the site answers |
| `/historical-prices` | Chart of prices over time. The current chart is a placeholder component fed by fake sample data in `src/data/fake-sample-prices.ts` |
| `/good-deal` | “Is this a good deal?” calculator form. No index is wired up |
| `/true-cost` | How inflation shows up in pay, savings, rent, and other bills |
| `/methodology` | Series definitions, base years, and citations |

## Data ideas

None of these sources are connected. When the real series land, likely places to start:

- **BLS CPI** — Consumer Price Index (CPI-U, CPI-W), item categories, and regional indexes from the Bureau of Labor Statistics.
- **FRED** — St. Louis Fed series such as `CPIAUCSL` (CPI, all urban consumers, all items), plus wages, rent, and related indexes.
- **BLS average prices** — published average prices for specific goods (milk, gasoline, bread) when a sticker-price history fits better than an index.
- **BEA PCE** — Personal consumption expenditures price index, if a broader deflator is useful.

Keep nominal and real figures labeled, record the base period, and say when a series is seasonally adjusted. The good-deal form should stay empty of answers until one of these sources is wired in.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build
npm run start
```

## Stack

Next.js (App Router), TypeScript, and Tailwind CSS.
