// ─────────────────────────────────────────────────────────────
//  ALL SITE CONTENT LIVES HERE. Edit, then run:  node build.mjs
//  Every text has an `en` and a `ru` version.
// ─────────────────────────────────────────────────────────────

export const site = {
  url: "https://artj1.github.io/", // must end with "/"
  handle: "ARTJ1",
  // Search engine verification codes: paste only the code from content="..." (leave "" if unused)
  verify: { google: "", yandex: "", bing: "" },
  // IndexNow key (Bing, Yandex, Seznam, Naver): served as /<key>.txt, used by `node indexnow.mjs`
  indexNowKey: "73cde535d2999f51b213bb854ceaa62a",
  name: { en: "Artem Prosolenko", ru: "Артём Просоленко" },
  birthDate: "1995-12-09", // only the age is shown

  role: {
    en: "Developer of games, websites and tools for players",
    ru: "Разработчик игр, сайтов и программ для игроков",
  },
  description: {
    en: "Artem Prosolenko (ARTJ1) — developer. Games for Roku, Fire TV and iPhone, websites and free tools for players and streamers: OBS stats widget, DualSense Hub, WLMouse Hub, crosshair overlay.",
    ru: "Артём Просоленко (ARTJ1) — разработчик. Игры для Roku, Fire TV и iPhone, сайты и бесплатные программы для игроков и стримеров: виджет статистики OBS, DualSense Hub, WLMouse Hub, прицел.",
  },
  keywords: {
    en: "Artem Prosolenko, ARTJ1, developer, portfolio, Unity developer, BrightScript, Roku games, Fire TV games, OBS widget, DualSense Hub, WLMouse Hub, crosshair overlay, Hunt Showdown randomizer, Twitch extension",
    ru: "Артём Просоленко, ARTJ1, разработчик, портфолио, разработчик Unity, BrightScript, игры для Roku, игры для Fire TV, виджет OBS, DualSense Hub, WLMouse Hub, прицел, рандомайзер Hunt Showdown, расширение Twitch",
  },

  hero: {
    eyebrow: { en: "Artem Prosolenko · ARTJ1", ru: "Артём Просоленко · ARTJ1" },
    title: { en: ["Games and tools,", "down to the detail."], ru: ["Игры и программы", "с вниманием к деталям."] },
    lead: {
      en: "I build games and websites. In my spare time — free tools for gamers and streamers.",
      ru: "Пишу игры и сайты. В свободное время — бесплатные программы для геймеров и стримеров.",
    },
  },

  about: {
    paragraphs: {
      en: [
        "Games and websites are my job. I've written about twenty games for Roku in BrightScript, then rebuilt half of them in Unity for Fire TV, and made two more for iPhone. The rest of my time goes into tools for players and streamers — a crosshair of my own, a widget that keeps the score on stream by itself, apps for a gamepad and a mouse. I build each one the way I'd want it to be for myself.",
        "I studied at an art school, and it still shows: in an interface nothing is too small for me. Spacing, colour, motion, the way a button answers a press — that's what makes a program feel good to use, not just work.",
      ],
      ru: [
        "Игры и сайты — моя работа. Для Roku я написал на BrightScript около двадцати игр, половину из них потом переписал на Unity для Fire TV, и ещё две сделал для iPhone. Всё остальное время уходит на программы для игроков и стримеров: свой прицел, виджет, который сам ведёт счёт на стриме, приложения для геймпада и мыши. Каждую делаю такой, какой хотел бы видеть её сам.",
        "Я учился в художественной школе, и это до сих пор видно: в интерфейсе для меня нет мелочей. Отступы, цвет, анимация, то, как кнопка отвечает на нажатие, — из этого и складывается ощущение, что программой приятно пользоваться, а не просто можно.",
      ],
    },
    // a quiet hint, set smaller under the paragraphs
    hint: {
      en: "These days most of my time goes into StreamARTJ, my own streaming studio. And after that — games.",
      ru: "Сейчас почти всё время уходит на StreamARTJ — свою студию для стримов. А дальше — игры.",
    },
  },

  interests: [
    { icon: "gamepad", label: { en: "Games", ru: "Игры" } },
    { icon: "music", label: { en: "Music", ru: "Музыка" } },
    { icon: "guitar", label: { en: "Guitar", ru: "Гитара" } },
    { icon: "brush", label: { en: "Drawing", ru: "Рисование" } },
    { icon: "book", label: { en: "Books", ru: "Книги" } },
    { icon: "code", label: { en: "Code", ru: "Код" } },
  ],

  // ── PROJECTS ──
  // kind "showcase": big row with screenshots. shots.frame: "browser" (with address bar) or "app" (the app's own window).
  // Otherwise a small tile with a quiet illustration (visual).
  projects: [
    {
      id: "streamartj",
      kind: "showcase",
      soon: true,
      accent: "#ff453a",
      title: { en: "StreamARTJ", ru: "StreamARTJ" },
      kicker: { en: "Streaming studio", ru: "Студия для стримов" },
      tagline: { en: "The whole stream in one app.", ru: "Весь стрим — в одной программе." },
      description: {
        en: "My own streaming studio on the OBS engine. Everything people usually piece together from a dozen apps and plugins lives in one window — and moving over from OBS takes one click, with every scene.",
        ru: "Своя студия для стримов на движке OBS. Всё, что обычно собирают из десятка программ и плагинов, здесь в одном окне. Переезд из OBS — в один клик, со всеми сценами.",
      },
      features: [
        { title: { en: "Sound", ru: "Звук" }, text: { en: "A mixer and a processing rack, like a RodeCaster desk: 12 voice profiles, a 12-second mic auto-setup, and a preview that lets you hear yourself exactly the way viewers will.", ru: "Микшер и рэк обработки, как на пульте RodeCaster: 12 профилей голоса, автонастройка микрофона за 12 секунд и предпрослушивание — слышишь себя ровно так, как услышат зрители." } },
        { title: { en: "Light", ru: "Свет" }, text: { en: "Key Light, WLED and Yeelight on one desk and on a plan of the room. The lights change with your scenes and flash on a donation or a raid.", ru: "Key Light, WLED и Yeelight на одном пульте и на плане комнаты. Свет меняется вместе со сценами и вспыхивает на донат или рейд." } },
        { title: { en: "Integrations", ru: "Интеграции" }, text: { en: "Twitch, YouTube, Kick and VK Video Live in one chat feed, DonationAlerts and DonatePay, Now Playing, a go-live announcement and game stats. Tokens stay encrypted on your PC.", ru: "Twitch, YouTube, Kick и VK Video Live в одной ленте чата, DonationAlerts и DonatePay, «Сейчас играет», анонс начала стрима и статистика игры. Токены хранятся только на компьютере и зашифрованы." } },
        { title: { en: "Studio", ru: "Студия" }, text: { en: "Scenes, sources and the mixer on one screen, with live fps, latency and dropped frames on top.", ru: "Сцены, источники и микшер на одном экране, а сверху — fps, задержка и пропуски кадров в реальном времени." } },
      ],
      stats: [
        { value: "4", label: { en: "platforms, one chat", ru: "платформы в одном чате" } },
        { value: "12", label: { en: "sound profiles", ru: "профилей звука" } },
      ],
      stack: ["C++20", "C#", ".NET 10", "Avalonia", "libobs", "ONNX"],
      year: "2026",
      shots: {
        frame: "app",
        main: { src: "sartj-sound", alt: { en: "StreamARTJ sound studio: mixer, voice profiles and an effects rack", ru: "Студия звука в StreamARTJ: микшер, профили голоса и рэк эффектов" } },
        back: { src: "sartj-lights", alt: { en: "StreamARTJ light studio: lamp faders, a room plan, light scenes and reactions", ru: "Студия света в StreamARTJ: фейдеры ламп, план комнаты, сцены света и реакции" } },
        tiles: [
          { src: "sartj-integrations", alt: { en: "Integrations: Twitch, YouTube, Kick, VK Video Live, donations and game stats", ru: "Интеграции: Twitch, YouTube, Kick, VK Video Live, донаты и статистика игры" } },
          { src: "sartj-studio", alt: { en: "Main studio screen: scene, sources and mixer", ru: "Главный экран студии: сцена, источники и микшер" } },
        ],
      },
      links: {},
    },
    {
      id: "obs-widget",
      kind: "showcase",
      accent: "#bf5af2",
      icon: "icon-obs",
      title: { en: "Widget Stats", ru: "Widget Stats" },
      kicker: { en: "OBS Studio", ru: "OBS Studio" },
      tagline: { en: "A stream score that keeps itself.", ru: "Счёт на стриме, который ведётся сам." },
      description: {
        en: "An overlay for OBS: wins, losses and rank right on stream. In Overwatch 2 a built-in neural network spots “Victory” and “Defeat” on screen and updates the score without a click. Apex Legends, a web control panel and Stream Deck hotkeys are supported too.",
        ru: "Оверлей для OBS: победы, поражения и ранг прямо на стриме. В Overwatch 2 встроенная нейросеть сама замечает «Победа» и «Поражение» на экране и обновляет счёт без единого клика. Поддерживаются Apex Legends, веб-админка и горячие клавиши Stream Deck.",
      },
      stats: [
        { value: "19", label: { en: "layouts", ru: "макетов" } },
        { value: "48", label: { en: "skins", ru: "скинов" } },
      ],
      stack: ["Go", "JavaScript", "Lua", "OBS WebSocket"],
      year: "2025–2026",
      shots: {
        frame: "browser",
        url: "artj1.github.io/OBS-Stream-Widget-Statistics-v2",
        main: { src: "obs-hero", alt: { en: "Widget Stats page with a live widget", ru: "Страница Widget Stats с живым виджетом" } },
        tiles: [
          { src: "obs-skin-1", alt: { en: "Gold Rush skin", ru: "Скин Gold Rush" } },
          { src: "obs-skin-2", alt: { en: "Card layout, Sakura Dusk skin", ru: "Макет «Карточка», скин Sakura Dusk" } },
          { src: "obs-skin-3", alt: { en: "Scoreboard layout, Ocean Deep skin", ru: "Макет «Табло», скин Ocean Deep" } },
        ],
      },
      links: {
        demo: "https://artj1.github.io/OBS-Stream-Widget-Statistics-v2/docs/presentation/",
        download: "https://github.com/ARTJ1/OBS-Stream-Widget-Statistics-v2/releases/latest",
        repo: "https://github.com/ARTJ1/OBS-Stream-Widget-Statistics-v2",
      },
    },
    {
      id: "dualsense",
      kind: "showcase",
      accent: "#2997ff",
      title: { en: "DualSense Hub", ru: "DualSense Hub" },
      kicker: { en: "PS5 controller on Windows", ru: "Геймпад PS5 на Windows" },
      tagline: { en: "Feel every trigger pull.", ru: "Почувствуйте каждый спуск." },
      description: {
        en: "Adaptive triggers, battery with a time-left estimate, light bar and vibration — in one tidy app. It even adds trigger resistance to games that never had it: Elden Ring, Sekiro, Dark Souls.",
        ru: "Адаптивные триггеры, заряд с прогнозом времени, подсветка и вибрация — в одном аккуратном приложении. И даже добавляет сопротивление триггеров в игры, где его не было: Elden Ring, Sekiro, Dark Souls.",
      },
      stats: [
        { value: "86", label: { en: "trigger effects", ru: "эффектов триггеров" } },
        { value: "135", label: { en: "games", ru: "игр" } },
      ],
      stack: ["C#", ".NET", "WPF", "HID"],
      year: "2026",
      shots: { frame: "app", main: { src: "dualsense", alt: { en: "DualSense Hub main screen", ru: "Главный экран DualSense Hub" } } },
      links: { download: "https://github.com/ARTJ1/DualSenseHub/releases/latest", repo: "https://github.com/ARTJ1/DualSenseHub" },
    },
    {
      id: "wlmouse",
      kind: "showcase",
      accent: "#30d158",
      icon: "icon-wlmouse",
      title: { en: "WLMouse Hub", ru: "WLMouse Hub" },
      kicker: { en: "Gaming mice", ru: "Игровые мыши" },
      tagline: { en: "Your mouse, without the browser.", ru: "Ваша мышь — без браузера." },
      description: {
        en: "A native app for WLMOUSE mice: DPI, macros, lighting, the receiver screen and firmware updates — straight over USB. Every firmware packet is checked byte-for-byte against the official hub.",
        ru: "Нативное приложение для мышей WLMOUSE: DPI, макросы, подсветка, экран ресивера и обновление прошивки — напрямую по USB. Каждый пакет прошивки сверен байт в байт с официальным хабом.",
      },
      stats: [
        { value: "13", label: { en: "models", ru: "моделей" } },
        { value: "3", label: { en: "languages", ru: "языка" } },
      ],
      stack: ["C#", ".NET 9", "WPF", "USB HID"],
      year: "2026",
      shots: { frame: "app", main: { src: "wlmouse", alt: { en: "WLMouse Hub with a HUAN mouse connected", ru: "WLMouse Hub с подключённой мышью HUAN" } } },
      links: { download: "https://github.com/ARTJ1/WLMouseHub/releases/latest", repo: "https://github.com/ARTJ1/WLMouseHub" },
    },
    {
      id: "hunt",
      kind: "showcase",
      private: true,
      accent: "#ff453a",
      title: { en: "Hunt Randomizer", ru: "Охотничий жребий" },
      kicker: { en: "Hunt: Showdown 1896", ru: "Hunt: Showdown 1896" },
      tagline: { en: "Let fate pick your loadout.", ru: "Пусть жребий выберет лодаут." },
      description: {
        en: "Weapons, tools, consumables and traits — rolled by the real rules of the game. Gather a squad, share a short code and roll together: one loadout for everyone, or one each.",
        ru: "Оружие, инструменты, расходники и трейты — по настоящим правилам игры. Соберите отряд, поделитесь коротким кодом и бросайте жребий вместе: один лодаут на всех или каждому свой.",
      },
      stats: [],
      stack: ["TypeScript", "React", "Socket.IO", "Node.js"],
      year: "2026",
      shots: {
        frame: "browser",
        url: "hunt-randomizer.onrender.com",
        main: { src: "hunt-roll", alt: { en: "A rolled loadout", ru: "Выпавший лодаут" } },
        back: { src: "hunt-home", alt: { en: "Main menu", ru: "Главное меню" } },
      },
      links: { demo: "https://hunt-randomizer.onrender.com" },
    },
    {
      id: "garland",
      kind: "showcase",
      private: true,
      accent: "#e3b45a",
      title: { en: "Winter Chat Garland", ru: "Зимняя гирлянда" },
      kicker: { en: "Twitch extension", ru: "Расширение для Twitch" },
      tagline: { en: "A garland lit by chat.", ru: "Гирлянда, которую зажигает чат." },
      description: {
        en: "Every chat message hangs a new ornament with the viewer's initial on the stream's garland. When chat goes quiet, the lights slowly fade.",
        ru: "Каждое сообщение в чате вешает на гирлянду новый шар с буквой ника зрителя. Когда чат затихает, огоньки понемногу гаснут.",
      },
      stats: [],
      stack: ["Node.js", "Twitch API", "PostgreSQL"],
      year: "2026",
      shots: {
        frame: "app",
        main: { src: "garland", alt: { en: "Garland preview with ornaments", ru: "Превью гирлянды с шарами" } },
        back: { src: "garland-live", alt: { en: "The garland on a live Twitch stream", ru: "Гирлянда на трансляции в Twitch" } },
      },
      links: {},
    },
    {
      id: "crosshair",
      visual: "crosshair",
      accent: "#ffd60a",
      title: { en: "CrosshairARTJ", ru: "CrosshairARTJ" },
      kicker: { en: "Overlay", ru: "Оверлей" },
      tagline: { en: "A crosshair made yours.", ru: "Прицел под себя." },
      description: {
        en: "Shapes or your own PNG, layers, profiles on a hotkey and share codes. Click-through and featherweight.",
        ru: "Фигуры или свой PNG, слои, профили по горячей клавише и коды для обмена. Не мешает кликам и почти ничего не весит.",
      },
      stack: ["C++", "Win32"],
      year: "2026",
      links: { download: "https://github.com/ARTJ1/CrosshairARTJ/releases/latest", repo: "https://github.com/ARTJ1/CrosshairARTJ" },
    },
    {
      id: "streamdock",
      visual: "streamdock",
      accent: "#ff9f0a",
      title: { en: "Stream Dock HTTP", ru: "Stream Dock HTTP" },
      kicker: { en: "Plugin", ru: "Плагин" },
      tagline: { en: "The score on your keys.", ru: "Счёт прямо на кнопках." },
      description: {
        en: "Silent HTTP requests from AJAZZ / Stream Dock keys. In Live Mode the keys show wins, losses and rank from the widget.",
        ru: "Тихие HTTP-запросы с кнопок AJAZZ / Stream Dock. В Live Mode на кнопках видны победы, поражения и ранг из виджета.",
      },
      stack: ["JavaScript", "WebSocket"],
      year: "2026",
      links: { download: "https://github.com/ARTJ1/streamdock-http-request/releases/latest", repo: "https://github.com/ARTJ1/streamdock-http-request" },
    },
    {
      id: "keenetic",
      visual: "terminal",
      accent: "#7d7aff",
      title: { en: "keenetic-mtproto", ru: "keenetic-mtproto" },
      kicker: { en: "Networking", ru: "Сеть" },
      tagline: { en: "Telegram through your own router.", ru: "Telegram через свой роутер." },
      description: {
        en: "An MTProto proxy for Keenetic routers: a web panel, QR links and a one-line install.",
        ru: "MTProto-прокси для роутеров Keenetic: веб-панель, QR-ссылки и установка одной командой.",
      },
      stack: ["Go", "Entware"],
      year: "2026",
      links: { repo: "https://github.com/ARTJ1/keenetic-mtproto-main" },
    },
  ],

  // Skills in groups. `quiet: true` = "know a little", shown dimmer and left out of the search-engine data.
  skills: [
    { title: { en: "Games", ru: "Игры" }, items: ["Unity", "C#", "BrightScript", "Roku", "Fire TV", "iOS"] },
    { title: { en: "Desktop apps", ru: "Программы" }, items: ["C++", ".NET", "WPF", "Avalonia", "Win32", "USB HID"] },
    { title: { en: "Web", ru: "Веб" }, items: ["TypeScript", "JavaScript", "React", "Node.js", "Go", "PostgreSQL", "WebSocket"] },
    { title: { en: "Streaming", ru: "Стриминг" }, items: ["OBS", "libobs", "Lua", "Twitch API"] },
    { title: { en: "Design", ru: "Дизайн" }, items: [{ en: "Interfaces", ru: "Интерфейсы" }, { en: "Motion", ru: "Анимация" }, { en: "Drawing", ru: "Рисунок" }] },
    { title: { en: "A little", ru: "Немного" }, quiet: true, items: ["Unreal Engine", "Python"] },
  ],

  // Contact buttons show icons only (the name is in the tooltip and for screen readers)
  contact: [
    { id: "telegram", label: "Telegram", href: "https://t.me/ARTJ1" },
    { id: "discord", label: "Discord", href: "https://discord.com/users/407943409618255883" },
    { id: "email", label: "Email", href: "mailto:arristo.mereti@gmail.com" },
    { id: "github", label: "GitHub", href: "https://github.com/ARTJ1" },
    { id: "donationalerts", label: "DonationAlerts", href: "https://dalink.to/artj1", support: true },
    { id: "boosty", label: "Boosty", href: "https://boosty.to/artj1/donate", support: true },
  ],
};

export const ui = {
  nav: {
    projects: { en: "Projects", ru: "Проекты" },
    about: { en: "About", ru: "Обо мне" },
    contact: { en: "Contact", ru: "Контакты" },
  },
  projectsTitle: { en: "Projects", ru: "Проекты" },
  projectsLead: {
    en: "Tools for players and streamers. Almost all free, many open source.",
    ru: "Программы для игроков и стримеров. Почти все бесплатные, многие — с открытым кодом.",
  },
  moreTitle: { en: "More projects", ru: "Ещё проекты" },
  aboutTitle: { en: "About me", ru: "Обо мне" },
  stackTitle: { en: "What I work with", ru: "С чем работаю" },
  interestsTitle: { en: "Outside of code", ru: "Кроме кода" },
  age: { en: "years old", ru: "лет" },
  projectsCount: { en: "projects", ru: "проектов" },
  langs: { en: "languages", ru: "языка" },
  contactTitle: { en: "Get in touch", ru: "Связаться" },
  contactLead: {
    en: "Write wherever is convenient. And if you'd like to support the projects — DonationAlerts and Boosty are here too.",
    ru: "Пишите, где удобнее. А если захотите поддержать проекты — есть DonationAlerts и Boosty.",
  },
  supportLabel: { en: "Support", ru: "Поддержать" },
  demo: { en: "Try it", ru: "Попробовать" },
  download: { en: "Download", ru: "Скачать" },
  repo: { en: "GitHub", ru: "GitHub" },
  privateLabel: { en: "Closed source", ru: "Закрытый код" },
  soon: { en: "Coming soon", ru: "Скоро" },
  soonNote: { en: "In development · release coming", ru: "В разработке · релиз впереди" },
  ctaProjects: { en: "See projects", ru: "Смотреть проекты" },
  ctaContact: { en: "Get in touch", ru: "Написать мне" },
  backToTop: { en: "Back to top", ru: "Наверх" },
  langName: { en: "English", ru: "Русский" },
  notFound: { en: "Page not found.", ru: "Страница не найдена." },
  goHome: { en: "Go home", ru: "На главную" },
  skip: { en: "Skip to content", ru: "Перейти к содержимому" },
};
