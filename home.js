// 1. Global cursor spotlight & card mouse-follow glow
const cursorGlow = document.getElementById("cursorGlow");
window.addEventListener("mousemove", e => {
  cursorGlow.style.opacity = "1";
  cursorGlow.style.left = e.clientX + "px";
  cursorGlow.style.top = e.clientY + "px";
});
document.querySelectorAll(".glow-card").forEach(card => {
  card.addEventListener("mousemove", e => {
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", (e.clientX - r.left) + "px");
    card.style.setProperty("--my", (e.clientY - r.top) + "px");
  });
});

// 2. Hero rotating keyword
const words = { en: ["Ads", "SEO", "Web", "Content"], id: ["Paid Ads", "SEO", "Website", "Konten"] };
let wordIdx = 0;
const initLangParam = new URLSearchParams(location.search).get("lang") || localStorage.getItem("isvari-language") || "en";
let currentLang = (initLangParam === "id" || initLangParam === "en") ? initLangParam : "en";
const rotatorEl = document.getElementById("rotatorWord");
function nextWord() {
  rotatorEl.classList.add("switching");
  setTimeout(() => {
    wordIdx = (wordIdx + 1) % words[currentLang].length;
    rotatorEl.textContent = words[currentLang][wordIdx];
    rotatorEl.classList.remove("switching");
  }, 220);
}
let rotTimer = setInterval(nextWord, 2800);
rotatorEl.addEventListener("click", () => { clearInterval(rotTimer); nextWord(); rotTimer = setInterval(nextWord, 2800); });

// 3. Hero Interactive Case Result Switcher
const caseData = {
  seo: {
    enTag: "Client result · Healthcare",
    idTag: "Contoh hasil · Healthcare",
    metric: "5.34M impressions",
    en: "Built an organic search foundation that turned the clinic into a top cited source for health queries in 6 months.",
    id: "Membangun fondasi organic search yang membuat klinik menjadi sumber rujukan utama pencarian kesehatan dalam 6 bulan.",
    gVal: "62K", gLbl: "CLICKS", pct: 0.82
  },
  b2b: {
    enTag: "Client result · Industrial B2B",
    idTag: "Contoh hasil · Industrial B2B",
    metric: "8.28M impressions",
    en: "Full website rebuild, clean URL architecture, and targeted technical SEO for high-value B2B distributor searches.",
    id: "Rebuild website menyeluruh, struktur URL rapi, dan technical SEO untuk pencarian distributor B2B bernilai tinggi.",
    gVal: "4.9", gLbl: "AVG POS", pct: 0.90
  },
  tiktok: {
    enTag: "Client result · Mom & Baby Skincare",
    idTag: "Contoh hasil · Mom & Baby Skincare",
    metric: "~6x peak ROAS",
    en: "Scaled TikTok Shop sales over Ramadan and Lebaran across PSA, VSA, and LSA campaigns — 2,500+ products sold.",
    id: "Meningkatkan sales TikTok Shop saat Ramadan & Lebaran lewat campaign PSA, VSA, dan LSA — 2.500+ produk terjual.",
    gVal: "~6x", gLbl: "ROAS", pct: 0.86
  },
  search: {
    enTag: "Client result · Sports & Entertainment",
    idTag: "Contoh hasil · Sports & Entertainment",
    metric: "81.10% top-of-page",
    en: "Built dominant search visibility ahead of the Indonesia launch with 62.39% Month-1 impression share.",
    id: "Membangun search visibility dominan sebelum launch di Indonesia dengan 62,39% impression share di bulan pertama.",
    gVal: "30%", gLbl: "PEAK CTR", pct: 0.81
  },
  social: {
    enTag: "Client work · Social & Content",
    idTag: "Karya klien · Social & Content",
    metric: "Feed & Short-Form",
    en: "Editorial planning, consistent visual feed systems, and short-form video tailored to each brand's identity across Instagram, TikTok, and LinkedIn.",
    id: "Perencanaan editorial, desain feed yang konsisten, dan short-form video sesuai identitas brand di Instagram, TikTok, dan LinkedIn.",
    gVal: "3", gLbl: "CHANNELS", pct: 0.88
  }
};
let currentCase = "seo";
function renderCase() {
  const c = caseData[currentCase];
  document.getElementById("caseTag").textContent = currentLang === "en" ? c.enTag : c.idTag;
  document.getElementById("caseMetric").textContent = c.metric;
  document.getElementById("caseDesc").textContent = c[currentLang];
  document.getElementById("gaugeVal").textContent = c.gVal;
  document.getElementById("gaugeLbl").textContent = c.gLbl;
  const circ = 251.2;
  document.getElementById("miniGaugeArc").style.strokeDashoffset = (circ * (1 - c.pct)).toFixed(1);
}
document.querySelectorAll(".case-btn").forEach(b => {
  b.addEventListener("click", () => {
    currentCase = b.dataset.case;
    document.querySelectorAll(".case-btn").forEach(x => x.classList.toggle("active", x === b));
    renderCase();
  });
});

// 4. Grow & Engagement Tabs
const growData = {
  en: { leads: ["Leads.", "Prospects ready to be contacted."], sales: ["Sales.", "Campaigns optimised for revenue and ROAS."], search: ["Search.", "Found on Google and trusted by buyers."] },
  id: { leads: ["Leads.", "Calon pembeli yang siap dihubungi tim Anda."], sales: ["Sales.", "Kampanye yang dioptimalkan untuk omzet dan ROAS."], search: ["Search.", "Mudah ditemukan di Google dan dipercaya pembeli."] }
};
const engData = {
  en: { project: "Fixed scope and timeline for website builds, campaign launches, or SEO foundations.", retainer: "Ongoing monthly execution across Paid Ads, SEO, and content with one dedicated account manager.", audit: "Deep review of your current website, search visibility, and ad accounts with a clear action plan." },
  id: { project: "Scope dan timeline jelas untuk pembuatan website, launch campaign, atau fondasi SEO.", retainer: "Eksekusi bulanan untuk Paid Ads, SEO, dan konten dengan satu account manager.", audit: "Audit menyeluruh pada website, search visibility, dan akun iklan Anda lengkap dengan rencana aksi." }
};
let currentGrow = "leads", currentEng = "project";

// 5. Interactive Services Panel
const srvData = {
  paid: {
    kicker: "01 · PAID PERFORMANCE",
    title: "Paid Performance Marketing",
    enDesc: "Ads on Meta, Google, TikTok, and LinkedIn built for qualified leads and sales, with continuous creative testing and budget reallocation.",
    idDesc: "Paid Ads di Meta, Google, TikTok, dan LinkedIn untuk leads dan sales, dengan creative testing rutin dan alokasi budget terukur.",
    enChecks: ["Meta, Google, TikTok & LinkedIn", "Audience & creative testing", "Conversion & GA4 tracking", "Weekly ROI-focused reporting"],
    idChecks: ["Meta, Google, TikTok & LinkedIn", "Testing audience & creative rutin", "Tracking konversi & GA4", "Report mingguan fokus ROI"],
    benchVal: "Up to Rp 500M / mo",
    enBench: "Ad spend managed per account",
    idBench: "Ad spend dikelola per akun"
  },
  seo: {
    kicker: "02 · SEARCH VISIBILITY",
    title: "SEO, AEO & GEO",
    enDesc: "Technical SEO, structured schema markup, and high-intent content so buyers find and trust your brand on Google and answer engines.",
    idDesc: "Technical SEO, schema markup, dan artikel high-intent agar brand Anda mudah ditemukan di Google dan dipercaya calon pembeli.",
    enChecks: ["Technical & crawl audit", "High-intent SEO articles", "FAQ & rich schema markup", "Search Console reporting"],
    idChecks: ["Technical & crawl audit", "Artikel SEO high-intent", "FAQ & rich schema markup", "Report Google Search Console"],
    benchVal: "15M+ impressions",
    enBench: "Combined organic search reach",
    idBench: "Total organic search impressions"
  },
  web: {
    kicker: "03 · WEB ENGINEERING",
    title: "Web Development",
    enDesc: "Fast WordPress websites, WooCommerce stores, and high-converting landing pages engineered with clean URLs and core web vitals.",
    idDesc: "Website WordPress, toko WooCommerce, dan landing page yang cepat, ringan, dengan struktur URL rapi dan siap SEO.",
    enChecks: ["WordPress & WooCommerce", "Conversion landing pages", "Speed & Core Web Vitals", "Clean SEO-ready structure"],
    idChecks: ["WordPress & WooCommerce", "Landing page konversi tinggi", "Optimasi speed & Core Web Vitals", "Struktur rapi siap SEO"],
    benchVal: "Clean & fast",
    enBench: "Built to convert ad & organic traffic",
    idBench: "Dirancang untuk konversi trafik iklan & organik"
  },
  social: {
    kicker: "04 · BRAND & CONTENT",
    title: "Social Media & Content",
    enDesc: "Editorial planning, cohesive feed design, short-form video production, and consistent channel management across Instagram, TikTok, and LinkedIn.",
    idDesc: "Perencanaan editorial, desain feed konsisten, short-form video, dan manajemen akun Instagram, TikTok, serta LinkedIn.",
    enChecks: ["Monthly editorial calendar", "Consistent visual feed system", "Short-form video & reels", "Daily publishing & reporting"],
    idChecks: ["Kalender editorial bulanan", "Sistem desain feed konsisten", "Short-form video & reels", "Publishing rutin & evaluasi"],
    benchVal: "IG · TikTok · LinkedIn",
    enBench: "Consistent visual language across channels",
    idBench: "Bahasa visual konsisten di semua channel"
  }
};
let currentSrv = "paid";
function renderService() {
  const s = srvData[currentSrv];
  document.getElementById("srvKicker").textContent = s.kicker;
  document.getElementById("srvTitle").textContent = s.title;
  document.getElementById("srvDesc").textContent = currentLang === "en" ? s.enDesc : s.idDesc;
  const checks = currentLang === "en" ? s.enChecks : s.idChecks;
  document.getElementById("srvChecks").innerHTML = checks.map(c => `<li>${c}</li>`).join("");
  document.getElementById("srvBenchVal").textContent = s.benchVal;
  document.getElementById("srvBenchLbl").textContent = currentLang === "en" ? s.enBench : s.idBench;
}
document.querySelectorAll(".srv-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    currentSrv = btn.dataset.srv;
    document.querySelectorAll(".srv-btn").forEach(b => b.classList.toggle("active", b === btn));
    renderService();
  });
});
document.getElementById("srvSelectCta").addEventListener("click", () => {
  document.querySelectorAll(".topic-chip").forEach(chip => {
    chip.classList.toggle("selected", chip.dataset.topic === currentSrv);
  });
  document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
  const nameInput = document.querySelector('#leadForm input[name="name"]');
  if (nameInput) nameInput.focus({ preventScroll: true });
});

// 6. Interactive 4-Layer Isometric Process
const isoData = [
  { enT: "01 · Consult", idT: "01 · Konsultasi", enD: "A free first conversation about your brand goals, target market, and current bottlenecks.", idD: "Diskusi awal gratis tentang target brand, audiens, dan tantangan marketing Anda saat ini." },
  { enT: "02 · Audit", idT: "02 · Audit", enD: "We inspect your website performance, search visibility, tracking setup, and ad accounts.", idD: "Kami memeriksa performa website, search visibility, setup tracking, dan akun Paid Ads Anda." },
  { enT: "03 · Growth Plan", idT: "03 · Growth Plan", enD: "Clear priorities, channel scope, budget allocation, and the exact KPIs we will track together.", idD: "Prioritas kerja yang jelas, scope channel, alokasi budget, serta KPI yang akan kita pantau bersama." },
  { enT: "04 · Deliver & Report", idT: "04 · Eksekusi & Report", enD: "Dedicated specialists execute while one account manager keeps reporting transparent and actionable.", idD: "Tim spesialis mengeksekusi sementara satu account manager melaporkan hasil secara transparan." }
];
let currentIso = 2;
function renderIso() {
  const d = isoData[currentIso];
  document.getElementById("isoTitle").textContent = currentLang === "en" ? d.enT : d.idT;
  document.getElementById("isoDesc").textContent = currentLang === "en" ? d.enD : d.idD;
  document.querySelectorAll(".iso-layer").forEach(l => {
    const active = Number(l.dataset.iso) === currentIso;
    l.classList.toggle("active", active);
    l.setAttribute("aria-pressed", String(active));
  });
}
document.querySelectorAll(".iso-layer").forEach(l => {
  const activate = () => { currentIso = Number(l.dataset.iso); renderIso(); };
  l.addEventListener("mouseenter", activate);
  l.addEventListener("click", activate);
  l.addEventListener("focus", activate);
  l.addEventListener("keydown", e => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      activate();
    }
  });
});

// 7. Language Switcher
function updateAllDynamic() {
  document.getElementById("growVal").textContent = growData[currentLang][currentGrow][0];
  document.getElementById("growDesc").textContent = growData[currentLang][currentGrow][1];
  document.getElementById("engageDesc").textContent = engData[currentLang][currentEng];
  rotatorEl.textContent = words[currentLang][wordIdx % words[currentLang].length];
  renderCase();
  renderService();
  renderIso();
}
const META_COPY = {
  en: {
    title: "Īśvarī Digital | Full-Service Digital Growth Partner",
    desc: "Īśvarī Digital is a full-service digital growth partner. Paid Ads, SEO/AEO/GEO, web development, and social content that turn budgets into measurable growth."
  },
  id: {
    title: "Īśvarī Digital | Partner Pertumbuhan Digital Full-Service",
    desc: "Īśvarī Digital adalah partner pertumbuhan digital full-service. Paid Ads, SEO/AEO/GEO, pengembangan website, dan konten media sosial untuk hasil bisnis yang terukur."
  }
};
function applyLanguage(nextLang) {
  currentLang = nextLang;
  localStorage.setItem("isvari-language", currentLang);
  document.documentElement.lang = currentLang;
  document.title = META_COPY[currentLang].title;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute("content", META_COPY[currentLang].desc);
  document.querySelectorAll(".lang-btn").forEach(b => {
    const active = b.dataset.lang === currentLang;
    b.classList.toggle("active", active);
    b.setAttribute("aria-pressed", String(active));
  });
  document.querySelectorAll("[data-en]").forEach(el => {
    el.textContent = el.dataset[currentLang];
  });
  document.querySelectorAll("[data-en-ph]").forEach(el => {
    el.setAttribute("placeholder", el.getAttribute("data-" + currentLang + "-ph"));
  });
  updateAllDynamic();
}
document.querySelectorAll(".lang-btn").forEach(btn => {
  btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
});
document.querySelectorAll(".grow-tab").forEach(btn => {
  btn.addEventListener("click", () => {
    currentGrow = btn.dataset.grow;
    document.querySelectorAll(".grow-tab").forEach(b => b.classList.toggle("active", b === btn));
    updateAllDynamic();
  });
});
document.querySelectorAll(".engage-tab").forEach(btn => {
  btn.addEventListener("click", () => {
    currentEng = btn.dataset.eng;
    document.querySelectorAll(".engage-tab").forEach(b => b.classList.toggle("active", b === btn));
    updateAllDynamic();
  });
});

// 8. Scroll Reveal + Animated KPI Counters + Nav Scroll-Spy
let counted = false;
function animateCounters() {
  if (counted) return;
  counted = true;
  document.querySelectorAll("[data-count]").forEach(el => {
    const target = parseFloat(el.dataset.count);
    const prefix = el.dataset.prefix || "";
    const suffix = el.dataset.suffix || "";
    const dec = parseInt(el.dataset.decimals || "0", 10);
    const start = performance.now();
    const dur = 1100;
    function tick(now) {
      const p = Math.min(1, (now - start) / dur);
      const ease = 1 - Math.pow(1 - p, 3);
      const val = (target * ease).toFixed(dec);
      el.textContent = prefix + val + suffix;
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  });
}

const revealObs = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (en.isIntersecting) {
      en.target.classList.add("visible");
      if (en.target.classList.contains("kpi-grid")) animateCounters();
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach(el => revealObs.observe(el));

const navAnchors = document.querySelectorAll("#navLinks a");
const spyObs = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (en.isIntersecting) {
      navAnchors.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
    }
  });
}, { threshold: 0.35 });
["services", "about", "contact"].forEach(id => {
  const sec = document.getElementById(id);
  if (sec) spyObs.observe(sec);
});

// 9. Contact Form (submits to master Google Sheet via Apps Script web app)
const LEAD_FORM_URL = "https://script.google.com/macros/s/AKfycbw81OaKGY5SMJiCk3pllUNe_wmLSLKQP-MI-cVEGeR3KfI9pHN03ZLSrZ3NGS5wS0A2Zw/exec";
document.querySelectorAll(".topic-chip").forEach(chip => {
  chip.addEventListener("click", () => chip.classList.toggle("selected"));
});
const form = document.getElementById("leadForm");
const formErr = document.getElementById("formError");
const ty = document.getElementById("thankYou");

form.addEventListener("submit", e => {
  e.preventDefault();
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const brand = form.brand.value.trim();
  const rawMsg = form.message.value.trim();
  const validEmail = /^\S+@\S+\.\S+$/.test(email);

  form.name.classList.toggle("invalid", !name);
  form.email.classList.toggle("invalid", !validEmail);
  if (!name || !validEmail) {
    formErr.textContent = currentLang === "id"
      ? "Mohon isi nama Anda dan alamat email yang valid."
      : "Please enter your name and a valid email.";
    return;
  }
  formErr.textContent = "";

  const selectedTopics = [...document.querySelectorAll(".topic-chip.selected")].map(c => c.textContent.trim());
  const service = selectedTopics.length ? selectedTopics.join(", ") : "General";
  const fullMessage = brand ? `Brand: ${brand}\n${rawMsg}` : rawMsg;

  const submitBtn = form.querySelector('button[type="submit"]');
  submitBtn.disabled = true;

  const data = new URLSearchParams({
    name,
    email,
    service,
    message: fullMessage,
    lang: currentLang,
    page: location.href,
    website: form.website.value
  });

  const done = () => {
    submitBtn.disabled = false;
    form.style.display = "none";
    ty.classList.add("show");
  };

  const mailFallback = () => {
    const subjPrefix = currentLang === "id" ? "Konsultasi gratis: " : "Free consultation: ";
    const subject = encodeURIComponent(`${subjPrefix}${service}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nService: ${service}\n\n${fullMessage}`);
    window.location.href = `mailto:hello@isvari.digital?subject=${subject}&body=${body}`;
    done();
  };

  fetch(LEAD_FORM_URL, { method: "POST", mode: "no-cors", body: data })
    .then(done)
    .catch(() => (navigator.sendBeacon && navigator.sendBeacon(LEAD_FORM_URL, data) ? done() : mailFallback()));
});

document.getElementById("resetForm").addEventListener("click", () => {
  form.reset();
  formErr.textContent = "";
  form.style.display = "block";
  ty.classList.remove("show");
});

// 10. Mobile Drawer & Dynamic Year
const burgerBtn = document.getElementById("burgerBtn");
const mobileDrawer = document.getElementById("mobileDrawer");
if (burgerBtn && mobileDrawer) {
  burgerBtn.addEventListener("click", () => {
    const open = mobileDrawer.classList.toggle("open");
    burgerBtn.classList.toggle("open", open);
    burgerBtn.setAttribute("aria-expanded", String(open));
  });
  mobileDrawer.querySelectorAll("a").forEach(a => {
    a.addEventListener("click", () => {
      mobileDrawer.classList.remove("open");
      burgerBtn.classList.remove("open");
      burgerBtn.setAttribute("aria-expanded", "false");
    });
  });
}

const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

applyLanguage(currentLang);
