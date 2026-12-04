import '@astrojs/internal-helpers/path';
import '@astrojs/internal-helpers/remote';
import 'piccolore';
import 'html-escaper';
import 'clsx';
import { N as NOOP_MIDDLEWARE_HEADER, h as decodeKey } from './chunks/astro/server_Ckh6IN10.mjs';
import 'es-module-lexer';

const NOOP_MIDDLEWARE_FN = async (_ctx, next) => {
  const response = await next();
  response.headers.set(NOOP_MIDDLEWARE_HEADER, "true");
  return response;
};

const codeToStatusMap = {
  // Implemented from IANA HTTP Status Code Registry
  // https://www.iana.org/assignments/http-status-codes/http-status-codes.xhtml
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  PAYMENT_REQUIRED: 402,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  METHOD_NOT_ALLOWED: 405,
  NOT_ACCEPTABLE: 406,
  PROXY_AUTHENTICATION_REQUIRED: 407,
  REQUEST_TIMEOUT: 408,
  CONFLICT: 409,
  GONE: 410,
  LENGTH_REQUIRED: 411,
  PRECONDITION_FAILED: 412,
  CONTENT_TOO_LARGE: 413,
  URI_TOO_LONG: 414,
  UNSUPPORTED_MEDIA_TYPE: 415,
  RANGE_NOT_SATISFIABLE: 416,
  EXPECTATION_FAILED: 417,
  MISDIRECTED_REQUEST: 421,
  UNPROCESSABLE_CONTENT: 422,
  LOCKED: 423,
  FAILED_DEPENDENCY: 424,
  TOO_EARLY: 425,
  UPGRADE_REQUIRED: 426,
  PRECONDITION_REQUIRED: 428,
  TOO_MANY_REQUESTS: 429,
  REQUEST_HEADER_FIELDS_TOO_LARGE: 431,
  UNAVAILABLE_FOR_LEGAL_REASONS: 451,
  INTERNAL_SERVER_ERROR: 500,
  NOT_IMPLEMENTED: 501,
  BAD_GATEWAY: 502,
  SERVICE_UNAVAILABLE: 503,
  GATEWAY_TIMEOUT: 504,
  HTTP_VERSION_NOT_SUPPORTED: 505,
  VARIANT_ALSO_NEGOTIATES: 506,
  INSUFFICIENT_STORAGE: 507,
  LOOP_DETECTED: 508,
  NETWORK_AUTHENTICATION_REQUIRED: 511
};
Object.entries(codeToStatusMap).reduce(
  // reverse the key-value pairs
  (acc, [key, value]) => ({ ...acc, [value]: key }),
  {}
);

function sanitizeParams(params) {
  return Object.fromEntries(
    Object.entries(params).map(([key, value]) => {
      if (typeof value === "string") {
        return [key, value.normalize().replace(/#/g, "%23").replace(/\?/g, "%3F")];
      }
      return [key, value];
    })
  );
}
function getParameter(part, params) {
  if (part.spread) {
    return params[part.content.slice(3)] || "";
  }
  if (part.dynamic) {
    if (!params[part.content]) {
      throw new TypeError(`Missing parameter: ${part.content}`);
    }
    return params[part.content];
  }
  return part.content.normalize().replace(/\?/g, "%3F").replace(/#/g, "%23").replace(/%5B/g, "[").replace(/%5D/g, "]");
}
function getSegment(segment, params) {
  const segmentPath = segment.map((part) => getParameter(part, params)).join("");
  return segmentPath ? "/" + segmentPath : "";
}
function getRouteGenerator(segments, addTrailingSlash) {
  return (params) => {
    const sanitizedParams = sanitizeParams(params);
    let trailing = "";
    if (addTrailingSlash === "always" && segments.length) {
      trailing = "/";
    }
    const path = segments.map((segment) => getSegment(segment, sanitizedParams)).join("") + trailing;
    return path || "/";
  };
}

function deserializeRouteData(rawRouteData) {
  return {
    route: rawRouteData.route,
    type: rawRouteData.type,
    pattern: new RegExp(rawRouteData.pattern),
    params: rawRouteData.params,
    component: rawRouteData.component,
    generate: getRouteGenerator(rawRouteData.segments, rawRouteData._meta.trailingSlash),
    pathname: rawRouteData.pathname || void 0,
    segments: rawRouteData.segments,
    prerender: rawRouteData.prerender,
    redirect: rawRouteData.redirect,
    redirectRoute: rawRouteData.redirectRoute ? deserializeRouteData(rawRouteData.redirectRoute) : void 0,
    fallbackRoutes: rawRouteData.fallbackRoutes.map((fallback) => {
      return deserializeRouteData(fallback);
    }),
    isIndex: rawRouteData.isIndex,
    origin: rawRouteData.origin
  };
}

function deserializeManifest(serializedManifest) {
  const routes = [];
  for (const serializedRoute of serializedManifest.routes) {
    routes.push({
      ...serializedRoute,
      routeData: deserializeRouteData(serializedRoute.routeData)
    });
    const route = serializedRoute;
    route.routeData = deserializeRouteData(serializedRoute.routeData);
  }
  const assets = new Set(serializedManifest.assets);
  const componentMetadata = new Map(serializedManifest.componentMetadata);
  const inlinedScripts = new Map(serializedManifest.inlinedScripts);
  const clientDirectives = new Map(serializedManifest.clientDirectives);
  const serverIslandNameMap = new Map(serializedManifest.serverIslandNameMap);
  const key = decodeKey(serializedManifest.key);
  return {
    // in case user middleware exists, this no-op middleware will be reassigned (see plugin-ssr.ts)
    middleware() {
      return { onRequest: NOOP_MIDDLEWARE_FN };
    },
    ...serializedManifest,
    assets,
    componentMetadata,
    inlinedScripts,
    clientDirectives,
    routes,
    serverIslandNameMap,
    key
  };
}

const manifest = deserializeManifest({"hrefRoot":"file:///C:/Users/Johnnie/Documents/August_2_2026_QHPC_Research_topics/site/","cacheDir":"file:///C:/Users/Johnnie/Documents/August_2_2026_QHPC_Research_topics/site/node_modules/.astro/","outDir":"file:///C:/Users/Johnnie/Documents/August_2_2026_QHPC_Research_topics/site/dist/","srcDir":"file:///C:/Users/Johnnie/Documents/August_2_2026_QHPC_Research_topics/site/src/","publicDir":"file:///C:/Users/Johnnie/Documents/August_2_2026_QHPC_Research_topics/site/public/","buildClientDir":"file:///C:/Users/Johnnie/Documents/August_2_2026_QHPC_Research_topics/site/dist/client/","buildServerDir":"file:///C:/Users/Johnnie/Documents/August_2_2026_QHPC_Research_topics/site/dist/server/","adapterName":"","routes":[{"file":"file:///C:/Users/Johnnie/Documents/August_2_2026_QHPC_Research_topics/site/dist/proposals/index.html","links":[],"scripts":[],"styles":[{"type":"external","src":"/_astro/index.BHf_PtYj.css"}],"routeData":{"route":"/proposals","isIndex":false,"type":"page","pattern":"^\\/proposals\\/?$","segments":[[{"content":"proposals","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/proposals.astro","pathname":"/proposals","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"file:///C:/Users/Johnnie/Documents/August_2_2026_QHPC_Research_topics/site/dist/repository/index.html","links":[],"scripts":[],"styles":[{"type":"external","src":"/_astro/index.BHf_PtYj.css"},{"type":"inline","content":".page-header[data-astro-cid-retqrnc5]{margin-bottom:2rem}.subtitle[data-astro-cid-retqrnc5]{color:var(--muted);font-size:.95rem;margin-top:.5rem}.badge[data-astro-cid-retqrnc5]{display:inline-block;padding:.15rem .5rem;border-radius:9999px;font-size:.7rem;font-weight:600;text-transform:uppercase;letter-spacing:.05em;margin-left:.75rem}.badge[data-astro-cid-retqrnc5].private{background:var(--accent-bg);color:var(--accent);border:1px solid var(--accent-border)}.note[data-astro-cid-retqrnc5]{margin-top:1rem;font-size:.85rem;color:var(--muted)}.tree-wrapper[data-astro-cid-retqrnc5]{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:.875rem;line-height:1.6}.tree-node[data-astro-cid-retqrnc5]{display:flex;align-items:center;gap:.5rem;padding:.15rem 0}.tree-node[data-astro-cid-retqrnc5].tree>.tree-children[data-astro-cid-retqrnc5]{margin-left:1.5rem;border-left:1px solid var(--border);padding-left:.75rem}.tree-icon[data-astro-cid-retqrnc5]{width:1.25rem;text-align:center;color:var(--muted)}.tree-name[data-astro-cid-retqrnc5]{flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tree-name[data-astro-cid-retqrnc5] a[data-astro-cid-retqrnc5]{color:var(--fg);text-decoration:none}.tree-name[data-astro-cid-retqrnc5] a[data-astro-cid-retqrnc5]:hover{text-decoration:underline;color:var(--accent)}.tree-size[data-astro-cid-retqrnc5]{color:var(--muted);font-size:.75rem;white-space:nowrap}.tree-toggle[data-astro-cid-retqrnc5]{background:none;border:none;cursor:pointer;color:var(--muted);padding:.1rem .3rem;border-radius:.25rem;font-size:.75rem;line-height:1}.tree-toggle[data-astro-cid-retqrnc5]:hover{background:var(--accent-bg);color:var(--accent)}.tree-toggle[data-astro-cid-retqrnc5]:focus-visible{outline:2px solid var(--accent);outline-offset:2px}.collapsed[data-astro-cid-retqrnc5]>.tree-children[data-astro-cid-retqrnc5]{display:none}\n"}],"routeData":{"route":"/repository","isIndex":false,"type":"page","pattern":"^\\/repository\\/?$","segments":[[{"content":"repository","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/repository.astro","pathname":"/repository","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"file:///C:/Users/Johnnie/Documents/August_2_2026_QHPC_Research_topics/site/dist/index.html","links":[],"scripts":[],"styles":[{"type":"external","src":"/_astro/index.BHf_PtYj.css"}],"routeData":{"route":"/","isIndex":true,"type":"page","pattern":"^\\/$","segments":[],"params":[],"component":"src/pages/index.astro","pathname":"/","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}}],"site":"https://qhpc-research.vercel.app","base":"/","trailingSlash":"ignore","compressHTML":true,"componentMetadata":[["C:/Users/Johnnie/Documents/August_2_2026_QHPC_Research_topics/site/src/pages/index.astro",{"propagation":"none","containsHead":true}],["C:/Users/Johnnie/Documents/August_2_2026_QHPC_Research_topics/site/src/pages/proposals.astro",{"propagation":"none","containsHead":true}],["C:/Users/Johnnie/Documents/August_2_2026_QHPC_Research_topics/site/src/pages/repository.astro",{"propagation":"none","containsHead":true}]],"renderers":[],"clientDirectives":[["idle","(()=>{var l=(n,t)=>{let i=async()=>{await(await n())()},e=typeof t.value==\"object\"?t.value:void 0,s={timeout:e==null?void 0:e.timeout};\"requestIdleCallback\"in window?window.requestIdleCallback(i,s):setTimeout(i,s.timeout||200)};(self.Astro||(self.Astro={})).idle=l;window.dispatchEvent(new Event(\"astro:idle\"));})();"],["load","(()=>{var e=async t=>{await(await t())()};(self.Astro||(self.Astro={})).load=e;window.dispatchEvent(new Event(\"astro:load\"));})();"],["media","(()=>{var n=(a,t)=>{let i=async()=>{await(await a())()};if(t.value){let e=matchMedia(t.value);e.matches?i():e.addEventListener(\"change\",i,{once:!0})}};(self.Astro||(self.Astro={})).media=n;window.dispatchEvent(new Event(\"astro:media\"));})();"],["only","(()=>{var e=async t=>{await(await t())()};(self.Astro||(self.Astro={})).only=e;window.dispatchEvent(new Event(\"astro:only\"));})();"],["visible","(()=>{var a=(s,i,o)=>{let r=async()=>{await(await s())()},t=typeof i.value==\"object\"?i.value:void 0,c={rootMargin:t==null?void 0:t.rootMargin},n=new IntersectionObserver(e=>{for(let l of e)if(l.isIntersecting){n.disconnect(),r();break}},c);for(let e of o.children)n.observe(e)};(self.Astro||(self.Astro={})).visible=a;window.dispatchEvent(new Event(\"astro:visible\"));})();"]],"entryModules":{"\u0000@astro-page:src/pages/index@_@astro":"pages/index.astro.mjs","\u0000@astro-page:src/pages/proposals@_@astro":"pages/proposals.astro.mjs","\u0000@astro-page:src/pages/repository@_@astro":"pages/repository.astro.mjs","\u0000@astro-renderers":"renderers.mjs","\u0000noop-middleware":"_noop-middleware.mjs","\u0000virtual:astro:actions/noop-entrypoint":"noop-entrypoint.mjs","\u0000@astrojs-manifest":"manifest_NdJF4qoG.mjs","C:/Users/Johnnie/Documents/August_2_2026_QHPC_Research_topics/site/src/data/github-repo-tree.json":"chunks/github-repo-tree_BGVU7p4c.mjs","C:/Users/Johnnie/Documents/August_2_2026_QHPC_Research_topics/site/src/pages/repository.astro?astro&type=script&index=0&lang.ts":"_astro/repository.astro_astro_type_script_index_0_lang.CGT8X14Y.js","astro:scripts/before-hydration.js":""},"inlinedScripts":[["C:/Users/Johnnie/Documents/August_2_2026_QHPC_Research_topics/site/src/pages/repository.astro?astro&type=script&index=0&lang.ts","function d(n){return n<1024?`${n} B`:n<1024*1024?`${(n/1024).toFixed(1)} KB`:`${(n/(1024*1024)).toFixed(1)} MB`}class h extends HTMLElement{constructor(){super(),this.attachShadow({mode:\"open\"})}connectedCallback(){const t=JSON.parse(this.getAttribute(\"data-tree\")||\"[]\");this.render(t),this.addEventListeners()}render(t,e=0){this.shadowRoot.innerHTML=`\n        <style>\n          .tree-node { display: flex; align-items: center; gap: 0.5rem; padding: 0.15rem 0; }\n          .tree-node.tree > .tree-children { margin-left: 1.5rem; border-left: 1px solid var(--border, #e5e5e5); padding-left: 0.75rem; }\n          .tree-icon { width: 1.25rem; text-align: center; color: var(--muted, #888); }\n          .tree-name { flex: 1; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n          .tree-name a { color: var(--fg, #111); text-decoration: none; }\n          .tree-name a:hover { text-decoration: underline; color: var(--accent, #0066cc); }\n          .tree-size { color: var(--muted, #888); font-size: 0.75rem; white-space: nowrap; }\n          .tree-toggle { background: none; border: none; cursor: pointer; color: var(--muted, #888); padding: 0.1rem 0.3rem; border-radius: 0.25rem; font-size: 0.75rem; line-height: 1; }\n          .tree-toggle:hover { background: var(--accent-bg, #f0f0f0); color: var(--accent, #0066cc); }\n          .collapsed > .tree-children { display: none; }\n        </style>\n        <div class=\"tree-root\">${this.renderNodes(t)}</div>\n      `}renderNodes(t){return t.map(e=>{const r=e.type===\"tree\",a=r&&e.children&&e.children.length>0,o=r?\"📁\":\"📄\",s=e.size?`<span class=\"tree-size\">(${d(e.size)})</span>`:\"\",i=`https://github.com/Queen-s-High-Performance-Computing/2025-2026_teams_files/blob/main/${e.path}`,l=a?`<div class=\"tree-children\">${this.renderNodes(e.children)}</div>`:\"\",c=a?'<button class=\"tree-toggle\" aria-expanded=\"true\" aria-label=\"Toggle folder\">▼</button>':'<span class=\"tree-toggle\" style=\"visibility:hidden\">▼</span>';return`\n          <div class=\"tree-node ${r?\"tree\":\"\"}\" data-path=\"${e.path}\">\n            <span class=\"tree-icon\">${o}</span>\n            ${c}\n            <span class=\"tree-name\"><a href=\"${i}\" target=\"_blank\" rel=\"noopener\">${e.name}</a></span>\n            ${s}\n            ${l}\n          </div>\n        `}).join(\"\")}addEventListeners(){this.shadowRoot.querySelectorAll(\".tree-toggle\").forEach(t=>{t.addEventListener(\"click\",e=>{const r=e.target.closest(\".tree-node\");if(r){r.classList.toggle(\"collapsed\");const a=!r.classList.contains(\"collapsed\");e.target.setAttribute(\"aria-expanded\",a),e.target.textContent=a?\"▼\":\"▶\"}})})}}customElements.define(\"tree-view\",h);"]],"assets":["/file:///C:/Users/Johnnie/Documents/August_2_2026_QHPC_Research_topics/site/dist/proposals/index.html","/file:///C:/Users/Johnnie/Documents/August_2_2026_QHPC_Research_topics/site/dist/repository/index.html","/file:///C:/Users/Johnnie/Documents/August_2_2026_QHPC_Research_topics/site/dist/index.html"],"buildFormat":"directory","checkOrigin":false,"allowedDomains":[],"actionBodySizeLimit":1048576,"serverIslandNameMap":[],"key":"jpLe1Ch/xl9joYw8BPF3shuB4NNZg24r+JdTkmxI5Jc="});
if (manifest.sessionConfig) manifest.sessionConfig.driverModule = null;

export { manifest };
