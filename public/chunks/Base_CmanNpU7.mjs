import { e as createAstro, c as createComponent, b as addAttribute, f as renderHead, a as renderTemplate, g as renderSlot } from './astro/server_Ckh6IN10.mjs';
import 'piccolore';
import 'html-escaper';
import 'clsx';
/* empty css                         */

const $$Astro = createAstro("https://qhpc-research.vercel.app");
const $$Base = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Base;
  const { title, description = "QHPC Research \u2014 Proposals.", active = "" } = Astro2.props;
  const navItems = [
    { href: "/proposals/", label: "Proposals", key: "proposals" },
    { href: "/repository/", label: "Repository", key: "repository" }
  ];
  return renderTemplate`<html lang="en"> <head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="generator"${addAttribute(Astro2.generator, "content")}><meta name="description"${addAttribute(description, "content")}><title>${title}</title>${renderHead()}</head> <body> <header class="site-header"> <div class="header-inner"> <a class="brand" href="/proposals/">QHPC<em>Research</em></a> <nav class="nav" aria-label="Main"> ${navItems.map((item) => renderTemplate`<a${addAttribute(item.href, "href")}${addAttribute(active === item.key ? "page" : void 0, "aria-current")}>${item.label}</a>`)} </nav> </div> </header> <main class="site-main"> ${renderSlot($$result, $$slots["default"])} </main> <footer class="site-footer"> <div class="footer-inner"> <span>QHPC Research — Proposals.</span> <span>Queen's University · Kingston, ON</span> </div> </footer> </body></html>`;
}, "C:/Users/Johnnie/Documents/August_2_2026_QHPC_Research_topics/site/src/layouts/Base.astro", void 0);

export { $$Base as $ };
