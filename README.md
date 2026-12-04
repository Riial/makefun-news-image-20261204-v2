# News-04 v2 — Friday 4 December 2026 in one page

[![make.fun](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/Riial/makefun-news-image-20261204-v2/rank.svg)](https://make.fun/bounty/news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/Riial/makefun-news-image-20261204-v2/reward.svg)](https://make.fun/bounty/news-image-20261204)

Entry for the make.fun bounty **news-image-20261204**: one image summing
up the world news of Friday 4 December 2026.

## The page

The entry follows our News-22 winning model: a red masthead carrying the
day's totals (35 stories, 9 regions, 18 fields, 13 pictured), the date
set giant in a serif display face, a black "DAY IN UTC" ribbon with six
verified event times, a six-cell big-number strip drawn only from
pictured stories, and a region bar. Three hero stories (Kyiv's three-day
toll, the Papua riots, TSMC's Arizona groundbreaking) lead a numbered
grid of ten further pictured stories; 22 more briefs run in the
ALSO ON FRIDAY columns, each tagged with its field. A world map pins
all 13 pictured stories by region colour — every region has at least
one pictured story — a DATE CHECK strip names the near-miss stories
left out because they belong to another day, and the footer prints the
verification legend: CONFIRMED (2+ outlets), REPORTED (one outlet),
CLAIM (one side's account).

Every story was verified against a primary wire or official source
(Reuters, AP, AFP, BBC, UN, RBI, BLS, Yonhap, ENAC, ODAIT, UNTV, KCNA)
as a Friday 4 December 2026 event or first Friday report. Stories whose
events fell on Thursday are framed as Friday disclosures, never as
Friday events — Kyiv's toll is "33 dead in 3 days", Papua's is the
police toll disclosed Friday. Iran's Hormuz tanker claim is tagged
CLAIM because Reuters could not verify it. Sara Duterte's impeachment
testimony (Manila, Friday) and Kim Jong Un's dawn return by train
(KCNA via AFP/Yonhap, Friday) were re-verified to Friday from primary
reporting before they entered the page; the Kim–Xi talks of 1–3 Dec
stay in DATE CHECK.

## What changed from v1

v1 scored dev 973019 against a rank-50 cutoff of 987041. Its judge
record praised breadth, sourcing and the DATE CHECK in every match and
leaked every lost point on one layer: craft at the judge's ~300px view
("headlines… illegible smears", "dense broadsheet wall"). v2 keeps the
dataset and rebuilds that layer:

- **Grid headlines 17px → 23px, at most two lines** (words cut, the
  one-line summary carries the detail; a build check still fails if a
  summary repeats a headline number), with row/column gaps widened
  from 2/10px to 12/12px.
- **One overlay per scene at most.** Status chips moved off the photos
  into the text block (same chip form in heroes, grid and footer,
  pixel-identical colours: #14632F / #99550A / #B3001B). Stat badges
  survive only where the number is the payload and the headline lacks
  it (Gaza 22,500; Somalia +60%).
- **Drawn diagram scenes for the number stories** — Bitcoin's slide to
  $50,000, the payrolls miss, the KOSPI plunge and India's rate hike
  are charts with the figure in-scene; Duterte and Somalia get flat
  drawn scenes; the Sarov photo was regenerated calmer.
- **ALSO rebuilt for structure at thumbnail size:** 17px items with a
  red caps field label each (DEFENCE, LAW, MIGRATION…), at most nine
  words plus source, so the block keeps its skeleton when text blurs.
- **Timeline cut from eight markers to six** on one 17px line, all
  UTC-verified, opening with Duterte's 02:16 UTC oath.
- **Selection repaired:** Duterte pictured (SE Asia pictured 1 → 2),
  Somalia's cholera pictured so Africa is no longer the one region
  without a picture, Kim's return added; Italy's strike and the Riyadh
  interception move to ALSO, and the two weakest briefs (an F1 practice
  session, a diamond unveiling) drop out. Region and field counts
  still sum to 35.

## Verification

- Rendered with Playwright/Chromium at 1024×1024: 0 page errors,
  byte-identical across two renders; palette-quantized to 237 KB with
  byte-identical re-runs.
- Measured gates: smallest text 16px, grid headlines 23px in ≤2 lines,
  hero headlines 24px, date ink 46px, hero scenes 110px, grid scenes
  42px, map 300×160px with 22px pin numerals, at most one overlay on
  any scene, no clipped or overflowing text anywhere.
- A helper judge read the 300px thumbnail back: 13/13 pictured
  headlines exact, 20/22 ALSO items exact, the DATE CHECK strip exact,
  and the six strip figures with their story numbers.
- The map crop was read back separately: 13/13 pins with colours
  matching their regions, six continents named.
- A defect screen on the final file found no typos, no contradictory
  numbers, no clipped text and no duplicated headline numbers; every
  word was also checked against the verified dataset by hand.
- design-check audit (print mode): CAUTION — the only failing check is
  body line-height ≥1.2, unreachable with a 16px floor and 35 stories
  in 1024px (the News-22 density tradeoff, accepted since v1).

## Run

`main.ts` validates the shipped `entry.png` (PNG signature, 1024×1024,
under the 1 MiB cap, every chunk's CRC32) and copies it to
`MAKEFUN_OUTPUT_DIR` (default `/output`), then verifies the copy by
SHA-256. It renders nothing and reads no clock, so two runs write
identical bytes; a truncated or bit-flipped PNG fails loudly.
