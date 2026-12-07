/* bunka.world – shared: language switch, UI strings, helpers */

const STRINGS = {
  home:     { cs: "Domů", en: "Home" },
  objects:  { cs: "Objekty", en: "Objects" },
  about:    { cs: "O nás", en: "About" },
  contact:  { cs: "Kontakt", en: "Contact" },
  homeH1:   { cs: "Vojenské objekty na mapě", en: "Military sites on the map" },
  tagline:  { cs: "Bunkry, kryty a vojenská muzea v Česku", en: "Bunkers, shelters and military museums in Czechia" },
  aboutLead:{ cs: "Skupina kamarádů, který navštivuje a sbírá všechna místa v Česku spojená s naší historíí.", en: "A group of friends who visit and document all the places in the Czech Republic connected to our history." },
  contactLead: { cs: "Máte tip? Napište nám ho!", en: "Do you have a tip? Send it to us!" },
  desc_home:    { cs: "Interaktivní mapa bunkrů, krytů a vojenských muzeí v Česku – od první světové války po studenou válku.", en: "Interactive map of bunkers, shelters and military museums in Czechia – from the First World War to the Cold War." },
  desc_objects: { cs: "Všechna vojenskohistorická místa na bunka.world: bunkry, kryty, velitelská stanoviště, muzea a památníky v Česku.", en: "All military history sites on bunka.world: bunkers, shelters, command posts, museums and memorials in Czechia." },
  desc_about:   { cs: "O projektu bunka.world – průvodci po vojenskohistorických místech v Česku.", en: "About the bunka.world project – a guide to military history sites in Czechia." },
  metaObj:      { cs: "Adresa, poloha na mapě, web a popis místa.", en: "Address, map location, website and description." },
  desc_contact: { cs: "Sledujte bunka.world na sociálních sítích.", en: "Follow bunka.world on social media." },
  filter:   { cs: "Filtr", en: "Filter" },
  address:  { cs: "Adresa:", en: "Address:" },
  location: { cs: "Poloha:", en: "Location:" },
  web:      { cs: "Web:", en: "Web:" },
  photo:    { cs: "Foto", en: "Photo" },
  prev:     { cs: "Předchozí", en: "Previous" },
  next:     { cs: "Další", en: "Next" },
  detail:   { cs: "Detail →", en: "Details →" },
  clear:    { cs: "Zrušit filtr", en: "Clear filter" },
  shown:    { cs: "Zobrazeno", en: "Showing" },
  approx:   { cs: "(přibližně)", en: "(approx.)" },
  notfound: { cs: "Objekt nebyl nalezen.", en: "Object not found." },
  back:     { cs: "← Zpět na objekty", en: "← Back to objects" }
};

let LANG = (() => {
  try { return localStorage.getItem("bunka-lang") || "en"; } catch (e) { return "en"; }
})();

function t(key) { return (STRINGS[key] && STRINGS[key][LANG]) || key; }

function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

/* Object image: the real photo if the object has `img`, otherwise a coloured placeholder */
function photo(o) {
  if (o.img) {
    return `<div class="ph has-img"><img src="${esc(o.img)}" alt="${esc(o.name)}" loading="lazy"></div>`;
  }
  let h = 0;
  for (const ch of o.name) h = (h * 31 + ch.charCodeAt(0)) % 360;
  return `<div class="ph" role="img" aria-label="${esc(o.name)}" style="--h:${h}">
    <svg viewBox="0 0 24 24" width="44" height="44" aria-hidden="true"><path fill="currentColor" d="M21 5v14H3V5h18m0-2H3a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h18a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2Zm-7.1 8.1-3 3.9-2.1-2.6L6 17h12l-4.1-5.9ZM8 10.5A1.5 1.5 0 1 0 8 7.5a1.5 1.5 0 0 0 0 3Z"/></svg>
    <span>${esc(t("photo"))}</span></div>`;
}

/* Web address as a working link (adds https:// when it's missing) */
function webHref(w) { return /^https?:\/\//i.test(w) ? w : "https://" + w; }
function webText(w) { return w.replace(/^https?:\/\//i, "").replace(/\/$/, ""); }

/* Keep the page description (and its Open Graph copy) in the current language */
function setMeta(desc, title) {
  const set = (sel, v) => { const m = document.querySelector(sel); if (m && v) m.setAttribute("content", v); };
  set('meta[name="description"]', desc);
  set('meta[property="og:description"]', desc);
  set('meta[property="og:title"]', title || document.title);
  set('meta[property="og:locale"]', LANG === "cs" ? "cs_CZ" : "en_GB");
  set('meta[property="og:locale:alternate"]', LANG === "cs" ? "en_GB" : "cs_CZ");
}

/* Translate static [data-i18n] elements and wire up the cs/en switch */
const langListeners = [];
function onLangChange(fn) { langListeners.push(fn); }

function applyLang() {
  document.documentElement.lang = LANG;
  document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
  // <body data-page="objects"> gives the page title "Objects – bunka.world"
  const page = document.body.dataset.page;
  if (page) {
    document.title = `${t(page)} – bunka.world`;
    setMeta(t("desc_" + page));
  }
  document.querySelectorAll(".lang button").forEach(b => {
    b.classList.toggle("active", b.dataset.lang === LANG);
    b.setAttribute("aria-pressed", b.dataset.lang === LANG);
  });
  langListeners.forEach(fn => fn());
}

document.querySelectorAll(".lang button").forEach(b => b.addEventListener("click", () => {
  LANG = b.dataset.lang;
  try { localStorage.setItem("bunka-lang", LANG); } catch (e) {}
  applyLang();
}));
