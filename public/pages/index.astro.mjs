import { c as createComponent, r as renderComponent, a as renderTemplate, m as maybeRenderHead } from '../chunks/astro/server_Ckh6IN10.mjs';
import 'piccolore';
import 'html-escaper';
import { $ as $$Base } from '../chunks/Base_CmanNpU7.mjs';
export { renderers } from '../renderers.mjs';

const $$Index = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "Base", $$Base, { "title": "QHPC Research \u2014 Proposals", "active": "proposals" }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<section class="hero"> <p class="eyebrow">QHPC Research Proposals</p> <h1>Five standalone research proposals</h1> <p class="lede">
Handbooks, operating plans, and the publication workflow — self-contained and ready to read.
</p> <p class="lede" style="font-size: 0.875rem; color: var(--muted);">
Last updated: 2026-08-10
</p> </section> <h2 class="section-label">Proposals</h2> <p>
Five standalone, self-contained documents — handbooks, operating plans, and the pitch.
<a href="/proposals/">View all proposals →</a> </p> ` })}`;
}, "C:/Users/Johnnie/Documents/August_2_2026_QHPC_Research_topics/site/src/pages/index.astro", void 0);

const $$file = "C:/Users/Johnnie/Documents/August_2_2026_QHPC_Research_topics/site/src/pages/index.astro";
const $$url = "";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
