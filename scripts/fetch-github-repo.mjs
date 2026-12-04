import fs from 'fs';
import path from 'path';

const GITHUB_TOKEN = process.env.GITHUB_TOKEN;
const REPO = 'Queen-s-High-Performance-Computing/2025-2026_teams_files';
const BRANCH = 'main';
const OUTPUT_DIR = 'src/data';
const OUTPUT_FILE = path.join(OUTPUT_DIR, 'github-repo-tree.json');
const PUBLIC_DIR = 'public/resources';

// Files to make publicly available (relative to repo root)
const PUBLIC_FILES = [
  '2025-2026/2025-2026/Fall/qhpc_frontenac_cluster_guide.pdf',
  'How to build a Raspberry Pi cluster.txt',
  '2025-2026/2025-2026/Fall/Masters Student Presentations/Intro_to_HPC_2025.pdf',
  '2025-2026/2025-2026/Fall/Masters Student Presentations/Intro_to_SSH_and_Slurm.pdf',
  '2025-2026/2025-2026/Winter/Winter Workshops/HPLInstallationWorkshop.docx',
  '2025-2026/2025-2026/Winter/Winter Workshops/ParallelProgrammingWorkshop.docx',
  '2025-2026/2025-2026/Winter/Winter Workshops/SlurmJobSchedulerWorkshop.docx',
  '2025-2026/2025-2026/Winter/PIClusterPlan.docx',
  '2025-2026/2025-2026/Fall/Masters Student Presentations/Intro_to_SCC.pdf',
  '2025-2026/2025-2026/Winter/Winter Workshops/ClusterAccessWorkshop.docx',
  '2025-2026/2025-2026/Fall/Sprint Presentations/OpenMP.pptx',
  '2025-2026/2025-2026/Fall/Sprint Presentations/HPC Energy Efficiency.pptx',
  '2025-2026/2025-2026/Fall/Masters Student Presentations/Intro_to_HPC_Software_2025.pdf',
  '2025-2026/2025-2026/Fall/Masters Student Presentations/HPC_Applications_Analysis_2025.pdf',
  '2025-2026/2025-2026/Winter/QHPCWinterSchedule.docx',
  '2025-2026/2025-2026/Winter/QHPCWinterSprintTopics.docx',
  '2025-2026/2025-2026/Winter/SpecialGuestPresentations/BrookeHendersonGradSchool.pdf',
  '2025-2026/2025-2026/Winter/SpecialGuestPresentations/BrookeHendersonWHPCCanada.pdf',
];

if (!GITHUB_TOKEN) {
  console.warn('⚠️  GITHUB_TOKEN not set — skipping GitHub repo fetch');
  process.exit(0);
}

async function fetchTree() {
  const url = `https://api.github.com/repos/${REPO}/git/trees/${BRANCH}?recursive=1`;
  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${GITHUB_TOKEN}`,
      Accept: 'application/vnd.github+json',
      'User-Agent': 'qhpc-research-build'
    }
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`GitHub API ${res.status}: ${err}`);
  }

  return res.json();
}

async function fetchFileContent(filePath) {
  const url = `https://api.github.com/repos/${REPO}/contents/${filePath}?ref=${BRANCH}`;
  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${GITHUB_TOKEN}`,
      Accept: 'application/vnd.github+json',
      'User-Agent': 'qhpc-research-build'
    }
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`GitHub API ${res.status} for ${filePath}: ${err}`);
  }

  const data = await res.json();
  if (data.type !== 'file' || !data.content) {
    throw new Error(`Not a file or no content: ${filePath}`);
  }

  return Buffer.from(data.content, 'base64');
}

function buildTree(flatTree) {
  const root = { name: '', path: '', type: 'tree', children: [] };
  const pathMap = { '': root };

  for (const item of flatTree.tree) {
    const parts = item.path.split('/');
    let currentPath = '';

    for (let i = 0; i < parts.length; i++) {
      const part = parts[i];
      currentPath = currentPath ? `${currentPath}/${part}` : part;
      const isLast = i === parts.length - 1;

      if (!pathMap[currentPath]) {
        const parentPath = currentPath.substring(0, currentPath.lastIndexOf('/')) || '';
        const parent = pathMap[parentPath] || root;
        const node = {
          name: part,
          path: currentPath,
          type: isLast ? item.type : 'tree',
          size: isLast && item.type === 'blob' ? item.size : undefined,
          sha: isLast && item.type === 'blob' ? item.sha : undefined,
          children: item.type === 'tree' ? [] : undefined
        };
        pathMap[currentPath] = node;
        if (parent.children) parent.children.push(node);
      }
    }
  }

  return root.children;
}

async function downloadPublicFiles() {
  console.log(`📥 Downloading ${PUBLIC_FILES.length} public files...`);
  fs.mkdirSync(PUBLIC_DIR, { recursive: true });

  let success = 0;
  let failed = 0;

  for (const filePath of PUBLIC_FILES) {
    try {
      const content = await fetchFileContent(filePath);
      const fileName = path.basename(filePath);
      const destPath = path.join(PUBLIC_DIR, fileName);
      fs.writeFileSync(destPath, content);
      console.log(`  ✅ ${fileName} (${content.length} bytes)`);
      success++;
    } catch (err) {
      console.error(`  ❌ ${filePath}: ${err.message}`);
      failed++;
    }
  }

  console.log(`📦 Public files: ${success} downloaded, ${failed} failed`);
}

async function main() {
  console.log(`📥 Fetching ${REPO}@${BRANCH}...`);
  const data = await fetchTree();
  const tree = buildTree(data);

  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  fs.writeFileSync(OUTPUT_FILE, JSON.stringify({ repo: REPO, branch: BRANCH, tree }, null, 2));
  console.log(`✅ Tree written to ${OUTPUT_FILE} (${data.tree.length} entries)`);

  await downloadPublicFiles();
}

main().catch(err => {
  console.warn('⚠️  GitHub fetch failed, using committed repo tree:', err.message);
  process.exit(0);
});