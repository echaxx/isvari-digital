/* Categories, icons and card renderers. Articles & case studies live in content/ (edited via Pages CMS) and are built into content-data.js. */
const C_ICONS = {
  health: '<svg viewBox="0 0 24 24"><path d="M3 12h4l2-5 4 10 2-5h6"/></svg>',
  target: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/></svg>',
  drop: '<svg viewBox="0 0 24 24"><path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/></svg>',
  car: '<svg viewBox="0 0 24 24"><path d="M3 16v-3l2-5h14l2 5v3z"/><circle cx="7.5" cy="17.5" r="1.5"/><circle cx="16.5" cy="17.5" r="1.5"/></svg>',
  paid: '<svg viewBox="0 0 24 24"><path d="M3 17l6-6 4 4 8-8"/><path d="M14 7h7v7"/></svg>',
  seo: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>',
  social: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/></svg>',
  web: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 9h18M9 14l-2 2 2 2M15 14l2 2-2 2"/></svg>',
  ai: '<svg viewBox="0 0 24 24"><rect x="4" y="7" width="16" height="12" rx="4"/><path d="M12 3v4M9 13h.01M15 13h.01"/></svg>',
};

const CONTENT = {
  cats: {
    all: { id: "Semua", en: "All" },
    paid: { id: "Iklan Berbayar", en: "Paid Ads" },
    seo: { id: "SEO & Pencarian AI", en: "SEO & AI Search" },
    social: { id: "Media Sosial", en: "Social Media" },
    web: { id: "Web & AI", en: "Web & AI" },
  },

  cases: CONTENT_DATA.cases,
  posts: CONTENT_DATA.posts,
};

/* Shared card renderers (used by home, blog and case-study pages) */
const CR = {
  logo: '<svg viewBox="64 44 176 244" fill="currentColor" aria-hidden="true"><rect x="72" y="53" width="108" height="17" rx="8.5"/><rect x="98" y="94" width="62" height="190" rx="31"/><circle cx="206" cy="254" r="27"/></svg>',
  L: {
    id: { min: "mnt baca", read: "Baca artikel", readCase: "Baca studi kasus", featured: "Artikel pilihan" },
    en: { min: "min read", read: "Read article", readCase: "Read case study", featured: "Featured" },
  },
  t: (o, lang) => (o && typeof o === "object" && !Array.isArray(o) ? o[lang] ?? o.en : o),
  date: (d, lang) => new Date(d + "T00:00:00").toLocaleDateString(lang === "id" ? "id-ID" : "en-US", { day: "numeric", month: "short", year: "numeric" }),
  chart(c) {
    if (!c) return "";
    if (c.line) return `<svg class="visual__chart" viewBox="0 0 200 70" preserveAspectRatio="none"><path class="ar" d="M${c.line} L200,70 L0,70 Z"/><path class="ln" d="M${c.line}"/></svg>`;
    return `<svg class="visual__chart" viewBox="0 0 200 70" preserveAspectRatio="none">${c.bars
      .map((h, i) => `<rect x="${i * 34 + 4}" y="${70 - h}" width="22" height="${h}" rx="5" style="animation-delay:${i * 0.08}s"/>`)
      .join("")}</svg>`;
  },
  postIcon: (p) => C_ICONS[p.icon || p.cat],
  img: (o, base) => `${base}${(o.img || "/assets/img/d01.jpg").replace(/^\//, "")}`,
  postCard(p, lang, base) {
    const t = (o) => CR.t(o, lang);
    return `<a class="pcard" href="${base}blog/post.html?p=${p.slug}">
      <div class="pcard__img"><img src="${CR.img(p, base)}" alt="" loading="lazy" /></div>
      <p class="pcard__cat">${t(CONTENT.cats[p.cat])}</p>
      <h3>${t(p.title)}</h3>
      <p class="pcard__date">${CR.date(p.date, lang)} · ${p.mins} ${CR.L[lang].min}</p>
    </a>`;
  },
  caseCard(c, lang, base) {
    const t = (o) => CR.t(o, lang);
    return `<a class="pcard" href="${base}studi-kasus/detail.html?c=${c.slug}">
      <div class="pcard__img"><img src="${CR.img(c, base)}" alt="" loading="lazy" /><b class="pcard__badge">${t(c.metrics[0].v)}</b></div>
      <p class="pcard__cat">${t(c.industry)}</p>
      <h3>${t(c.title)}</h3>
      <p class="pcard__date">${c.services.join(", ")} · ${t(c.duration)}</p>
    </a>`;
  },
};
