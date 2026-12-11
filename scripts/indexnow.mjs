// Submit every sitemap URL to IndexNow (Bing, Yandex, Seznam, Naver). Run after a production deploy:
//   node scripts/indexnow.mjs [https://thebaldogarza.com]
// Google does not use IndexNow; submit the sitemap in Search Console for Google.
const KEY = "82d9648f055905bf764efd39dbe792e7"; // served at /82d9648f055905bf764efd39dbe792e7.txt (public/)
const site = (process.argv[2] ?? "https://thebaldogarza.com").replace(/\/$/, "");
const host = new URL(site).host;
const xml = await (await fetch(`${site}/sitemap.xml`)).text();
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host, key: KEY, keyLocation: `${site}/${KEY}.txt`, urlList }),
});
console.log(`IndexNow: submitted ${urlList.length} URLs, status ${res.status}`);
if (res.status >= 400) process.exit(1);
