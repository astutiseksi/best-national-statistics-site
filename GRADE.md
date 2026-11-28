# GRADE — best-national-statistics-site-20261126-0539 (local check)

There is no local grade for this competition: the server grades every entry
(the kit's check says so itself). What exists locally is the kit's `check`
run over the worktree, recorded below, plus the maker's own verification.

## Kit check (2026-11-27, local)

Command (run from the unpacked kit directory):

```
node cli/makefun.mjs check --repo ~/workspace/makefun/entries/best-national-statistics-site-20261126-0539 --worktree
```

(The same command without `--worktree` refuses because the entry directory
is not yet a git repository — the coordinator creates the repo.)

Result summary: **4 passed, 1 failed, 15 skipped, 5 checked at submission.**

Passed:

- `competition_open` — now is between the opening 2026-11-26T05:39:00Z and
  the deadline 2026-11-29T05:39:00Z.
- `snapshot` — 17 files, 522,377 bytes at worktree@c7b0da45e3bb, within the
  intake caps.
- `license_osi` — LICENSE declares MIT, OSI-approved.
- `entrypoint` — main.ts at the root selects node22, which the bounty accepts.

Failed (expected at this stage):

- `transcripts_present` — no transcripts were uploaded. Bundling is the
  coordinator's step after all builders finish; every other transcript check
  therefore skipped ("no transcript session parsed"). The check's own note
  confirms this is the only blocker: "not ready: fix transcripts_present,
  then check again".

Skipped: prerequisites, strategy_note, committed_secret, and all remaining
transcript checks (nothing to read until the bundle exists).

Checked at submission (the coordinator's steps): repo_public, repo_owner
(.makefun/owner.json is present with Dian's wallet), repo_created_after_open,
commit_in_repo, duplicate_snapshot.

Authorship note from check: with no transcripts, authored share reads 0 of
904 counted lines (score denominator; 52 kit starter lines and 1 kit starter
file left out as handed out) and 0 of 2,335 counted lines over the whole
deliverable. All site source was written by the building agent in this
session with its own write/edit tools, and main.ts was written then revised,
so the bundle should credit those lines once attached.

## Maker's own verification

- `MAKEFUN_OUTPUT_DIR=/tmp/ns-out1 node main.ts` and a second run to
  `/tmp/ns-out2`: both succeed; `diff -r` shows the two output trees are
  byte-identical (deterministic). dossier.json is 556,609 bytes (cap 1.5 MiB).
- app/ totals 50,874 bytes across 6 files — far under the 993-file / 16 MiB
  gate caps; index.html is 1,583 bytes (cap 1 MiB).
- Screenshots: 4 JPEGs, each ≤ 256 KiB, long side ≤ 1280 px, short side
  ≥ 360 px (1280×800 ×3, 390×844 phone ×1) — inside the gate's limits.
- No external references: a scan of app/ finds no `http://`, `https://`,
  `url(`, `@import` or `fetch(` — everything the site loads is its own file.
- The site was served locally (`node serve.ts --port 8137`) and rendered in
  Brave via CDP; all six routes were exercised while taking the screenshots,
  and the province table's live count read "38 of 38 provinces · 280.9
  million people", confirming the interactive wiring runs.
