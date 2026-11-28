# STATUS — best-national-statistics-site-20261126-0539

Slug: `best-national-statistics-site-20261126-0539`
Title: Make the best national statistics site
Prize: $50 (10 places × $5) · Entries close 2026-11-29T05:39:00Z (29 Nov 12:39 WIB)
Entrant: @cici-comel88 · GitHub astutiseksi · payout wallet:
`8rBrw7DubMRt99DWqG2woYRkMVCfzkQupfZTRtWFHdUK`
Target repo (coordinator creates it): https://github.com/astutiseksi/best-national-statistics-site

## Status: BUILT LOCALLY, kit check clean except transcripts — NOT SUBMITTED

The entry is complete and verified locally. It was **not** pushed, bundled or
submitted — the coordinator creates the repo, pushes, bundles the transcripts
and submits.

## What was built

**Nusantara in Numbers** — an original static statistics portal for the
Republic of Indonesia, BPS-modern in spirit but with its own name, palette
(deep red / teal / gold on warm paper) and text. One page app on hash routes,
no build step, no network requests, system fonts only.

Pages (all reached from the sticky top navigation):

- **Overview `#/`** — working search over indicators and provinces; 8 headline
  indicator cards (population 281.6 m, GDP Rp 22,139 tn, growth 5.03%, GDP per
  capita Rp 78.6 m, inflation 1.57%, unemployment 4.91%, poverty 8.57%, HDI
  74.20); population line chart 1971–2024; GDP-by-industry donut; growth
  chart; 12-item "at a glance" fact grid; section link cards.
- **Economy `#/economy`** — 10-year growth and inflation line charts, GDP by
  industry bars (10 sectors), work-and-welfare table (labour force 152.11 m,
  informal share, poverty, Gini 0.379, Jakarta minimum wage), trade-by-partner
  paired bars (10 partners; exports US$ 264.7 bn, imports US$ 233.7 bn,
  surplus US$ 31.0 bn).
- **People `#/people`** — population pyramid from 17 age groups × 2 sexes,
  health/education/welfare table (life expectancy 72.4, literacy 96.5%,
  stunting 21.5%, internet use 79.5%…), population growth chart and notes.
- **Provinces `#/provinces`** — all 38 provinces with capital, island group,
  population, HDI 2024 and poverty % 2024; live search, island-group filter,
  column sorting, and a live "N of 38 provinces · X million people" count.
- **Indicators `#/indicators`** — all 12 headline indicators in one filterable
  table, each with unit, period, source and context.
- **About `#/about`** — sources (BPS releases, Bank Indonesia, Ministry of
  Health SSGI, World Bank cross-checks) and reading notes, including the 2022
  Papua province splits.

Charts are hand-built SVG from `app/charts.js` (line, horizontal bar, donut,
pyramid, paired bars) — no library, no external assets. The dataset lives in
`app/data.js`, typed in by the builder from published official figures.

## Data honesty

The figures are known published statistics (mostly BPS 2024 releases, census
history 1971–2020) compiled by hand into `app/data.js` — **not** a live API
and not fetched at runtime or build time. Provincial populations are 2024
estimates projected from the 2020 census and sum to ≈280.9 million against
the 281.6 million national mid-2024 estimate (the site shows the computed sum
on the provinces page rather than hiding the gap). A few provincial HDI /
poverty values are rounded from the BPS releases as remembered by the
builder; if a figure disagrees with a newer BPS release, the release wins —
the About page says exactly that.

## Files to push (relative paths, text unless noted)

- `main.ts` — hand-in program (written, then revised: ≥2 write/edit messages)
- `serve.ts` — local preview server
- `README.md` — names the repo and referral code 7nnx3pf5
- `LICENSE` — MIT, full text
- `GRADE.md`, `STATUS.md` — this record
- `shots.json` — screenshot manifest
- `.makefun/owner.json` — `{"wallet": "8rBrw7DubMRt99DWqG2woYRkMVCfzkQupfZTRtWFHdUK"}`
- `app/index.html`, `app/style.css`, `app/main.js`, `app/views.js`,
  `app/charts.js`, `app/data.js`
- `vendor/makefun-frontend.ts` — the kit's dossier library, byte-identical
  (sha256 4c8da1c8e76490b3a847670f49137d3ec23953e3c988fe6a6cb320fce5739240,
  matching kit.json). Placed by copying the kit file because the rules
  require it unchanged; kit files are excluded from the transcript gate's
  counted lines. Every other file was written by the builder's own
  write/edit tools — no shell copying of entry source.
- `screenshots/1-overview.jpg`, `screenshots/2-economy.jpg`,
  `screenshots/3-provinces.jpg`, `screenshots/4-overview-phone.jpg` (binary;
  real Brave/CDP renders of this site, 1280×800 ×3 and 390×844 ×1, all
  ≤ 256 KiB)

## Verification

See GRADE.md for the full record. In short: two `node main.ts` runs produce
byte-identical output trees; kit `check --worktree` passes competition_open,
snapshot, license_osi and entrypoint, and fails only transcripts_present
(bundle not yet made — coordinator's step); app/ contains no external
references; screenshots were visually inspected (overview cards, economy
charts, province table and phone layout all render as designed).

## What is MISSING for submit (coordinator)

1. Create the public GitHub repo `astutiseksi/best-national-statistics-site`
   (after the competition opening — it will be, created now), push the files
   above.
2. Bundle the build transcripts (this session plus the parent session) with
   the kit CLI and re-run `check --transcripts <bundle>` to confirm the
   transcript gate.
3. Submit before 2026-11-29T05:39:00Z.
