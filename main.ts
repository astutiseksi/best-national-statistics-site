// Nusantara in Numbers — hand-in program for the make.fun bounty
// "best-national-statistics-site-20261126-0539" (Node 22, standard library only).
//
// The site itself is the app/ folder next to this file: plain static files
// (index.html, style.css and ES modules) that any static server can serve and
// that load nothing over the network. This program's only job is the hand-in:
// copy app/ and screenshots/ into the output directory and write dossier.json
// there with buildDossier from vendor/makefun-frontend.ts. That vendor file is
// the kit's own copy and must stay byte-identical, because the scorer rebuilds
// the dossier with its copy and compares the two byte for byte.
//
// Run it outside the grader like this:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// MAKEFUN_OUTPUT_DIR stands in for /output, the grader's writable directory.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
cpSync(join(repoRoot, 'app'), join(outputDir, 'app'), { recursive: true });

const shotsTarget = join(outputDir, 'screenshots');
mkdirSync(shotsTarget, { recursive: true });
const shotsSource = join(repoRoot, 'screenshots');
if (existsSync(shotsSource)) {
  cpSync(shotsSource, shotsTarget, { recursive: true });
}

// The caps below mirror the scorer's gate, so an entry the scorer would
// refuse is refused here first: at most 4 screenshots of 256 KiB each, at
// most 993 files and directories inside app/, at most 16 MiB of app files,
// and the dossier text capped at 160 KiB.
const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outputDir, 'dossier.json'), dossier);

// A one-line receipt on stdout makes local runs easy to eyeball: the grader
// ignores it, and the bytes written above are the same on every run.
console.log(`Handed in: app/ + screenshots/ copied to ${outputDir}, dossier.json written (${dossier.length} bytes).`);
