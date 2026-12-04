// sync-content.mjs
// Copies research markdown docs into the Astro content collection (adding
// frontmatter derived from filename + first H1) and copies manuscripts and
// HTML artifacts into public/. Source files in the research root are never
// modified.
import { readdirSync, readFileSync, writeFileSync, mkdirSync, copyFileSync, statSync, existsSync, rmSync } from 'node:fs';
import { join, basename, extname } from 'node:path';

const ROOT = process.env.QHPC_RESEARCH_ROOT || 'C:/Users/Johnnie/Documents/August_2_2026_QHPC_Research_topics';
const SITE = join(import.meta.dirname, '..');
const DOCS_DIR = join(SITE, 'src', 'content', 'docs');
const ART_DIR = join(SITE, 'public', 'artifacts');
const MS_DIR = join(SITE, 'public', 'manuscripts');

if (!existsSync(ROOT)) {
  console.log(`Research root not found at ${ROOT}; using committed content (no re-sync).`);
  process.exit(0);
}

for (const d of [DOCS_DIR, ART_DIR, MS_DIR]) mkdirSync(d, { recursive: true });

const PHASE_RE = /phase(\d)([ab])?/;

function prettyName(name) {
  return name
    .replace(/^tcpu\d-/, '')
    .replace(/^t-cpu\d-/, '')
    .replace(/^phase\d[ab]?-/, '')
    .replace(/-/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function classify(slug) {
  if (slug.startsWith('tcpu1')) return { track: 'T-CPU1', group: 'tracks' };
  if (slug.startsWith('tcpu3')) return { track: 'T-CPU3', group: 'tracks' };
  if (slug.startsWith('tcpu4')) return { track: 'T-CPU4', group: 'tracks' };
  if (slug.startsWith('t-cpu2') || slug.startsWith('phase') || slug.startsWith('external-review')) return { track: 'T-CPU2', group: 'tracks' };
  if (slug.includes('curriculum') || slug.includes('publication-pathways') || slug.includes('four-topic')) return { track: null, group: 'handbooks' };
  if (slug.includes('citation') || slug.includes('bibliography') || slug.includes('reference-corpus') || slug.includes('measurement-execution-plan')) return { track: null, group: 'infrastructure' };
  if (slug.includes('portfolio') || slug.includes('project-status') || slug.includes('project_status')) return { track: null, group: 'about' };
  return { track: null, group: 'other' };
}

function phaseFromName(name) {
  const m = name.match(PHASE_RE);
  if (!m) return 99;
  return parseInt(m[1], 10) * 10 + (m[2] === 'a' ? 1 : m[2] === 'b' ? 2 : 0);
}

const files = readdirSync(ROOT).filter((f) => f.endsWith('.md'));
const index = [];

for (const f of files) {
  const raw = readFileSync(join(ROOT, f), 'utf8');
  const slug = f.replace(/\.md$/, '').toLowerCase();

  // First non-empty line: H1 title if present, else filename-derived title.
  const lines = raw.split(/\r?\n/);
  const firstLine = lines.find((l) => l.trim().length > 0) || '';
  let title = '';
  if (firstLine.startsWith('# ')) {
    title = firstLine.replace(/^#\s+/, '').trim();
  } else if (firstLine.startsWith('#')) {
    title = firstLine.replace(/^#+\s+/, '').trim();
  } else {
    title = prettyName(f.replace(/\.md$/, ''));
  }

  const { track, group } = classify(slug);
  const phase = phaseFromName(f);
  const body = lines.filter((l, i) => !(i === 0 && l.startsWith('# '))).join('\n').trimStart();

  const fm = [
    '---',
    `title: "${title.replace(/"/g, '\\"')}"`,
    `slug: "${slug}"`,
    track ? `track: "${track}"` : 'track: null',
    `group: "${group}"`,
    `phase: ${phase}`,
    '---',
    '',
  ].join('\n');

  writeFileSync(join(DOCS_DIR, `${slug}.md`), fm + body, 'utf8');
  index.push({ slug, title, track, group, phase, file: f });
}

// Copy manuscripts (pdf/docx/tex/bib) into public/manuscripts/, grouped per track.
for (const f of readdirSync(ROOT)) {
  const ext = extname(f).toLowerCase();
  if (!['.pdf', '.docx', '.tex', '.bib'].includes(ext)) continue;
  copyFileSync(join(ROOT, f), join(MS_DIR, f));
}

// Copy HTML artifacts into public/artifacts/.
for (const f of readdirSync(ROOT).filter((x) => x.endsWith('.html'))) {
  copyFileSync(join(ROOT, f), join(ART_DIR, f));
}

// Delete stale generated files no longer present in ROOT (orphans from renames/removals).
for (const [dir, valid] of [
  [DOCS_DIR, new Set(files.map((f) => f.replace(/\.md$/, '').toLowerCase() + '.md'))],
  [ART_DIR, new Set(readdirSync(ROOT).filter((x) => x.endsWith('.html')))],
  [MS_DIR, new Set(readdirSync(ROOT).filter((f) => ['.pdf', '.docx', '.tex', '.bib'].includes(extname(f).toLowerCase())))],
]) {
  for (const f of readdirSync(dir)) {
    if (!valid.has(f)) rmSync(join(dir, f), { force: true });
  }
}

writeFileSync(join(SITE, 'data', 'docs-index.json'), JSON.stringify(index, null, 2), 'utf8');
console.log(`Synced ${index.length} markdown docs, ${readdirSync(MS_DIR).length} manuscript files, ${readdirSync(ART_DIR).length} artifacts.`);
