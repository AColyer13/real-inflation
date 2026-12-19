# Cavallo and Rigobon, Billion Prices Project, 2016

Migration page. Legacy rows below stay LEGACY-UNVERIFIED. On 2026-11-07 the Journal of Economic Perspectives text and NBER Working Paper 22111 were re-read. `raw/` still has no local copy.

## Citation

- Remote primary: https://doi.org/10.1257/jep.30.2.151
- Local raw: missing (`research/raw/` is empty)
- Provenance: `research/findings.tsv` column `id`, preserved byte-for-byte
- Related: [[legacy-findings-inventory]], [[real-inflation-brief]]

## Core thesis

The 2016 Journal of Economic Perspectives article compares a U.S. online price index with the official CPI from January 2008 to January 2016. The prose says the two co-moved, and it prints a Lehman-week contrast rather than a full-window average gap.

## Verified Facts & Numbers

### This pass — 2026-11-07 — KEEP

Opened text: Journal of Economic Perspectives 30, no. 2 (Spring 2016), pages 151–178, https://www.hbs.edu/ris/Publication%20Files/Cavallo_Alberto_J7_The%20Billion%20Prices%20Project_9c302f5e-d31c-4356-9f92-4b906fcf137f.pdf, doi 10.1257/jep.30.2.151. The same sentences are in NBER Working Paper 22111, https://www.nber.org/system/files/working_papers/w22111/w22111.pdf.

- KEEP. Figure 2 notes: the figure compares an online price index with the U.S. CPI “for the United States January 2008 to January 2016.” Annual online rates are the change in the previous 30-day average against the same average 365 days earlier. “All price indexes are non–seasonally adjusted.”
- KEEP. The paragraph beginning “Despite the multiple reasons”: “the US online index has co-moved closely with the official Consumer Price Index for over seven years. Although there are periods where the indexes diverge, the differences are relatively small and temporary.”
- KEEP. The Lehman paragraph: on September 16, 2008, the online index peaked. “By October 15th, it had lost almost 1.2 percent in a single month. On October 16th, the Consumer Price Index for September came out with only a 0.14 percent drop. When the official October Consumer Price Index numbers were published on November 19th, it had fallen another 1.01 percent.” The online index turned up on December 16, 2008. The CPI did not show that turn until the January estimates published February 20, 2009.
- DROP, confirmed. The article does not state a U.S. online annual inflation rate, an official CPI rate, and a percentage-point gap for the full January 2008–January 2016 window. Claim 43 stays DROP. The 8 percent official versus “over 20 percent” online contrast is Argentina, 2007–2011, and the introduction attributes it to Cavallo (2013), not to this paper’s U.S. window.

Adversarial check on the 0.14 and 1.01 official drops. The BLS API, series CUUR0000SA0, status `REQUEST_SUCCEEDED`, prints August 2008 `219.086`, September `218.783`, and October `216.573`. (218.783 / 219.086 − 1) × 100 = −0.138302 percent, which rounds to a 0.14 percent drop. (216.573 / 218.783 − 1) × 100 = −1.010133 percent, which the paper prints as another 1.01 percent. The seasonally adjusted series CUSR0000SA0 rose from 218.690 in August to 218.877 in September, so the paper’s September drop is not the adjusted all-items index. The Figure 2 note already says the indexes are not seasonally adjusted. The paper calls the comparison index “a comparable” CPI and does not print the series id CUUR0000SA0.

Legacy rows below were not rewritten.

Headings match the legacy log. The sentences are legacy `kept` rows. Their gate here is LEGACY-UNVERIFIED.

### Claim 40 — LEGACY-UNVERIFIED

- Ledger status: `kept` (not re-gated; do not read this as a fresh KEEP)
- Question: 5
- Locator: Figure 2 notes and the paragraph beginning Despite the multiple reasons
- URL: https://www.hbs.edu/ris/Publication%20Files/Cavallo_Alberto_J7_The%20Billion%20Prices%20Project_9c302f5e-d31c-4356-9f92-4b906fcf137f.pdf
- Recorded tier: Tier-1

Cavallo and Rigobon compare their United States online price index with the official CPI from January 2008 to January 2016, and they write that the online index co-moved closely with the CPI for over seven years, with differences that were relatively small and temporary.

Legacy note: Journal of Economic Perspectives 30, no. 2 (Spring 2016). The same co-movement sentence is in NBER Working Paper 22111.

### Claim 41 — LEGACY-UNVERIFIED

- Ledger status: `kept` (not re-gated; do not read this as a fresh KEEP)
- Question: 5
- Locator: Paragraph on the September 16, 2008 Lehman Brothers bankruptcy and Figure 3
- URL: https://www.hbs.edu/ris/Publication%20Files/Cavallo_Alberto_J7_The%20Billion%20Prices%20Project_9c302f5e-d31c-4356-9f92-4b906fcf137f.pdf
- Recorded tier: Tier-1

The same paper says that by October 15, 2008, the US online price index had lost almost 1.2 percent in a single month, while the official Consumer Price Index for September, released October 16, showed only a 0.14 percent drop, and the official October index, published November 19, had fallen another 1.01 percent.

Legacy note: This is the only United States percentage comparison the article states in prose. It is a one-month timing comparison, not an average gap for 2008-2016.

## Contested Claims

The legacy ledger contains no row with status `contested`. Where two primaries disagree, both rows stay on their source pages under the original status, and the split is described in [[long-run-price-index]] or [[inflation-welfare-costs]]. This migration does not adjudicate those splits.

## Disproven Ideas / Dead Ends

These legacy rows have status `dropped`. They stay out of synthesis.

### Claim 43 — DROP · LEGACY-UNVERIFIED

- Ledger status: `dropped` (not re-gated; do not read this as a fresh KEEP)
- Question: 5
- Locator: Figure 2 and the surrounding section on the United States
- URL: https://www.hbs.edu/ris/Publication%20Files/Cavallo_Alberto_J7_The%20Billion%20Prices%20Project_9c302f5e-d31c-4356-9f92-4b906fcf137f.pdf
- Recorded tier: Tier-1

Cavallo and Rigobon state a United States online annual inflation rate, an official CPI rate, and a percentage-point gap between them for the full January 2008 to January 2016 window.

Legacy note: Dropped. The opened article and NBER Working Paper 22111 describe the full-window gap only as relatively small and temporary. They do not print those two full-window rates. The Argentina contrast of 8 percent official versus over 20 percent online is for 2007-2011 and is not a US result.

## Next Open Hypothesis

The full-window U.S. rates are still not in the prose. Reading them off the figure’s axis labels would invent a gap the article does not state. See [[next-hypotheses]].
