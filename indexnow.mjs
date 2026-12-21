// Tell Bing, Yandex, Seznam and Naver that the site changed (IndexNow).
// Run AFTER the site is live on GitHub Pages:  node indexnow.mjs
import { site } from "./content.mjs";

const host = new URL(site.url).host;
const body = {
  host,
  key: site.indexNowKey,
  keyLocation: `${site.url}${site.indexNowKey}.txt`,
  urlList: [site.url, `${site.url}ru/`],
};
const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify(body),
});
console.log(res.status === 200 || res.status === 202 ? `✓ IndexNow accepted (${res.status})` : `✗ IndexNow answered ${res.status}: ${await res.text()}`);
