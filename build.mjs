// Generates static, SEO-friendly pages from content.mjs
//   node build.mjs
// Output: index.html (EN), ru/index.html (RU), 404.html, sitemap.xml, robots.txt, assets/favicon.svg

import { writeFileSync, mkdirSync, readFileSync, existsSync } from "node:fs";
import { site, ui } from "./content.mjs";

const LANGS = ["en", "ru"];
const PATHS = { en: "", ru: "ru/" };
const now = new Date();
const today = now.toISOString().slice(0, 10);
const SIZES = JSON.parse(readFileSync("assets/shots/sizes.json", "utf8"));

const esc = (s = "") =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const t = (obj, lang) => (obj && typeof obj === "object" && !Array.isArray(obj) ? obj[lang] ?? obj.en : obj);
const abs = (lang) => site.url + PATHS[lang];

function age() {
  const b = new Date(site.birthDate);
  let a = now.getFullYear() - b.getFullYear();
  if (now.getMonth() < b.getMonth() || (now.getMonth() === b.getMonth() && now.getDate() < b.getDate())) a--;
  return a;
}
function ruPlural(n, one, few, many) {
  const m10 = n % 10, m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return one;
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
  return many;
}

// ── Icons ──
const I = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const brand = (name) => {
  const f = `src/icons/${name}.svg`;
  if (!existsSync(f)) return "";
  const d = readFileSync(f, "utf8").match(/ d="([^"]+)"/)[1];
  return `<svg class="brand" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
};
const icons = {
  chevron: I(`<path d="m9 6 6 6-6 6"/>`),
  lock: I(`<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>`),
  email: I(`<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/>`),
  donationalerts: I(`<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/>`),
  telegram: brand("telegram"),
  discord: brand("discord"),
  github: brand("github"),
  boosty: brand("boosty"),
  gamepad: I(`<path d="M6 9h4M8 7v4M15 10h.01M18 8h.01"/><path d="M7 5h10a5 5 0 0 1 4.8 6.4l-1.2 4.2a2.5 2.5 0 0 1-4.3.9L14 14h-4l-2.3 2.5a2.5 2.5 0 0 1-4.3-.9l-1.2-4.2A5 5 0 0 1 7 5Z"/>`),
  music: I(`<circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/><path d="M9 18V5l12-2v13"/>`),
  guitar: I(`<path d="m14 10 6-6M18 2l4 4"/><path d="M10.5 9.5a4 4 0 0 0-5.6.4c-1 1-1.2 2.4-.9 3.6-1.4.5-2.2 1.9-2 3.4.3 2.4 2.7 4.3 5.1 4.6 1.5.2 2.9-.6 3.4-2 1.2.3 2.6.1 3.6-.9a4 4 0 0 0 .4-5.6Z"/><circle cx="9" cy="15" r="1.5"/>`),
  brush: I(`<path d="M19 3 9 13"/><path d="M9 13c-2 0-4 1.5-4 4 0 1.5-1 2.5-2 3 4 1 9 0 9-4 0-1.5-1.5-3-3-3Z"/>`),
  book: I(`<path d="M4 19.5V5a2 2 0 0 1 2-2h14v16H6a2 2 0 0 0-2 2Z"/><path d="M20 19v3H6a2 2 0 0 1-2-2"/>`),
  code: I(`<path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>`),
};

// Responsive image with real dimensions (no layout shift)
function img(name, alt, prefix, { sizes = "(max-width: 900px) 100vw, 60vw", eager = false } = {}) {
  const [w, h] = SIZES[name];
  const sm = SIZES[name + "-sm"];
  const srcset = sm ? ` srcset="${prefix}assets/shots/${name}-sm.webp ${sm[0]}w, ${prefix}assets/shots/${name}.webp ${w}w" sizes="${sizes}"` : "";
  return `<img src="${prefix}assets/shots/${name}.webp"${srcset} width="${w}" height="${h}" alt="${esc(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}
// "browser": window with an address bar; "app": the app's own window, just rounded with a soft edge
function frame(inner, { type = "app", url = "", cls = "" } = {}) {
  const bar = type === "browser" ? `<div class="frame__bar"><i></i><i></i><i></i>${url ? `<span>${esc(url)}</span>` : ""}</div>` : "";
  return `<div class="frame frame--${type} ${cls}">${bar}${inner}</div>`;
}

function jsonLd(lang) {
  const sameAs = site.contact.filter((c) => c.href.startsWith("http") && !c.support).map((c) => c.href);
  const email = site.contact.find((c) => c.id === "email")?.href;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", "@id": site.url + "#website", url: site.url, name: `${t(site.name, lang)} — ${site.handle}`, inLanguage: lang },
      {
        "@type": "ProfilePage", "@id": abs(lang) + "#page", url: abs(lang),
        name: `${t(site.name, lang)} (${site.handle})`, description: t(site.description, lang), inLanguage: lang,
        isPartOf: { "@id": site.url + "#website" }, dateModified: today, mainEntity: { "@id": site.url + "#person" },
      },
      {
        "@type": "Person", "@id": site.url + "#person",
        name: t(site.name, lang), alternateName: [t(site.name, lang === "en" ? "ru" : "en"), site.handle],
        jobTitle: t(site.role, lang), description: t(site.description, lang), url: site.url,
        image: site.url + "assets/og.png", ...(email ? { email } : {}), sameAs, knowsAbout: [...new Set(site.skills.filter((g) => !g.quiet).flatMap((g) => g.items.map((x) => (typeof x === "string" ? x : t(x, lang)))))],
      },
      {
        "@type": "ItemList", name: t(ui.projectsTitle, lang),
        itemListElement: site.projects.map((p, i) => ({
          "@type": "ListItem", position: i + 1,
          item: {
            "@type": p.links.download ? "SoftwareApplication" : p.links.demo ? "WebApplication" : "CreativeWork",
            name: t(p.title, lang),
            description: `${t(p.tagline, lang)} ${t(p.description, lang)}`,
            keywords: p.stack.join(", "),
            ...(p.shots?.main ? { image: `${site.url}assets/shots/${p.shots.main.src}.webp` } : {}),
            ...(p.links.download ? { operatingSystem: "Windows", applicationCategory: "UtilitiesApplication", downloadUrl: p.links.download } : {}),
            ...(p.links.demo && !p.links.download ? { applicationCategory: "GameApplication" } : {}),
            ...(p.links.download || p.links.demo ? { offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } } : {}),
            ...(p.links.demo || p.links.repo ? { url: p.links.demo || p.links.repo } : {}),
            author: { "@id": site.url + "#person" },
          },
        })),
      },
    ],
  };
  return JSON.stringify(data, null, 2).replace(/</g, "\\u003c");
}

function head(lang, { title, description, path, noindex = false, prefix }) {
  const other = lang === "en" ? "ru" : "en";
  return `<head>
<meta charset="utf-8">
<script>document.documentElement.classList.add("js")</script>
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="keywords" content="${esc(t(site.keywords, lang))}">
<meta name="author" content="${esc(t(site.name, lang))}">
<meta name="robots" content="${noindex ? "noindex" : "index, follow, max-image-preview:large"}">
<link rel="canonical" href="${path}">
${noindex ? "" : LANGS.map((l) => `<link rel="alternate" hreflang="${l}" href="${abs(l)}">`).join("\n") + `\n<link rel="alternate" hreflang="x-default" href="${abs("en")}">`}
<meta property="og:type" content="profile">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${path}">
<meta property="og:image" content="${site.url}assets/og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:site_name" content="${esc(t(site.name, lang))}">
<meta property="og:locale" content="${lang === "en" ? "en_US" : "ru_RU"}">
<meta property="og:locale:alternate" content="${other === "en" ? "en_US" : "ru_RU"}">
<meta name="twitter:card" content="summary_large_image">
${site.verify?.google ? `<meta name="google-site-verification" content="${esc(site.verify.google)}">\n` : ""}${site.verify?.yandex ? `<meta name="yandex-verification" content="${esc(site.verify.yandex)}">\n` : ""}${site.verify?.bing ? `<meta name="msvalidate.01" content="${esc(site.verify.bing)}">\n` : ""}<meta name="theme-color" content="#000000">
<meta name="color-scheme" content="dark">
<link rel="icon" href="${prefix}assets/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap">
<link rel="stylesheet" href="${prefix}assets/style.css">
${noindex ? "" : `<script type="application/ld+json">\n${jsonLd(lang)}\n</script>`}
</head>`;
}

function langSwitch(lang) {
  return `<div class="lang" role="group" aria-label="Language / Язык">${LANGS.map((l) => {
    const href = (lang === "en" ? "" : "../") + PATHS[l] || "./";
    return l === lang
      ? `<span class="lang__item is-active" aria-current="true">${l.toUpperCase()}</span>`
      : `<a class="lang__item" href="${href}" hreflang="${l}" lang="${l}" title="${esc(t(ui.langName, l))}">${l.toUpperCase()}</a>`;
  }).join("")}</div>`;
}

function links(p, lang) {
  const out = [];
  if (p.links.demo) out.push(`<a class="btn btn--sm" href="${esc(p.links.demo)}" target="_blank" rel="noopener">${esc(t(ui.demo, lang))}</a>`);
  if (p.links.download) out.push(`<a class="link" href="${esc(p.links.download)}" target="_blank" rel="noopener">${esc(t(ui.download, lang))}${icons.chevron}</a>`);
  if (p.links.repo) out.push(`<a class="link" href="${esc(p.links.repo)}" target="_blank" rel="noopener">${esc(t(ui.repo, lang))}${icons.chevron}</a>`);
  if (p.soon) out.push(`<span class="private">${esc(t(ui.soonNote, lang))}</span>`);
  if (p.private) out.push(`<span class="private">${icons.lock}${esc(t(ui.privateLabel, lang))}</span>`);
  return out.length ? `<div class="links">${out.join("")}</div>` : "";
}
const stats = (p, lang) =>
  p.stats?.length ? `<dl class="stats">${p.stats.map((s) => `<div><dt>${esc(t(s.label, lang))}</dt><dd>${esc(s.value)}</dd></div>`).join("")}</dl>` : "";
const chips = (list, cls = "chips") => `<ul class="${cls}">${list.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>`;

function showcase(p, lang, prefix, i) {
  const s = p.shots;
  const main = frame(img(s.main.src, t(s.main.alt, lang), prefix), { type: s.frame, url: s.url, cls: "frame--main" });
  const back = s.back ? frame(img(s.back.src, t(s.back.alt, lang), prefix, { sizes: "40vw" }), { type: s.frame, cls: "frame--back" }) : "";
  const tiles = s.tiles ? `<div class="minis" style="--n:${s.tiles.length}">${s.tiles.map((x) => `<figure class="mini">${img(x.src, t(x.alt, lang), prefix, { sizes: "(max-width: 900px) 33vw, 16vw" })}</figure>`).join("")}</div>` : "";
  const appIcon = p.icon ? `<img class="appicon" src="${prefix}assets/shots/${p.icon}.webp" width="32" height="32" alt="">` : "";
  return `
    <article class="showcase${i % 2 ? " showcase--flip" : ""}${s.back ? " has-back" : ""}${s.tiles ? " has-minis" : ""}" id="${p.id}" style="--accent:${p.accent}">
      <div class="showcase__text reveal">
        <p class="kicker">${appIcon}${p.soon ? `<span class="badge">${esc(t(ui.soon, lang))}</span>` : ""}<span>${esc(t(p.kicker, lang))}</span></p>
        <h3 class="showcase__title">${esc(t(p.title, lang))}</h3>
        <p class="showcase__tagline">${esc(t(p.tagline, lang))}</p>
        <p class="showcase__desc">${esc(t(p.description, lang))}</p>
        ${p.features ? `<dl class="features">${p.features.map((f) => `<div><dt>${esc(t(f.title, lang))}</dt><dd>${esc(t(f.text, lang))}</dd></div>`).join("")}</dl>` : ""}
        ${stats(p, lang)}
        ${chips(p.stack)}
        ${links(p, lang)}
      </div>
      <div class="showcase__media reveal reveal--late">${back}${main}${tiles}
      </div>
    </article>`;
}

// Quiet illustrations for the three small tiles (decorative)
const visuals = {
  crosshair: () => `
    <div class="v v-ch" aria-hidden="true">
      <div class="v-ch__x" data-shape="0"><i class="a"></i><i class="b"></i><i class="c"></i><i class="d"></i><i class="dot"></i><i class="ring"></i></div>
    </div>`,
  streamdock: () => `
    <div class="v v-sd" aria-hidden="true">
      <div class="v-sd__deck">
        <b data-key="win">+W</b><b data-key="loss">+L</b><b>R▲</b>
        <b class="live"><small>WIN</small><span data-w>7</span></b><b class="live loss"><small>LOSS</small><span data-l>3</span></b><b class="live rank"><small>RANK</small><span>G3</span></b>
      </div>
    </div>`,
  terminal: () => `
    <div class="v v-term" aria-hidden="true">
      <pre><span class="p">~#</span> curl -fsSL …/install.sh | sh<span class="caret"></span>
<span class="out">arch: aarch64 ✓
<b>✓ proxy running on :8443</b></span></pre>
    </div>`,
};

function tile(p, lang) {
  return `
      <article class="tile reveal" id="${p.id}" style="--accent:${p.accent}">
        <div class="tile__visual">${visuals[p.visual]?.() || ""}</div>
        <div class="tile__body">
          <p class="kicker"><span>${esc(t(p.kicker, lang))}</span></p>
          <h3 class="tile__title">${esc(t(p.title, lang))}</h3>
          <p class="tile__tagline">${esc(t(p.tagline, lang))}</p>
          <p class="tile__desc">${esc(t(p.description, lang))}</p>
          ${links(p, lang)}
        </div>
      </article>`;
}

function contactButtons(list) {
  return list
    .map((c) => `<a class="icon-btn icon-btn--${c.id}" href="${esc(c.href)}"${c.href.startsWith("http") ? ` target="_blank" rel="noopener${c.support ? "" : " me"}"` : ""} aria-label="${esc(c.label)}" data-tip="${esc(c.label)}">${icons[c.id] || ""}</a>`)
    .join("");
}

function page(lang) {
  const prefix = lang === "en" ? "" : "../";
  const name = t(site.name, lang);
  const title = `${name} (${site.handle}) — ${t(site.role, lang)}`;
  const a = age();
  const n = site.projects.length;
  const ageLabel = lang === "ru" ? ruPlural(a, "год", "года", "лет") : t(ui.age, lang);
  const projLabel = lang === "ru" ? ruPlural(n, "проект", "проекта", "проектов") : t(ui.projectsCount, lang);
  const shows = site.projects.filter((p) => p.kind === "showcase");
  const tiles = site.projects.filter((p) => p.kind !== "showcase");
  const contacts = site.contact.filter((c) => !c.support);
  const support = site.contact.filter((c) => c.support);

  return `<!DOCTYPE html>
<html lang="${lang}">
${head(lang, { title, description: t(site.description, lang), path: abs(lang), prefix })}
<body>
<a class="skip" href="#main">${esc(t(ui.skip, lang))}</a>
<div class="glow" aria-hidden="true"></div>

<header class="nav">
  <div class="nav__inner">
    <a class="nav__logo" href="#top">${esc(site.handle)}</a>
    <nav aria-label="${lang === "en" ? "Main" : "Основная навигация"}">
      <ul class="nav__links">
        <li><a href="#projects">${esc(t(ui.nav.projects, lang))}</a></li>
        <li><a href="#about">${esc(t(ui.nav.about, lang))}</a></li>
        <li><a href="#contact">${esc(t(ui.nav.contact, lang))}</a></li>
      </ul>
    </nav>
    ${langSwitch(lang)}
  </div>
</header>

<main id="main">
  <section class="hero" id="top">
    <p class="hero__eyebrow">${esc(t(site.hero.eyebrow, lang))}</p>
    <h1 class="hero__title"><span class="sr-only">${esc(name)} — </span>${t(site.hero.title, lang).map((l, k) => `<span class="line" style="--k:${k}">${esc(l)}</span>`).join("")}</h1>
    <p class="hero__lead">${esc(t(site.hero.lead, lang))}</p>
    <div class="hero__cta">
      <a class="btn" href="#projects">${esc(t(ui.ctaProjects, lang))}</a>
      <a class="link" href="#contact">${esc(t(ui.ctaContact, lang))}${icons.chevron}</a>
    </div>
    <dl class="hero__facts">
      <div><dt>${esc(ageLabel)}</dt><dd data-age="${site.birthDate}">${a}</dd></div>
      <div><dt>${esc(projLabel)}</dt><dd>${n}</dd></div>
      <div><dt>${esc(t(ui.langs, lang))}</dt><dd>EN · RU</dd></div>
    </dl>
  </section>

  <div class="stage" aria-hidden="true">
    <div class="stage__inner">
      ${frame(img("obs-hero", "", prefix, { sizes: "(max-width: 900px) 60vw, 560px" }), { type: "browser", cls: "stage__shot stage__shot--l" })}
      ${frame(img("hunt-roll", "", prefix, { sizes: "(max-width: 900px) 60vw, 560px" }), { type: "browser", cls: "stage__shot stage__shot--r" })}
      ${frame(img("dualsense", "", prefix, { eager: true, sizes: "(max-width: 900px) 80vw, 760px" }), { cls: "stage__shot stage__shot--c" })}
    </div>
  </div>

  <section class="section" id="projects" aria-labelledby="projects-h">
    <header class="section__head reveal">
      <h2 id="projects-h">${esc(t(ui.projectsTitle, lang))}</h2>
      <p>${esc(t(ui.projectsLead, lang))}</p>
    </header>
    ${shows.map((p, i) => showcase(p, lang, prefix, i)).join("")}

    <h3 class="subhead reveal">${esc(t(ui.moreTitle, lang))}</h3>
    <div class="tiles">${tiles.map((p) => tile(p, lang)).join("")}
    </div>
  </section>

  <section class="section" id="about" aria-labelledby="about-h">
    <header class="section__head reveal"><h2 id="about-h">${esc(t(ui.aboutTitle, lang))}</h2></header>
    <div class="about">
      <div class="about__text reveal">
        ${t(site.about.paragraphs, lang).map((p) => `<p>${esc(p)}</p>`).join("\n        ")}
        <p class="about__hint">${esc(t(site.about.hint, lang))}</p>
      </div>
      <div class="about__side reveal reveal--late">
        <div class="panel">
          <h3>${esc(t(ui.interestsTitle, lang))}</h3>
          <ul class="interests">${site.interests.map((i) => `<li>${icons[i.icon] || ""}<span>${esc(t(i.label, lang))}</span></li>`).join("")}</ul>
        </div>
        <div class="panel">
          <h3>${esc(t(ui.stackTitle, lang))}</h3>
          <dl class="skills">${site.skills.map((g) => `<div${g.quiet ? ' class="is-quiet"' : ""}><dt>${esc(t(g.title, lang))}</dt><dd>${chips(g.items.map((x) => (typeof x === "string" ? x : t(x, lang))), "chips chips--lg")}</dd></div>`).join("")}</dl>
        </div>
      </div>
    </div>
  </section>

  <section class="section contact" id="contact" aria-labelledby="contact-h">
    <h2 id="contact-h" class="reveal">${esc(t(ui.contactTitle, lang))}</h2>
    <p class="contact__lead reveal">${esc(t(ui.contactLead, lang))}</p>
    <div class="contact__row reveal">
      <div class="icon-row">${contactButtons(contacts)}</div>
      <span class="contact__sep" aria-hidden="true"></span>
      <div class="icon-row" role="group" aria-label="${esc(t(ui.supportLabel, lang))}">${contactButtons(support)}</div>
    </div>
  </section>
</main>

<footer class="footer">
  <div class="footer__inner">
    <p>© ${now.getFullYear()} ${esc(name)} · ${esc(site.handle)}</p>
    <div class="footer__right">${langSwitch(lang)}<a href="#top">${esc(t(ui.backToTop, lang))} ↑</a></div>
  </div>
</footer>

<script src="${prefix}assets/main.js" defer></script>
</body>
</html>
`;
}

function notFound() {
  return `<!DOCTYPE html>
<html lang="en">
${head("en", { title: `404 — ${t(site.name, "en")}`, description: t(site.description, "en"), path: site.url + "404.html", noindex: true, prefix: site.url })}
<body>
<div class="glow" aria-hidden="true"></div>
<main class="hero notfound">
  <p class="hero__eyebrow">404</p>
  <h1 class="hero__title"><span class="line">${esc(t(ui.notFound, "en"))}</span></h1>
  <p class="hero__lead">${esc(t(ui.notFound, "ru"))}</p>
  <div class="hero__cta">
    <a class="btn" href="${site.url}">${esc(t(ui.goHome, "en"))}</a>
    <a class="link" href="${site.url}ru/">${esc(t(ui.goHome, "ru"))}${icons.chevron}</a>
  </div>
</main>
</body>
</html>
`;
}

function sitemap() {
  const alts = LANGS.map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${abs(l)}"/>`).join("\n") + `\n    <xhtml:link rel="alternate" hreflang="x-default" href="${abs("en")}"/>`;
  const images = site.projects.filter((p) => p.shots?.main).map((p) => `    <image:image><image:loc>${site.url}assets/shots/${p.shots.main.src}.webp</image:loc></image:image>`).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${LANGS.map((l) => `  <url>\n    <loc>${abs(l)}</loc>\n    <lastmod>${today}</lastmod>\n${alts}\n${images}\n  </url>`).join("\n")}
</urlset>
`;
}

const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#000"/><text x="50%" y="55%" text-anchor="middle" dominant-baseline="middle" font-family="-apple-system, Segoe UI, Arial, sans-serif" font-weight="700" font-size="26" fill="#f5f5f7">AJ</text></svg>\n`;

mkdirSync("ru", { recursive: true });
writeFileSync("index.html", page("en"));
writeFileSync("ru/index.html", page("ru"));
writeFileSync("404.html", notFound());
writeFileSync("sitemap.xml", sitemap());
if (site.indexNowKey) writeFileSync(`${site.indexNowKey}.txt`, site.indexNowKey);
writeFileSync("robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${site.url}sitemap.xml\n`);
writeFileSync("assets/favicon.svg", favicon);
writeFileSync(".nojekyll", "");
console.log("✓ Built: index.html, ru/index.html, 404.html, sitemap.xml, robots.txt");
