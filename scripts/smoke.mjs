// Smoke test against a running server: node scripts/smoke.mjs [baseUrl]
// Checks every sitemap URL plus noindex pages and redirects. Exits non-zero on failure.
const base = (process.argv[2] ?? "http://localhost:3000").replace(/\/$/, "");
const site = "https://thebaldogarza.com";
const failures = [];
const fail = (url, msg) => failures.push(`${url}: ${msg}`);

const sitemap = await (await fetch(`${base}/sitemap.xml`)).text();
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (urls.length < 41) fail("sitemap", `only ${urls.length} URLs`);

for (const loc of urls) {
  const path = loc.replace(site, "") || "/";
  const res = await fetch(base + path, { redirect: "manual" });
  if (res.status !== 200) { fail(path, `status ${res.status}`); continue; }
  const html = await res.text();
  const h1s = html.match(/<h1[\s>]/g) ?? [];
  if (h1s.length !== 1) fail(path, `${h1s.length} h1 elements`);
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  const expected = path === "/" ? `${site}/` : `${site}${path}`;
  if (canonical !== expected && !(path === "/" && canonical === site)) fail(path, `canonical ${canonical} != ${expected}`);
  if (/<meta name="robots" content="noindex/.test(html)) fail(path, "indexable page has noindex");
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1] ?? "";
  if (!title) fail(path, "missing title");
  const desc = html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "";
  if (desc.length < 100) fail(path, `short description (${desc.length})`);
  const og = html.match(/<meta property="og:image" content="([^"]+)"/)?.[1];
  if (!og) fail(path, "missing og:image");
  else {
    const ogRes = await fetch(og.replace(site, base));
    if (ogRes.status !== 200 || !(ogRes.headers.get("content-type") ?? "").includes("image/png")) fail(path, `og image ${ogRes.status}`);
  }
  if (!/<meta name="twitter:card" content="summary_large_image"/.test(html)) fail(path, "missing twitter card");
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(m[1]); } catch { fail(path, "invalid JSON-LD"); }
  }
  if (path !== "/" && !html.includes('"BreadcrumbList"') && !["/desk"].includes(path)) fail(path, "missing BreadcrumbList");
  const applyLinks = [...html.matchAll(/href="(\/apply[^"]*)"/g)].map((m) => m[1]);
  for (const a of applyLinks) if (a !== "/apply" && !/^\/apply\?src=[a-z0-9-]+$/.test(a.replace(/&amp;/g, "&"))) fail(path, `CTA without clean src: ${a}`);
  if (!["/apply", "/privacy", "/terms", "/desk"].includes(path) && applyLinks.filter((a) => a.includes("src=")).length < 1) fail(path, "no Leak Review CTA");
}

for (const path of ["/links", "/quiet-leads/guide", "/desk/thanks"]) {
  const html = await (await fetch(base + path)).text();
  if (!/<meta name="robots" content="noindex/.test(html)) fail(path, "should be noindex");
  if (urls.some((u) => u.endsWith(path))) fail(path, "noindex page in sitemap");
}

const redirects = { "/leak-check": "/apply", "/leak-review": "/apply", "/map": "/apply", "/audit": "/apply", "/opt": "/desk", "/guides/personal-branding-strategy": "/guides/founder-dependent-business" };
for (const [from, to] of Object.entries(redirects)) {
  const res = await fetch(`${base}${from}?src=test`, { redirect: "manual" });
  const loc = res.headers.get("location") ?? "";
  if (![301, 308].includes(res.status) || !loc.includes(to) || !loc.includes("src=test")) fail(from, `redirect ${res.status} -> ${loc}`);
}

for (const path of ["/robots.txt", "/llms.txt", "/og/home"]) {
  const res = await fetch(base + path);
  if (res.status !== 200) fail(path, `status ${res.status}`);
}
const notFound = await fetch(`${base}/this-does-not-exist`);
if (notFound.status !== 404) fail("/this-does-not-exist", `status ${notFound.status}`);

console.log(`Checked ${urls.length} sitemap URLs, 3 noindex pages, ${Object.keys(redirects).length} redirects.`);
if (failures.length) { console.error(failures.join("\n")); process.exit(1); }
console.log("All smoke checks passed.");
