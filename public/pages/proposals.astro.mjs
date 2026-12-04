import { c as createComponent, r as renderComponent, a as renderTemplate, m as maybeRenderHead, b as addAttribute } from '../chunks/astro/server_Ckh6IN10.mjs';
import 'piccolore';
import 'html-escaper';
import { $ as $$Base } from '../chunks/Base_CmanNpU7.mjs';
export { renderers } from '../renderers.mjs';

const $$Proposals = createComponent(($$result, $$props, $$slots) => {
  const proposals = [
    { file: "proposal-7.html", title: "2026\u201327 Comprehensive Operating Plan", subtitle: "The complete operating plan for the year." },
    { file: "proposal-6.html", title: "Research & Project Handbook", subtitle: "Core research and project operations handbook." },
    { file: "proposal-4.html", title: "Research Handbook \xB7 Volume II \u2014 Advanced", subtitle: "Advanced & frontier research handbook." },
    { file: "proposal-5.html", title: "Zero-GPU / Single-Node Track", subtitle: "The CPU-only research track handbook." },
    { file: "proposal-3.html", title: "Leadership Playbook 2026\u201327", subtitle: "Getting a QHPC paper into CUCAI and QMIND next year." }
  ];
  return renderTemplate`${renderComponent($$result, "Base", $$Base, { "title": "QHPC Research \u2014 Proposals", "active": "proposals" }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="library-head"> <h1>Proposals</h1> <p>
Standalone self-contained documents — handbooks, operating plans, and the pitch.
</p> </div> <h2 class="section-label">Standalone Documents</h2> ${proposals.map((p) => renderTemplate`<div class="artifact-card"> <h3>${p.title}</h3> <p>${p.subtitle}</p> <div class="artifact-links"> <a${addAttribute(`/proposals/${p.file}`, "href")} target="_blank" rel="noopener">Open document →</a> </div> </div>`)}` })}`;
}, "C:/Users/Johnnie/Documents/August_2_2026_QHPC_Research_topics/site/src/pages/proposals.astro", void 0);

const $$file = "C:/Users/Johnnie/Documents/August_2_2026_QHPC_Research_topics/site/src/pages/proposals.astro";
const $$url = "/proposals";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Proposals,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
