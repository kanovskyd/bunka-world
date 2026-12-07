/* bunka.world – home page: carousel, map, filter */
{
  const checked = new Set();          // "era:type" keys (or "other")
  const closed = new Set(CATEGORIES.map(c => c.id));           // collapsed groups in the filter

  /* ---------- Carousel ---------- */
  // Shows `perView` objects starting at `start`; arrows move one object, looping round.
  const track = document.getElementById("track");
  let start = 0, lastDir = 0;
  const perView = () => innerWidth > 1000 ? 4 : innerWidth > 600 ? 2 : 1;

  function renderCarousel() {
    const n = Math.min(perView(), OBJECTS.length);
    track.style.setProperty("--n", n);
    const shown = Array.from({ length: n }, (_, i) => OBJECTS[(start + i) % OBJECTS.length]);
    track.className = "track" + (lastDir > 0 ? " from-right" : lastDir < 0 ? " from-left" : "");
    track.innerHTML = shown.map(o => `
      <a class="card" href="object.html?id=${encodeURIComponent(o.id)}">
        ${photo(o)}
        <h3>${esc(o.name)}</h3>
      </a>`).join("");
    fitTitles();
  }

  // Measure every object's title at the current card width and give all title
  // boxes the tallest height, so browsing never changes the carousel's height.
  function fitTitles() {
    const card = track.querySelector(".card");
    if (!card) return;
    const probe = document.createElement("div");
    probe.className = "track";
    probe.setAttribute("aria-hidden", "true");
    probe.style.cssText = `position:absolute;visibility:hidden;left:-9999px;top:0;display:block;width:${card.offsetWidth}px`;
    probe.innerHTML = OBJECTS.map(o => `<div class="card"><h3 style="min-height:0">${esc(o.name)}</h3></div>`).join("");
    document.body.appendChild(probe);
    const max = Math.max(...[...probe.querySelectorAll("h3")].map(h => h.getBoundingClientRect().height));
    probe.remove();
    track.style.setProperty("--title-h", Math.ceil(max) + "px");
  }
  if (document.fonts) document.fonts.ready.then(fitTitles);

  function step(dir) {
    start = (start + dir + OBJECTS.length) % OBJECTS.length;
    lastDir = dir;
    renderCarousel();
    lastDir = 0;
  }
  let lastPer = perView();
  addEventListener("resize", () => {
    if (perView() !== lastPer) { lastPer = perView(); lastDir = 0; renderCarousel(); }
    else fitTitles();
  });
  document.getElementById("prev").addEventListener("click", () => step(-1));
  document.getElementById("next").addEventListener("click", () => step(1));
  track.addEventListener("keydown", e => {
    if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
    if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
  });

  /* ---------- Map ---------- */
  let map = null;
  const markers = {};
  const pinIcon = window.L && L.divIcon({ className: "", html: '<div class="pin"></div>', iconSize: [26, 26], iconAnchor: [13, 30], popupAnchor: [0, -30] });

  function popupHtml(o) {
    return `<b>${esc(o.name)}</b>${esc(o.address)}<br>
      <a href="object.html?id=${encodeURIComponent(o.id)}">${esc(t("detail"))}</a>`;
  }

  if (window.L) {
    map = L.map("map", { scrollWheelZoom: false }).setView([50.08, 14.42], 8);
    const osmAttr = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>';
    const key = (window.MAP_CONFIG && MAP_CONFIG.cartoKey || "").trim();
    if (key) {
      // CARTO Voyager tiles with the site's own key (see js/config.js)
      L.tileLayer(`https://basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}.png?key=${encodeURIComponent(key)}`, {
        maxZoom: 19,
        attribution: osmAttr + ' &copy; <a href="https://carto.com/attributions">CARTO</a>'
      }).addTo(map);
    } else if (location.protocol === "file:") {
      // OpenStreetMap blocks tile requests from pages opened straight from disk.
      const note = L.control({ position: "topright" });
      note.onAdd = () => {
        const d = L.DomUtil.create("div", "map-note");
        d.innerHTML = "<b>The map background can’t load when the page is opened as a file.</b>" +
          "Double-click <code>start-windows.bat</code> or <code>start-mac.command</code> in the site folder, " +
          "or upload the site to a web server.";
        return d;
      };
      note.addTo(map);
    } else {
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19, referrerPolicy: "strict-origin-when-cross-origin", attribution: osmAttr
      }).addTo(map);
    }
    map.on("focus", () => map.scrollWheelZoom.enable());
    map.on("blur", () => map.scrollWheelZoom.disable());
    OBJECTS.forEach(o => {
      markers[o.id] = L.marker([o.lat, o.lng], { icon: pinIcon, title: o.name }).bindPopup(popupHtml(o));
    });
  } else {
    document.getElementById("map").textContent = "Map could not be loaded.";
  }

  /* ---------- Filter ---------- */
  const visible = o => checked.size === 0 || o.cats.some(c => checked.has(c));

  function updateMap(refit) {
    const shown = OBJECTS.filter(visible);
    if (map) {
      OBJECTS.forEach(o => {
        const m = markers[o.id];
        m.setPopupContent(popupHtml(o));
        if (shown.includes(o)) m.addTo(map); else m.remove();
      });
      if (refit && shown.length) {
        map.fitBounds(L.latLngBounds(shown.map(o => [o.lat, o.lng])), { padding: [60, 60], maxZoom: 11 });
      }
    }
    document.getElementById("count").textContent = `${t("shown")}: ${shown.length} / ${OBJECTS.length}`;
  }

  const keysOf = cat => cat.types.length ? cat.types.map(ty => `${cat.id}:${ty}`) : [cat.id];
  const arrow = '<svg viewBox="0 0 18 14" aria-hidden="true"><path d="M0 0h18L9 14z"/></svg>';

  function renderFilter() {
    const root = document.getElementById("filter-list");
    root.innerHTML = CATEGORIES.map(cat => {
      const sub = cat.types.length ? `
        <ul class="sub" id="sub-${cat.id}">
          ${cat.types.map(ty => `
            <li><label class="row">
              <input type="checkbox" data-key="${cat.id}:${ty}" ${checked.has(`${cat.id}:${ty}`) ? "checked" : ""}>
              ${esc(TYPE_LABELS[ty][LANG])}
            </label></li>`).join("")}
        </ul>` : "";
      const tog = cat.types.length
        ? `<button class="toggle" type="button" aria-controls="sub-${cat.id}" aria-expanded="${!closed.has(cat.id)}" aria-label="${esc(cat.label[LANG])}">${arrow}</button>`
        : "";
      return `<li class="grp ${closed.has(cat.id) ? "closed" : ""}" data-cat="${cat.id}">
        <div class="row"><label class="row"><input type="checkbox" data-parent="${cat.id}"> ${esc(cat.label[LANG])}</label>${tog}</div>
        ${sub}</li>`;
    }).join("");
    syncParents();
  }

  function syncParents() {
    CATEGORIES.forEach(cat => {
      const box = document.querySelector(`[data-parent="${cat.id}"]`);
      const keys = keysOf(cat);
      const n = keys.filter(k => checked.has(k)).length;
      box.checked = n === keys.length;
      box.indeterminate = n > 0 && n < keys.length;
    });
  }

  const list = document.getElementById("filter-list");
  list.addEventListener("change", e => {
    const el = e.target;
    if (el.dataset.key) {
      el.checked ? checked.add(el.dataset.key) : checked.delete(el.dataset.key);
    } else if (el.dataset.parent) {
      const cat = CATEGORIES.find(c => c.id === el.dataset.parent);
      keysOf(cat).forEach(k => el.checked ? checked.add(k) : checked.delete(k));
      list.querySelectorAll(`#sub-${cat.id} input`).forEach(i => { i.checked = el.checked; });
    }
    syncParents();
    updateMap(true);
  });
  list.addEventListener("click", e => {
    const btn = e.target.closest(".toggle");
    if (!btn) return;
    const grp = btn.closest(".grp");
    const id = grp.dataset.cat;
    closed.has(id) ? closed.delete(id) : closed.add(id);
    grp.classList.toggle("closed", closed.has(id));
    btn.setAttribute("aria-expanded", !closed.has(id));
  });
  document.getElementById("clear").addEventListener("click", () => {
    checked.clear();
    renderFilter();
    updateMap(true);
  });

  /* ---------- Init ---------- */
  // Each part runs on its own, so an error in one never blanks the others.
  const safe = fn => { try { fn(); } catch (e) { console.error(e); } };
  onLangChange(() => {
    safe(renderFilter);
    safe(renderCarousel);
    safe(() => {
      document.getElementById("prev").setAttribute("aria-label", t("prev"));
      document.getElementById("next").setAttribute("aria-label", t("next"));
    });
    safe(() => updateMap(false));
  });
  applyLang();
  safe(() => updateMap(true));
}
