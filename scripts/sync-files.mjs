// sync-files.mjs
// Mirrors the ENTIRE research directory tree into public/files/, preserving
// structure, and writes data/files-index.json describing every file.
// Only the site project itself (site/) is excluded to avoid recursion.
import { readdirSync, readFileSync, writeFileSync, mkdirSync, copyFileSync, statSync, existsSync, rmSync } from 'node:fs';
import { join, relative, extname } from 'node:path';

const ROOT = process.env.QHPC_RESEARCH_ROOT || 'C:/Users/Johnnie/Documents/August_2_2026_QHPC_Research_topics';
const SITE = join(import.meta.dirname, '..');
const FILES_DIR = join(SITE, 'public', 'files');
const EXCLUDE_DIRS = new Set(['site', '.git', 'node_modules', 'dist', '.astro', '.tmp']);

if (!existsSync(ROOT)) {
  console.log(`Research root not found at ${ROOT}; using committed public/files/ (no re-sync).`);
  process.exit(0);
}

function walk(dir, base) {
  const out = [];
  for (const entry of readdirSync(dir)) {
    if (EXCLUDE_DIRS.has(entry)) continue;
    const full = join(dir, entry);
    const rel = relative(base, full).replace(/\\/g, '/');
    const st = statSync(full);
    if (st.isDirectory()) {
      out.push({ type: 'dir', path: rel + '/', name: entry });
      out.push(...walk(full, base));
    } else {
      out.push({ type: 'file', path: rel, name: entry, size: st.size, ext: extname(entry).toLowerCase() });
    }
  }
  return out;
}

const entries = walk(ROOT, ROOT);
const files = entries.filter((e) => e.type === 'file');
const dirs = entries.filter((e) => e.type === 'dir');

// Copy files preserving structure.
let copied = 0;
for (const f of files) {
  const src = join(ROOT, f.path);
  const dst = join(FILES_DIR, f.path);
  mkdirSync(join(FILES_DIR, dirname(f.path)), { recursive: true });
  copyFileSync(src, dst);
  copied++;
}

// Delete stale files that no longer exist in the source tree (orphans).
let removed = 0;
function cleanStale(dir) {
  let entriesLocal;
  try { entriesLocal = readdirSync(dir); } catch { return; }
  for (const entry of entriesLocal) {
    const full = join(dir, entry);
    const rel = relative(FILES_DIR, full).replace(/\\/g, '/');
    const st = statSync(full);
    if (st.isDirectory()) {
      cleanStale(full);
      try { if (readdirSync(full).length === 0) { rmSync(full, { recursive: true, force: true }); removed++; } } catch { }
    } else {
      const exists = files.some((f) => f.path === rel);
      if (!exists) { rmSync(full, { force: true }); removed++; }
    }
  }
}
cleanStale(FILES_DIR);

writeFileSync(join(SITE, 'data', 'files-index.json'), JSON.stringify({ files, dirs }, null, 2), 'utf8');
console.log(`Mirrored ${copied} files, ${dirs.length} directories into public/files/ (removed ${removed} stale)`);

function dirname(p) {
  const i = p.lastIndexOf('/');
  return i === -1 ? '' : p.slice(0, i);
}
