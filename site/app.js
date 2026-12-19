// USTARA public website. Reads two public documents from the shop's Firebase
// project (no sign-in, no SDK, one small request each):
//   config/app   - brand, theme, owner's texts, website profile, switches
//   public/site  - services and prices, barbers, best reviews, people waiting
// Without a project (site-config.js empty) it shows sample data.

const cfg = window.USTARA_SITE || {};
const APP_URL = cfg.appUrl || "app/";

const T = {
  en: {
    skip: "Skip to prices", brandSub: "BARBER CO.", navServices: "Prices", navBarbers: "Barbers", navGallery: "Gallery", navVisit: "Visit",
    signIn: "Sign in", eyebrow: "Barber shop · Basement B1", tagline: "Sharp. Every time.",
    aboutDefault: "Classic cuts, sharp fades and hot-towel straight-razor shaves by barbers who take their time. Book online, or join the line from home and walk in when it is your turn.",
    bookNow: "Book now", joinLine: "Join the line", whatsapp: "WhatsApp us",
    servicesTitle: "Services and prices", servicesSub: "Prices come straight from the shop, so they are always up to date.",
    memberTitle: "Monthly membership", memberText: "USTARA Monthly: 2 cuts and unlimited beard trims for Rs 2,500. Monthly Plus: 4 cuts for Rs 4,500.",
    groomTitle: "Groom and event packages", groomText: "Haircut, straight-razor shave, facial, hot towel and styling for the groom, plus cuts for his brothers and friends. Ask for a quote in the app.",
    rewardTitle: "Free cut rewards", rewardText: "Every visit earns a stamp. Ten stamps and the next cut is on us. Refer a friend and you both get credit.",
    barbersTitle: "Our barbers", chairN: "Chair {n}", bookWith: "Book with {name}", galleryTitle: "Gallery",
    reviewsTitle: "What clients say", reviewGoogle: "Review us on Google", visitTitle: "Visit us",
    addressDefault: "Basement B1, corner shop. Down the stairs and along the gallery.", hours: "Open every day",
    map: "Open in Google Maps", call: "Call", appTitle: "Get the USTARA app",
    appText: "Book in seconds, see your stamps and free cuts, and talk to the app in Urdu or English.",
    android: "Download for Android", appWeb: "No app? Book in your browser with the same account.", openPortal: "Open the web portal",
    ownerLogin: "Owner sign in", min: "min", waitingNow: "{n} waiting now", noWait: "No line right now, walk in", to: "to",
    langBtn: "اردو", sample: "Sample prices and barbers until the shop is connected.",
  },
  ur: {
    skip: "قیمتوں پر جائیں", brandSub: "باربر کمپنی", navServices: "قیمتیں", navBarbers: "باربر", navGallery: "تصاویر", navVisit: "پتہ",
    signIn: "سائن ان", eyebrow: "باربر شاپ · بیسمنٹ B1", tagline: "ہر بار، بہترین۔",
    aboutDefault: "کلاسک کٹنگ، شارپ فیڈ اور گرم تولیے کے ساتھ استرے کی شیو، تسلی سے کام کرنے والے باربرز کے ہاتھوں۔ آن لائن بکنگ کریں یا گھر بیٹھے لائن میں شامل ہوں اور اپنی باری پر آئیں۔",
    bookNow: "ابھی بکنگ کریں", joinLine: "لائن میں شامل ہوں", whatsapp: "واٹس ایپ کریں",
    servicesTitle: "سروسز اور قیمتیں", servicesSub: "قیمتیں سیدھی دکان سے آتی ہیں، اس لیے ہمیشہ تازہ ہوتی ہیں۔",
    memberTitle: "ماہانہ ممبرشپ", memberText: "استرا ماہانہ: 2 کٹنگ اور داڑھی جتنی بار چاہیں، 2,500 روپے۔ ماہانہ پلس: 4 کٹنگ، 4,500 روپے۔",
    groomTitle: "دولہا اور تقریب پیکج", groomText: "دولہے کے لیے کٹنگ، شیو، فیشل، گرم تولیہ اور سٹائلنگ، اور بھائیوں دوستوں کے لیے کٹنگ۔ ایپ میں قیمت پوچھیں۔",
    rewardTitle: "مفت کٹنگ انعام", rewardText: "ہر وزٹ پر ایک سٹیمپ۔ دس سٹیمپ پر اگلی کٹنگ مفت۔ دوست کو بتائیں اور دونوں کو کریڈٹ ملے۔",
    barbersTitle: "ہمارے باربر", chairN: "کرسی {n}", bookWith: "{name} کے ساتھ بکنگ", galleryTitle: "تصاویر",
    reviewsTitle: "گاہک کیا کہتے ہیں", reviewGoogle: "گوگل پر ریویو دیں", visitTitle: "ہم سے ملیں",
    addressDefault: "بیسمنٹ B1، کونے والی دکان۔ سیڑھیاں اتر کر گیلری میں۔", hours: "ہر روز کھلا",
    map: "گوگل میپس میں کھولیں", call: "کال کریں", appTitle: "استرا ایپ حاصل کریں",
    appText: "سیکنڈوں میں بکنگ، اپنے سٹیمپ اور مفت کٹنگ دیکھیں، اور ایپ سے اردو یا انگریزی میں بات کریں۔",
    android: "اینڈرائیڈ کے لیے ڈاؤن لوڈ", appWeb: "ایپ نہیں؟ اسی اکاؤنٹ سے براؤزر میں بکنگ کریں۔", openPortal: "ویب پورٹل کھولیں",
    ownerLogin: "مالک سائن ان", min: "منٹ", waitingNow: "ابھی {n} لوگ انتظار میں", noWait: "ابھی کوئی لائن نہیں، آ جائیں", to: "سے",
    langBtn: "English", sample: "دکان جڑنے تک نمونے کی قیمتیں اور باربر۔",
  },
};

const SAMPLE = {
  config: { texts: {}, site: {}, features: {}, theme: "brass" },
  site: {
    services: [
      { nameEn: "Hot towel", nameUr: "گرم تولیہ", price: 200, minutes: 10 },
      { nameEn: "Beard trim", nameUr: "داڑھی", price: 400, minutes: 15 },
      { nameEn: "Straight-razor shave", nameUr: "شیو", price: 500, minutes: 20 },
      { nameEn: "Kids cut", nameUr: "بچوں کا کٹ", price: 600, minutes: 25 },
      { nameEn: "Haircut", nameUr: "ہیئر کٹ", price: 800, minutes: 30 },
      { nameEn: "Fade", nameUr: "فیڈ", price: 1000, minutes: 40 },
    ],
    barbers: [
      { id: "ali", name: "Ali", rating: 4.9, chair: 1 },
      { id: "bilal", name: "Bilal", rating: 4.7, chair: 2 },
      { id: "usman", name: "Usman", rating: 4.8, chair: 3 },
    ],
    reviews: [
      { stars: 5, comment: "Best fade I have had in years. Ali took his time.", name: "Hamza", barber: "Ali" },
      { stars: 5, comment: "Clean shop, hot towel shave was excellent.", name: "Saad", barber: "Usman" },
    ],
    openHour: 10, closeHour: 22, waiting: 2,
  },
};

const THEMES = {
  brass: ["#17191E", "#22252C", "#33373F", "#C9A45C", "#8A6A2B", "#F4EFE6", "#B9B3A8"],
  royal: ["#111827", "#1C2537", "#2E3A52", "#D4AF37", "#8C7320", "#F3F4F6", "#A9B1C2"],
  emerald: ["#0F1D19", "#182A25", "#284039", "#5CC9A0", "#2E7D62", "#EFF6F2", "#A6BDB4"],
  crimson: ["#1A1315", "#261C1F", "#3B2C30", "#E07A5F", "#9C4A35", "#F7EFEC", "#C2B1AC"],
  ivory: ["#F4EFE6", "#FFFBF4", "#DDD3C2", "#8A6A2B", "#6B5020", "#17191E", "#5E5A52"],
};

// --- Firestore REST values to plain JSON -----------------------------------
function plain(v) {
  if (!v || typeof v !== "object") return null;
  if ("stringValue" in v) return v.stringValue;
  if ("integerValue" in v) return Number(v.integerValue);
  if ("doubleValue" in v) return v.doubleValue;
  if ("booleanValue" in v) return v.booleanValue;
  if ("timestampValue" in v) return v.timestampValue;
  if ("nullValue" in v) return null;
  if ("arrayValue" in v) return (v.arrayValue.values || []).map(plain);
  if ("mapValue" in v) return fields(v.mapValue.fields);
  return null;
}
function fields(f) {
  const out = {};
  for (const [k, v] of Object.entries(f || {})) out[k] = plain(v);
  return out;
}
async function doc(path) {
  const url = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(cfg.projectId)}/databases/(default)/documents/${path}?key=${encodeURIComponent(cfg.apiKey || "")}`;
  const r = await fetch(url);
  if (r.status === 404) return {};
  if (!r.ok) throw new Error(`${path}: ${r.status}`);
  return fields((await r.json()).fields);
}

// --- Rendering -------------------------------------------------------------
let lang = localStorage.getItem("ustara.lang") || ((navigator.language || "").startsWith("ur") ? "ur" : "en");
// Live sites start from the page's own text until the shop's data arrives.
let data = cfg.projectId ? { config: {}, site: {} } : SAMPLE;

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const rs = (n) => `Rs ${Math.round(n).toLocaleString("en-US")}`;
const t = (k, vars = {}) => (T[lang][k] ?? T.en[k] ?? k).replace(/\{(\w+)\}/g, (_, v) => vars[v] ?? "");
const safeUrl = (u) => (/^https?:\/\//i.test(u || "") ? u : "");
const digits = (p) => {
  let d = String(p || "").replace(/\D/g, "");
  if (d.startsWith("0")) d = "92" + d.slice(1);
  return d;
};
const hourText = (h) => `${h % 12 === 0 ? 12 : h % 12} ${h < 12 ? "am" : "pm"}`;

function render() {
  const c = data.config || {};
  const s = data.site || {};
  const site = c.site || {};
  const texts = (c.texts || {})[lang] || {};
  const features = c.features || {};
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ur" ? "rtl" : "ltr";

  const theme = THEMES[c.theme] || THEMES.brass;
  const root = document.documentElement.style;
  ["--charcoal", "--raised", "--line", "--brass", "--dark-brass", "--ivory", "--muted"].forEach((v, i) => root.setProperty(v, theme[i]));

  for (const el of document.querySelectorAll("[data-t]")) el.textContent = t(el.dataset.t, { n: el.dataset.n });
  $("lang").textContent = t("langBtn");
  $("lang").lang = lang === "ur" ? "en" : "ur";

  // Owner's own words from Backoffice win over the built-in ones.
  const name = texts.appName || "USTARA";
  $("brand-name").textContent = name;
  $("hero-name").textContent = name;
  $("foot-name").textContent = `${name} ${lang === "ur" ? "" : "Barber Co."}`.trim();
  if (texts.tagline) for (const el of document.querySelectorAll('[data-t="tagline"]')) el.textContent = texts.tagline;
  document.title = `${name} | ${texts.tagline || t("tagline")}`;
  if (c.logoUrl && safeUrl(c.logoUrl)) $("logo").src = c.logoUrl;

  const about = lang === "ur" ? site.aboutUr : site.aboutEn;
  if (about) $("about").textContent = about;
  const offer = lang === "ur" ? site.offerUr || site.offerEn : site.offerEn || site.offerUr;
  $("offer").hidden = !offer;
  $("offer-text").textContent = offer || "";

  // Book and queue buttons follow the owner's switches.
  $("book").hidden = features["web.booking"] === false || features["customer.book"] === false;
  $("queue").hidden = features["web.queue"] === false || features["customer.queue"] === false;
  for (const id of ["book", "queue"]) $(id).href = APP_URL;
  const wa = digits(site.whatsapp);
  $("whatsapp").href = wa ? `https://wa.me/${wa}` : "#visit";
  $("whatsapp").hidden = !wa && !!cfg.projectId;

  if (typeof s.waiting === "number") {
    $("live").hidden = false;
    $("live-text").textContent = s.waiting > 0 ? t("waitingNow", { n: s.waiting }) : t("noWait");
  }

  if (Array.isArray(s.services) && s.services.length) {
    $("service-list").innerHTML = s.services
      .map((x) => `<li><span class="sv-name">${esc(lang === "ur" ? x.nameUr || x.nameEn : x.nameEn)}</span><span class="sv-time">${esc(x.minutes)} ${t("min")}</span><span class="sv-price">${rs(x.price)}</span></li>`)
      .join("");
  }

  if (Array.isArray(s.barbers) && s.barbers.length) {
    $("barber-list").innerHTML = s.barbers
      .map((b) => {
        const pic = safeUrl(b.photoUrl) ? `<img src="${esc(b.photoUrl)}" alt="" loading="lazy">` : `<div class="ph">${esc((b.name || "?").charAt(0))}</div>`;
        const stars = typeof b.rating === "number" ? `<p class="stars">★ ${b.rating.toFixed(1)}</p>` : "";
        const chair = b.chair ? `<p class="muted">${esc(t("chairN", { n: b.chair }))}</p>` : "";
        const book = $("book").hidden ? "" : `<a class="btn small outline" href="${esc(APP_URL)}">${esc(t("bookWith", { name: b.name }))}</a>`;
        return `<article class="barber">${pic}<h3>${esc(b.name)}</h3>${chair}${stars}${book}</article>`;
      })
      .join("");
  }

  // Real photos replace the brand artwork as soon as the owner adds them.
  const photos = (site.gallery || []).filter(safeUrl);
  if (photos.length) $("gallery-list").innerHTML = photos.map((u) => `<img src="${esc(u)}" alt="" loading="lazy">`).join("");

  const reviews = s.reviews || [];
  $("reviews").hidden = !reviews.length;
  $("review-list").innerHTML = reviews
    .map((r) => `<blockquote class="review"><div class="stars">${"★".repeat(r.stars || 5)}</div><p>${esc(r.comment)}</p><footer class="muted small">${esc(r.name)}${r.barber ? ` · ${esc(r.barber)}` : ""}</footer></blockquote>`)
    .join("");
  const g = safeUrl(site.googleReviewUrl);
  $("google-review").hidden = !g;
  if (g) $("google-review").href = g;

  if (site.address) $("address").textContent = site.address;
  $("directions").textContent = site.directions || "";
  $("hours").textContent = `${hourText(s.openHour ?? 10)} ${t("to")} ${hourText(s.closeHour ?? 22)}`;
  const map = safeUrl(site.mapsUrl);
  $("map").hidden = !map;
  if (map) $("map").href = map;
  const phone = digits(site.phone);
  $("call").hidden = !phone;
  if (phone) $("call").href = `tel:+${phone}`;
  $("social").innerHTML = [
    ["Instagram", site.instagram],
    ["TikTok", site.tiktok],
    ["Facebook", site.facebook],
  ]
    .filter(([, u]) => safeUrl(u))
    .map(([n, u]) => `<a href="${esc(u)}" rel="noopener" target="_blank">${n}</a>`)
    .join("");

  // Google reads this: name, prices, hours, address.
  const ld = JSON.parse($("ld").textContent);
  ld.name = `${name} Barber Co.`;
  if (site.address) ld.address.streetAddress = site.address;
  if (phone) ld.telephone = `+${phone}`;
  ld.openingHours = `Mo-Su ${String(s.openHour ?? 10).padStart(2, "0")}:00-${String(s.closeHour ?? 22).padStart(2, "0")}:00`;
  if (s.services?.length) {
    const prices = s.services.map((x) => x.price);
    ld.priceRange = `${rs(Math.min(...prices))} - ${rs(Math.max(...prices))}`;
  }
  ld.sameAs = [site.instagram, site.tiktok, site.facebook].filter(safeUrl);
  $("ld").textContent = JSON.stringify(ld);
}

$("lang").addEventListener("click", () => {
  lang = lang === "ur" ? "en" : "ur";
  localStorage.setItem("ustara.lang", lang);
  render();
});
$("year").textContent = String(new Date().getFullYear());

async function load() {
  if (!cfg.projectId) {
    data = SAMPLE;
    render();
    console.info(T.en.sample);
    return;
  }
  try {
    const [config, site] = await Promise.all([doc("config/app"), doc("public/site")]);
    data = { config, site };
  } catch (e) {
    console.warn("Live shop data not available yet", e);
    data = { config: {}, site: {} };
  }
  render();
}

render();
load();
// Keep the "waiting now" count fresh while the page is open.
if (cfg.projectId) setInterval(() => doc("public/site").then((site) => { data.site = site; render(); }).catch(() => {}), 120000);
