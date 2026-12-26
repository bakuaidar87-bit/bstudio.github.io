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

window.PROJECTS = [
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