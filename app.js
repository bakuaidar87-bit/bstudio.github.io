function makeArtwork(title, subtitle, c1, c2) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${c1}"/>
          <stop offset="100%" stop-color="${c2}"/>
        </linearGradient>
      </defs>
      <rect width="1200" height="800" fill="url(#g)"/>
      <circle cx="960" cy="180" r="240" fill="rgba(255,255,255,0.12)"/>
      <circle cx="240" cy="680" r="290" fill="rgba(0,0,0,0.25)"/>
      <text x="80" y="120" fill="rgba(255,255,255,0.75)" font-size="26" font-family="sans-serif" letter-spacing="5">B STUDIO · НАПРАВЛЕНИЕ ИНТЕРФЕЙСА</text>
      <text x="80" y="420" fill="#ffffff" font-size="84" font-weight="700" font-family="sans-serif">${title}</text>
      <text x="80" y="490" fill="rgba(255,255,255,0.88)" font-size="36" font-family="sans-serif">${subtitle}</text>
    </svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg.trim());
}

const PROJECTS = [
  {
    id: "inache-fest",
    title: "ИНАЧЕ",
    subtitle: "Фестиваль цифрового искусства",
    category: "События и афиша",
    type: "Флагман",
    year: 2026,
    popularity: 98,
    views: 420,
    image: makeArtwork("ИНАЧЕ", "Программа, тайминг и спикеры", "#450a0a", "#e11d48"),
    description: "Контрастный лендинг события с расписанием по часам, блоками инсталляций и быстрой записью гостей."
  },
  {
    id: "studio-365",
    title: "365 DAYS",
    subtitle: "Студия услуг, обучение и магазин",
    category: "Услуги и студия",
    type: "Коммерческий",
    year: 2026,
    popularity: 95,
    views: 370,
    image: makeArtwork("365 DAYS", "Каталог услуг и витрина", "#0f172a", "#0f766e"),
    description: "Структурный сайт студии с карточками услуг, ценами, курсами обучения и блоком продаж."
  },
  {
    id: "dub-i-elka",
    title: "ДУБ И ЁЛКА",
    subtitle: "Сезонная афиша и календарь",
    category: "События и афиша",
    type: "Коммерческий",
    year: 2026,
    popularity: 94,
    views: 345,
    image: makeArtwork("ДУБ И ЁЛКА", "Афиша по дням и площадки", "#14532d", "#dc2626"),
    description: "Светлый сценарий городской ярмарки с интерактивным календарём дат, мастер-классами и маршрутом."
  },
  {
    id: "tochka-rosta",
    title: "ТОЧКАРОСТА",
    subtitle: "Точка роста",
    category: "Бизнес и рост",
    type: "Флагман",
    year: 2026,
    popularity: 97,
    views: 410,
    image: makeArtwork("ТОЧКАРОСТА", "Красиво. Удобно. Со смыслом.", "#1e3a8a", "#5b21b6"),
    description: "Презентация роста для бизнеса: понятные метрики, этапы масштабирования и сильный первый экран."
  },
  {
    id: "teplyy-dom",
    title: "ТЁПЛЫЙДОМ.",
    subtitle: "Тёплый дом",
    category: "Дом и комфорт",
    type: "Флагман",
    year: 2025,
    popularity: 93,
    views: 310,
    image: makeArtwork("ТЁПЛЫЙДОМ.", "Каталог решений и расчёты", "#7c2d12", "#c2410c"),
    description: "Каталог домов и инженерных решений с акцентом на тепло, материалы и прозрачную смету."
  },
  {
    id: "kofe-i-forma",
    title: "КОФЕ И ФОРМА",
    subtitle: "Городская кофейня и предзаказ",
    category: "Услуги и студия",
    type: "Коммерческий",
    year: 2025,
    popularity: 88,
    views: 225,
    image: makeArtwork("КОФЕ И ФОРМА", "Меню, точки и подписка", "#292524", "#b45309"),
    description: "Лендинг локального бренда с быстрым меню, картой точек и сценарием утреннего заказа."
  },
  {
    id: "remont-pro",
    title: "РЕМОНТ ПРО",
    subtitle: "Калькулятор и портфолио квартир",
    category: "Дом и комфорт",
    type: "Концепт",
    year: 2024,
    popularity: 85,
    views: 190,
    image: makeArtwork("РЕМОНТ ПРО", "Этапы работ и честные сметы", "#1e293b", "#38bdf8"),
    description: "Понятный сайт ремонтной команды с разбором пакетов, сроков и примеров планировок."
  },
  {
    id: "bilet-flow",
    title: "БИЛЕТ ФЛОУ",
    subtitle: "Сервис бронирования событий",
    category: "Бизнес и рост",
    type: "Концепт",
    year: 2024,
    popularity: 84,
    views: 178,
    image: makeArtwork("БИЛЕТ ФЛОУ", "Выбор мест за 30 секунд", "#312e81", "#e11d48"),
    description: "Концепт афиши и покупки билетов без лишних шагов с фильтрами по жанру и дате."
  }
];

const STORAGE_KEYS = {
  favorites: "b_studio_favorites_v2",
  recent: "b_studio_recent_v2",
  theme: "b_studio_theme_v2",
  view: "b_studio_view_v2"
};

const loadJSON = (k, f) => { try { return JSON.parse(localStorage.getItem(k)) ?? f; } catch { return f; } };
const saveJSON = (k, v) => localStorage.setItem(k, JSON.stringify(v));

const state = {
  favorites: loadJSON(STORAGE_KEYS.favorites, []),
  recent: loadJSON(STORAGE_KEYS.recent, []),
  theme: localStorage.getItem(STORAGE_KEYS.theme) || "dark",
  view: localStorage.getItem(STORAGE_KEYS.view) || "grid",
  favOnly: false, search: "", category: "all", type: "all", minPop: 0, year: "all", sort: "newest",
  activeProjectId: null
};

const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];

function toast(msg) {
  const el = document.createElement("div");
  el.className = "toast"; el.textContent = msg;
  $("#toastContainer").appendChild(el);
  setTimeout(() => el.remove(), 2600);
}

function applyTheme(theme) {
  state.theme = theme;
  document.documentElement.dataset.theme = theme;
  localStorage.setItem(STORAGE_KEYS.theme, theme);
}

function getFilteredProjects() {
  const q = state.search.trim().toLowerCase();
  const list = PROJECTS.filter((p) => {
    const matchQ = !q || [p.title, p.subtitle, p.description, p.category].some((f) => f.toLowerCase().includes(q));
    const matchFav = !state.favOnly || state.favorites.includes(p.id);
    const matchCat = state.category === "all" || p.category === state.category;
    const matchType = state.type === "all" || p.type === state.type;
    const matchPop = p.popularity >= state.minPop;
    const matchYear = state.year === "all" || String(p.year) === state.year;
    return matchQ && matchFav && matchCat && matchType && matchPop && matchYear;
  });
  const sorters = {
    newest: (a, b) => b.year - a.year,
    oldest: (a, b) => a.year - b.year,
    popular: (a, b) => b.popularity - a.popularity,
    title: (a, b) => a.title.localeCompare(b.title, "ru")
  };
  return list.sort(sorters[state.sort] || sorters.newest);
}

function renderGallery() {
  const gallery = $("#gallery");
  gallery.className = `gallery view-${state.view}`;
  const items = getFilteredProjects();
  $("#projectsTotalBadge").textContent = String(PROJECTS.length).padStart(2, "0");
  $("#resultsCount").textContent = `Показано: ${items.length} проектов`;
  $("#favCountBadge").textContent = state.favorites.length;

  if (!items.length) {
    gallery.innerHTML = `<div class="card-box"><p>По текущим фильтрам проекты не найдены.</p></div>`;
    return;
  }

  gallery.innerHTML = items.map((p) => {
    const isFav = state.favorites.includes(p.id);
    return `
      <article class="card" data-tilt data-id="${p.id}">
        <div class="card-media" data-open="${p.id}"><img src="${p.image}" alt="${p.title}" loading="lazy" /></div>
        <div class="card-body">
          <div class="card-top"><span class="tag">${p.category}</span><span class="tag tag-soft">${p.year} · ★ ${p.popularity}</span></div>
          <h3>${p.title}</h3>
          <div class="card-sub">${p.subtitle}</div>
          <p class="card-desc">${p.description}</p>
          <div class="card-footer">
            <button class="link-btn" data-open="${p.id}">Открыть кейс →</button>
            <div>
              <button class="icon-btn" data-copy="${p.id}" title="Копировать ссылку">🔗</button>
              <button class="fav-btn ${isFav ? "active" : ""}" data-fav="${p.id}" title="В избранное">★</button>
            </div>
          </div>
        </div>
      </article>`;
  }).join("");
  bindTilt();
}

function renderRecent() {
  const wrap = $("#recentSection");
  const items = state.recent.map((id) => PROJECTS.find((p) => p.id === id)).filter(Boolean);
  if (!items.length) return wrap.classList.add("hidden");
  wrap.classList.remove("hidden");
  $("#recentList").innerHTML = items.map((p) => `
    <div class="recent-chip" data-open="${p.id}"><img src="${p.image}" alt="${p.title}" loading="lazy" /><span>${p.title}</span></div>`).join("");
}

function toggleFav(id) {
  const i = state.favorites.indexOf(id);
  if (i >= 0) { state.favorites.splice(i, 1); toast("Убрано из избранного"); }
  else { state.favorites.push(id); toast("Добавлено в избранное"); }
  saveJSON(STORAGE_KEYS.favorites, state.favorites);
  renderGallery(); syncModalFav();
}

function projectUrl(id) {
  const url = new URL(window.location.href);
  url.hash = `project=${encodeURIComponent(id)}`;
  return url.toString();
}

async function copyProjectLink(id) {
  try { await navigator.clipboard.writeText(projectUrl(id)); } catch {}
  toast("Ссылка на проект скопирована");
}

async function shareProject(id) {
  const p = PROJECTS.find((x) => x.id === id);
  if (!p) return;
  if (navigator.share) {
    try { await navigator.share({ title: `${p.title} — B STUDIO`, text: p.description, url: projectUrl(id) }); return; } catch {}
  }
  copyProjectLink(id);
}

function openModal(id) {
  const p = PROJECTS.find((x) => x.id === id);
  if (!p) return;
  state.activeProjectId = id;
  p.views += 1;
  state.recent = [id, ...state.recent.filter((x) => x !== id)].slice(0, 6);
  saveJSON(STORAGE_KEYS.recent, state.recent);
  renderRecent();

  $("#modalImage").src = p.image; $("#modalImage").alt = p.title;
  $("#modalCategory").textContent = p.category; $("#modalType").textContent = p.type; $("#modalDate").textContent = String(p.year);
  $("#modalTitle").textContent = p.title; $("#modalSubtitle").textContent = p.subtitle; $("#modalDescription").textContent = p.description;
  $("#modalPopularity").textContent = p.popularity; $("#modalViews").textContent = p.views;
  syncModalFav();
  $("#projectModal").classList.remove("hidden");
  history.replaceState(null, "", `#project=${encodeURIComponent(id)}`);
}

function syncModalFav() {
  const active = state.favorites.includes(state.activeProjectId);
  $("#modalFavBtn").textContent = active ? "★ В избранном" : "★ В избранное";
}

function stepModal(delta) {
  const list = getFilteredProjects();
  if (!list.length) return;
  const idx = list.findIndex((p) => p.id === state.activeProjectId);
  openModal(list[(idx + delta + list.length) % list.length].id);
}

function closeModals() {
  ["#projectModal", "#cmdPalette", "#drawerMenu"].forEach((s) => $(s).classList.add("hidden"));
  state.activeProjectId = null;
}

function openCmd() {
  $("#cmdPalette").classList.remove("hidden");
  $("#cmdInput").value = "";
  renderCmd("");
  setTimeout(() => $("#cmdInput").focus(), 20);
}

function renderCmd(query) {
  const q = query.trim().toLowerCase();
  const commands = [
    { label: "Переключить тему", kbd: "Theme", run: () => applyTheme(state.theme === "dark" ? "light" : "dark") },
    { label: "Только избранное", kbd: "Fav", run: () => { state.favOnly = !state.favOnly; renderGallery(); } },
    { label: "Написать в Telegram @gemboy1", kbd: "TG", run: () => window.open("https://t.me/gemboy1", "_blank", "noopener") },
    ...PROJECTS.map((p) => ({ label: `Проект: ${p.title}`, kbd: p.category, run: () => openModal(p.id) }))
  ].filter((c) => !q || c.label.toLowerCase().includes(q));

  $("#cmdList").innerHTML = commands.slice(0, 10).map((c) =>
    `<div class="cmd-item"><span>${c.label}</span><kbd>${c.kbd}</kbd></div>`).join("");
  $$("#cmdList .cmd-item").forEach((el, i) => el.addEventListener("click", () => { closeModals(); commands[i].run(); }));
}

function bindTilt() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  $$("[data-tilt]").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${(-y * 7).toFixed(2)}deg) rotateY(${(x * 7).toFixed(2)}deg) translateY(-4px)`;
    });
    card.addEventListener("mouseleave", () => { card.style.transform = ""; });
  });
}

function bindMagnetic() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  $$("[data-magnetic]").forEach((el) => {
    el.addEventListener("mousemove", (e) => {
      const r = el.getBoundingClientRect();
      el.style.transform = `translate(${((e.clientX - (r.left + r.width / 2)) * 0.25).toFixed(1)}px, ${((e.clientY - (r.top + r.height / 2)) * 0.25).toFixed(1)}px)`;
    });
    el.addEventListener("mouseleave", () => { el.style.transform = ""; });
  });
}

function initEffects() {
  const glow = $("#cursorGlow"), dot = $("#cursorDot");
  window.addEventListener("mousemove", (e) => { glow.style.left = dot.style.left = `${e.clientX}px`; glow.style.top = dot.style.top = `${e.clientY}px`; });
  document.addEventListener("mouseover", (e) => dot.classList.toggle("active", Boolean(e.target.closest("a, button, .card"))));
  window.addEventListener("scroll", () => {
    const y = window.scrollY;
    $$("[data-parallax]").forEach((el) => { el.style.transform = `translateY(${(y * Number(el.dataset.parallax)).toFixed(1)}px)`; });
  }, { passive: true });
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add("visible");
      en.target.querySelectorAll(".counter").forEach((c) => {
        if (c.dataset.done) return;
        c.dataset.done = "1";
        const target = Number(c.dataset.target);
        let cur = 0;
        const step = Math.max(1, Math.ceil(target / 35));
        const timer = setInterval(() => { cur = Math.min(target, cur + step); c.textContent = cur; if (cur >= target) clearInterval(timer); }, 28);
      });
    });
  }, { threshold: 0.12 });
  $$(".reveal").forEach((el) => io.observe(el));
  bindMagnetic();
}

function initEvents() {
  $("#themeToggle").addEventListener("click", () => applyTheme(state.theme === "dark" ? "light" : "dark"));
  $("#menuToggleBtn").addEventListener("click", () => $("#drawerMenu").classList.remove("hidden"));
  $("#openCmdBtn").addEventListener("click", openCmd);
  document.addEventListener("click", (e) => {
    if (e.target.dataset.close) return closeModals();
    const openId = e.target.closest("[data-open]")?.dataset.open;
    if (openId) return openModal(openId);
    const favId = e.target.closest("[data-fav]")?.dataset.fav;
    if (favId) return toggleFav(favId);
    const copyId = e.target.closest("[data-copy]")?.dataset.copy;
    if (copyId) return copyProjectLink(copyId);
  });
  $("#searchInput").addEventListener("input", (e) => { state.search = e.target.value; $("#clearSearchBtn").classList.toggle("hidden", !state.search); renderGallery(); });
  $("#clearSearchBtn").addEventListener("click", () => { $("#searchInput").value = ""; state.search = ""; $("#clearSearchBtn").classList.add("hidden"); renderGallery(); });
  $("#categoryFilter").addEventListener("change", (e) => { state.category = e.target.value; renderGallery(); });
  $("#typeFilter").addEventListener("change", (e) => { state.type = e.target.value; renderGallery(); });
  $("#popularityFilter").addEventListener("change", (e) => { state.minPop = Number(e.target.value); renderGallery(); });
  $("#dateFilter").addEventListener("change", (e) => { state.year = e.target.value; renderGallery(); });
  $("#sortSelect").addEventListener("change", (e) => { state.sort = e.target.value; renderGallery(); });
  $("#toggleFavOnlyBtn").addEventListener("click", () => { state.favOnly = !state.favOnly; toast(state.favOnly ? "Показано избранное" : "Показаны все проекты"); renderGallery(); });
  $("#resetFiltersBtn").addEventListener("click", () => {
    state.search = ""; state.category = "all"; state.type = "all"; state.minPop = 0; state.year = "all"; state.sort = "newest"; state.favOnly = false;
    $("#searchInput").value = ""; $("#categoryFilter").value = "all"; $("#typeFilter").value = "all"; $("#popularityFilter").value = "0"; $("#dateFilter").value = "all"; $("#sortSelect").value = "newest";
    renderGallery();
  });
  $$(".view-btn").forEach((btn) => btn.addEventListener("click", () => {
    state.view = btn.dataset.view; localStorage.setItem(STORAGE_KEYS.view, state.view);
    $$(".view-btn").forEach((b) => b.classList.toggle("active", b === btn)); renderGallery();
  }));
  $("#clearRecentBtn").addEventListener("click", () => { state.recent = []; saveJSON(STORAGE_KEYS.recent, []); renderRecent(); });
  $("#prevProjectBtn").addEventListener("click", () => stepModal(-1));
  $("#nextProjectBtn").addEventListener("click", () => stepModal(1));
  $("#modalFavBtn").addEventListener("click", () => state.activeProjectId && toggleFav(state.activeProjectId));
  $("#modalCopyBtn").addEventListener("click", () => state.activeProjectId && copyProjectLink(state.activeProjectId));
  $("#modalShareBtn").addEventListener("click", () => state.activeProjectId && shareProject(state.activeProjectId));
  $("#cmdInput").addEventListener("input", (e) => renderCmd(e.target.value));
  $("#contactForm").addEventListener("submit", (e) => { e.preventDefault(); e.target.reset(); toast("Заявка готова — напишите детали в @gemboy1"); });
  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); openCmd(); }
    if (e.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) { e.preventDefault(); $("#searchInput").focus(); }
    if (e.key === "Escape") closeModals();
    if (state.activeProjectId && e.key === "ArrowLeft") stepModal(-1);
    if (state.activeProjectId && e.key === "ArrowRight") stepModal(1);
  });
}

applyTheme(state.theme);
$$(".view-btn").forEach((b) => b.classList.toggle("active", b.dataset.view === state.view));
initEvents(); initEffects(); renderGallery(); renderRecent();
window.addEventListener("load", () => {
  setTimeout(() => $("#preloader").classList.add("done"), 450);
  const match = location.hash.match(/^#project=(.+)$/);
  if (match) openModal(decodeURIComponent(match[1]));
});
