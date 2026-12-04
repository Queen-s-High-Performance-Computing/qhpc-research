import { c as createComponent, r as renderComponent, d as renderScript, a as renderTemplate, m as maybeRenderHead } from '../chunks/astro/server_Ckh6IN10.mjs';
import 'piccolore';
import 'html-escaper';
import { $ as $$Base } from '../chunks/Base_CmanNpU7.mjs';
/* empty css                                      */
export { renderers } from '../renderers.mjs';

const $$Repository = createComponent(async ($$result, $$props, $$slots) => {
  let repoTree = { repo: "", branch: "", tree: [] };
  try {
    repoTree = await import('../chunks/github-repo-tree_BGVU7p4c.mjs');
  } catch {
  }
  return renderTemplate`${renderComponent($$result, "Layout", $$Base, { "title": "Repository Browser \u2014 QHPC Research", "data-astro-cid-retqrnc5": true }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<main class="container" data-astro-cid-retqrnc5> <header class="page-header" data-astro-cid-retqrnc5> <h1 data-astro-cid-retqrnc5>Repository Browser</h1> <p class="subtitle" data-astro-cid-retqrnc5> <code data-astro-cid-retqrnc5>Queen-s-High-Performance-Computing/2025-2026_teams_files</code> @ <code data-astro-cid-retqrnc5>main</code> <span class="badge private" data-astro-cid-retqrnc5>Private</span> </p> <p class="note" data-astro-cid-retqrnc5>
Fetched at build time via GitHub API. Links require repository access.
</p> </header> <div class="tree-wrapper" data-astro-cid-retqrnc5> ${renderComponent($$result2, "TreeView", TreeView, { "tree": repoTree.tree, "data-astro-cid-retqrnc5": true })} </div>  </main> ` })} ${renderScript($$result, "C:/Users/Johnnie/Documents/August_2_2026_QHPC_Research_topics/site/src/pages/repository.astro?astro&type=script&index=0&lang.ts")}`;
}, "C:/Users/Johnnie/Documents/August_2_2026_QHPC_Research_topics/site/src/pages/repository.astro", void 0);

const $$file = "C:/Users/Johnnie/Documents/August_2_2026_QHPC_Research_topics/site/src/pages/repository.astro";
const $$url = "/repository";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Repository,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
