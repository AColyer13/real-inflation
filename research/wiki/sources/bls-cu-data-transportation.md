# CPI transportation flat file

Read 2026-12-16. Internet Archive capture `20261129103234` of `cu.data.14.USTransportation` was parsed for every 2025 M10 and M13 row, 53,497 data rows in the file. The CUUR0000SETE, CUUR0000SETD, and CUUR0000SETD01 blocks for 2024–2026 were read. The other historical rows were not re-keyed. `cu.item`, capture `20260613063841`, was read in full, 400 lines. `cu.footnote`, capture `20261001052102`, was read in full. A direct download from this machine returned HTTP 403. `raw/` has no copy.

The March 2000 Lucas body was checked the same day and was not opened.

## Citation

- Remote primary: U.S. Bureau of Labor Statistics, “cu.data.14.USTransportation.” https://download.bls.gov/pub/time.series/cu/cu.data.14.USTransportation. Archive opened: https://web.archive.org/web/20261129103234id_/https://download.bls.gov/pub/time.series/cu/cu.data.14.USTransportation. Header row: `series_id`, `year`, `period`, `value`, `footnote_codes`.
- Item file, read in full: https://web.archive.org/web/20260613063841id_/https://download.bls.gov/pub/time.series/cu/cu.item.
- Footnote file, read in full: https://web.archive.org/web/20261001052102id_/https://download.bls.gov/pub/time.series/cu/cu.footnote.
- Adversarial API, status `REQUEST_SUCCEEDED`, empty message list, queried 2026-12-16: https://api.bls.gov/publicAPI/v1/timeseries/data/ for CUUR0000SETE, CUUR0000SETD, and CUUR0000SETD01, 2024–2026. That v1 call does not return period M13.
- Local raw: missing (`research/raw/` is empty)
- Related: [[bls-cu-series]], [[bls-cpi-shutdown-2025-faq]], [[bls-cpi-motor-vehicle-insurance]], [[bls-cpi-u]], [[bureau-of-labor-statistics]]

## Core thesis

The transportation flat file publishes the 2025 motor-vehicle-insurance annual, 893.544, with a blank footnote. It stores October as a dash with footnote X and stores no November row. In the same file, motor-vehicle maintenance and repair, which is missing only October, has an annual equal to the mean of its eleven published months. The footnote file defines X and does not state how an annual is computed when November is also absent.

## Verified Facts & Numbers

KEEP. `cu.item`. SETD is “Motor vehicle maintenance and repair.” SETD01 is “Motor vehicle body work.” SETE is “Motor vehicle insurance.” SEHP03, “Moving, storage, freight expense,” is in the item file and is not a row in the transportation data file.

KEEP. `cu.footnote`, two data rows. Code R is “Revised.” Code X is “Data unavailable due to the 2025 lapse in appropriations.” The file has no other code.

KEEP. CUUR0000SETE in the November 29, 2026 data file. 2025 M01 through M09 are 887.651, 895.970, 890.353, 892.553, 895.262, 895.281, 896.018, 894.075, and 890.473. 2025 M10 is `-` with footnote X. There is no 2025 M11 row. 2025 M12 is 892.879. 2025 M13 is 893.544 with a blank footnote. CUUS0000SETE 2025 is S01 892.845, S02 894.384, and S03 893.544, each with a blank footnote. The file’s last insurance row is 2026 M10 at 854.597. CUSR0000SETE has 2025 M10 `-` with footnote X, has no 2025 M11 row, and has no 2025 M13 row.

KEEP. The same file, 2025 M10 and M13, every series. Fifty-five series have 2025 M10 equal to `-`, and all fifty-five carry footnote X. Fifty-two of those series also have a 2025 M11 row. Three do not: CUSR0000SETE, CUUR0000SETD01, and CUUR0000SETE. Sixty series have a 2025 M13 row. All sixty footnotes are blank.

KEEP. CUUR0000SETD, motor vehicle maintenance and repair, is the control series that is missing only October. The twelve 2024 months sum to 4887.295. 4887.295 / 12 = 407.27458333333333333333333333, which rounds to the printed M13 407.275. The eleven published 2025 months sum to 4745.789. 4745.789 / 11 = 431.43536363636363636363636364, which rounds to the printed M13 431.435. November 2025 is 445.325.

KEEP, API countercheck the same day. CUUR0000SETE 2026 M10 is 854.597, matching the flat file, and 2026 M11 is 858.676, marked `latest`. That November value is later than this archive. 2025 M11 is absent, and 2025 M10 is `-` with footnote text “Data unavailable due to the 2025 lapse in appropriations.” CUUR0000SETD 2025 M11 is 445.325 and 2025 M10 is the same dash. CUUR0000SETD01 2026 M11 is 467.544, marked `latest`. Its 2025 response has M01, M02, M03, M05, M06, M07, M09, and M10 `-`, and no M04, M08, M11, or M12.

### Adversarial check

The strongest new print is that 893.544 sits in the official flat file with a blank footnote, next to a control series whose annual is the ordinary shorter mean. CUUR0000SETD shows that this file does use the eleven-published-month rule when November exists. The ten published CUUR0000SETE months sum to 8930.515. 8930.515 / 10 = 893.0515, which is not 893.544. A blank M13 footnote is the file’s ordinary annual mark: all sixty 2025 annuals are blank, including the maintenance-and-repair annual that the eleven-month rule recovers. The blank does not identify the two-missing-month case.

## Contested Claims

CONTESTED inside this file. CUUR0000SETD 2025 M13 is the mean of the eleven published months. CUUR0000SETE 2025 M13 is not the mean of the ten published months. Both October cells are `-` with footnote X. The file does not say why the insurance average uses a different count.

CONTESTED with the shutdown FAQ’s count of series, unchanged as a statement about seasonal factors. Question 12 names two series also missing November, CPI-U motor vehicle insurance and CPI-W moving, storage, and freight expense. This transportation file, which does not contain the CPI-W freight series, has two unadjusted series with no 2025 M11 row: CUUR0000SETE and CUUR0000SETD01. The FAQ sentence is about the seasonal-factor calculation. It is not a census of this file.

## Disproven Ideas / Dead Ends

DROP. The ten-month mean 893.0515 is not the flat-file annual 893.544. The footnote file does not state a two-missing-month formula. Its only codes are R and X.

DROP. CUUR0000SETD01, motor vehicle body work, does not show that the printed annual is the mean of the published months. 2025 M13 is 432.810. The seven published 2025 months, January, February, March, May, June, July, and September, sum to 3003.845. 3003.845 / 7 = 429.12071428571428571428571429, which is not 432.810. The ten published 2024 months sum to 4174.483 and average 417.4483, which is not the printed M13 417.186. Filling the two 2024 gaps, March and August, with the geometric mean of the adjacent printed months produces a twelve-month mean of 417.2583949023985, which is not 417.186. CUUS0000SETD01 2025 S01 is 426.650. The five published first-half months sum to 2130.518 and average 426.1036, which is not 426.650. The file has no 2025 S02 or S03 row for body work. Those averages are calculations. They are not a printed formula.

DROP. Campbell’s approximately 3.0 percent is not in these files. OpenAlex for Lucas, DOI 10.1111/1468-0262.00109, updated 2026-12-16T07:09:27.436939, still returns `is_oa` false, `oa_status` closed, `oa_url` null, `any_repository_has_fulltext` false, and `has_fulltext` false. That timestamp is later than 2026-12-15T07:48:57.085620. Claim 45 stays DROP.

## Next Open Hypothesis

See [[next-hypotheses]]. The published procedure that turns the ten CUUR0000SETE months into 893.544, and the ten CWUR0000SEHP03 months into 221.841, is still unstated. This file shows the eleven-month rule at work for CUUR0000SETD and does not state the insurance exception. CUUR0000SETD01’s 432.810 is a second unadjusted transportation annual that is not the mean of its published months. [[bls-cpi-intervention-2026]], read 2026-12-17, lists insurance level shifts only for 2020 and does not print 893.544. The June 2005 OECD pages 10–11 and Randolph’s page 365 are still unread.
