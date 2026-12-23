// Единый конфиг сайта — подставь свои ссылки на Telegram, GitHub и Email
window.SITE_CONFIG = {
  defaultLang: "ru",
  unitId: "Welcome again",

  links: [
    { id: "telegram", label: { ru: "Telegram", en: "Telegram" }, url: "https://t.me/hard_diffusion", accent: true },
    { id: "github",   label: { ru: "GitHub",   en: "GitHub"   }, url: "https://github.com/Captain-hse", accent: false },
    { id: "email",    label: { ru: "Почта",    en: "Email"    }, url: "mailto:bogdan.apriamov@mail.ru", accent: false }
  ],

  stack: [
    "AI", "n8n", "WEB", "HOST",
    "GEO", "SEO", "Python", "C#",
    "JS", "TS", "Go", "Rust"
  ],

  i18n: {
    ru: {
      pageTitle: "Bogdan // Бизнес-автоматизация, ИИ, Веб-инженерия",
      profileLabel: "SYS // ПРОФИЛЬ",
      status: "AVAILABLE",
      name: "Bogdan",
      role: "Бизнес-автоматизация, ИИ, Веб-инженерия",
      bio: "Автоматизирую воронки продаж и валидации для бизнеса. Создаю инструменты и веб-приложения. Люблю тактильно-нативный UI.",
      location: "МОСКВА / MSK (UTC+3)",

      telemetryLabel: "ТЕЛЕМЕТРИЯ",
      telemetryBadge: "ОПЫТ",
      metrics: [
        { value: "8+", label: "лет обучения", accent: true },
        { value: "3",  label: "года практики", accent: false }
      ],

      casesLabel: "ОПЫТ И КЛЮЧЕВЫЕ РЕЗУЛЬТАТЫ",
      casesBadge: "03 КЕЙСА",
      cases: [
        {
          title: "Сайт с ИИ-администратором и валидацией",
          desc: "Запуск площадки для привлечения клиентов с ИИ-агентом для приёма заявок и оценки платёжеспособности. Результат — стабильный прирост тёплой клиентской базы.",
          tag: "AI · FUNNEL"
        },
        {
          title: "GEO и SEO продвижение готовых решений",
          desc: "Оптимизация продуктов под классический поиск и генеративную ИИ-выдачу. Результат — ощутимый рост органической заинтересованности аудитории.",
          tag: "GEO · SEO"
        },
        {
          title: "Веб-приложения и бизнес-инструменты",
          desc: "Проектирование и разработка сервисов, внутренних инструментов и быстрых веб-интерфейсов с акцентом на тактильно-нативный UI.",
          tag: "WEB · UI"
        }
      ],

      stackLabel: "СТЕК И НАПРАВЛЕНИЯ",
      stackBadge: "12 МОДУЛЕЙ",
      footerPrefix: "Собрано в студии"
    },

    en: {
      pageTitle: "Bogdan // Business Automation, AI, Web Engineering",
      profileLabel: "SYS // PROFILE",
      status: "AVAILABLE",
      name: "Bogdan",
      role: "Business Automation, AI, Web Engineering",
      bio: "I automate sales and lead-qualification funnels for businesses. I build custom tools and web applications with a focus on tactile, native-feeling UI.",
      location: "WORLDWIDE / REMOTE",

      telemetryLabel: "TELEMETRY",
      telemetryBadge: "TRACK RECORD",
      metrics: [
        { value: "8+", label: "yrs study", accent: true },
        { value: "3",  label: "yrs practice", accent: false }
      ],

      casesLabel: "EXPERIENCE & KEY RESULTS",
      casesBadge: "03 CASES",
      cases: [
        {
          title: "Lead-Gen Site with AI Concierge & Qualification",
          desc: "Client acquisition web platform powered by an AI agent for inbound requests and solvency validation. Outcome — measurable growth of warm, qualified leads.",
          tag: "AI · FUNNEL"
        },
        {
          title: "GEO & SEO Growth for Turnkey Solutions",
          desc: "Optimization of ready-made products for search engines and AI generative discovery. Outcome — increased organic interest and audience engagement.",
          tag: "GEO · SEO"
        },
        {
          title: "Web Applications & Business Tools",
          desc: "End-to-end engineering of internal automation tools and fast web interfaces built around tactile, native-feeling UI.",
          tag: "WEB · UI"
        }
      ],

      stackLabel: "STACK MATRIX",
      stackBadge: "12 MODULES",
      footerPrefix: "Crafted at"
    }
  }
};
