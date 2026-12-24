(() => {
  const cfg = window.SITE_CONFIG;
  const $ = (id) => document.getElementById(id);

  // Мягкий механический клик через Web Audio API (включён по умолчанию)
  let soundOn = localStorage.getItem("bento-sfx") !== "off";
  let audioCtx = null;
  function playClick() {
    if (!soundOn) return;
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(620, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(140, audioCtx.currentTime + 0.03);
    gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.03);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.032);
  }

  // Состояние темы и языка
  let lang = localStorage.getItem("bento-lang") || cfg.defaultLang || "ru";
  const savedTheme = localStorage.getItem("bento-theme") || "light";
  document.documentElement.dataset.theme = savedTheme;

  function updateThemeBtn() {
    const isDark = document.documentElement.dataset.theme === "dark";
    $("themeBtn").textContent = isDark ? "CHASSIS: DARK" : "CHASSIS: LIGHT";
  }

  function updateSoundBtn() {
    $("soundBtn").textContent = soundOn ? "SFX: ON" : "SFX: OFF";
    $("soundBtn").classList.toggle("active", soundOn);
  }

  function render() {
    const t = cfg.i18n[lang];
    document.documentElement.lang = lang;
    document.title = t.pageTitle;

    $("unitId").textContent = cfg.unitId;
    $("langBtn").textContent = `LANG: ${lang.toUpperCase()}`;

    // OLED-профиль
    $("profileLabel").textContent = t.profileLabel;
    $("statusBadge").innerHTML = `${t.status}<i class="led"></i>`;
    $("heroName").innerHTML = `${t.name} <span class="accent">//</span> ${t.role}`;
    $("heroBio").textContent = t.bio;
    $("location").textContent = t.location;

    // Телеметрия
    $("telemetryLabel").textContent = t.telemetryLabel;
    $("telemetryBadge").textContent = t.telemetryBadge;
    const metricsEl = $("metrics");
    metricsEl.innerHTML = "";
    t.metrics.forEach((m) => {
      const box = document.createElement("div");
      box.className = "metric-box";
      box.innerHTML = `
        <div class="metric-val${m.accent ? " accent" : ""}">${m.value}</div>
        <div class="metric-lbl">${m.label}</div>
      `;
      metricsEl.appendChild(box);
    });

    // Контакты
    const linksEl = $("links");
    linksEl.innerHTML = "";
    cfg.links.forEach((l) => {
      const a = document.createElement("a");
      a.className = "key" + (l.accent ? " accent" : "");
      a.href = l.url;
      a.target = l.url.startsWith("http") ? "_blank" : "_self";
      a.rel = "noopener noreferrer";
      a.textContent = `${l.label[lang]} ↗`;
      a.addEventListener("click", playClick);
      linksEl.appendChild(a);
    });

    // Опыт и ключевые результаты
    $("casesLabel").textContent = t.casesLabel;
    $("casesBadge").textContent = t.casesBadge;
    const casesEl = $("cases");
    casesEl.innerHTML = "";
    t.cases.forEach((c, i) => {
      const row = document.createElement("div");
      row.className = "proj-item";
      row.innerHTML = `
        <div class="proj-idx">${String(i + 1).padStart(2, "0")}</div>
        <div>
          <div class="proj-name">${c.title}</div>
          <div class="proj-desc">${c.desc}</div>
        </div>
        <div class="proj-meta">${c.tag}</div>
      `;
      casesEl.appendChild(row);
    });

    // Стек
    $("stackLabel").textContent = t.stackLabel;
    $("stackBadge").textContent = t.stackBadge;
    const stackEl = $("stack");
    stackEl.innerHTML = "";
    cfg.stack.forEach((tech) => {
      const span = document.createElement("span");
      span.className = "tag";
      span.textContent = tech;
      stackEl.appendChild(span);
    });

    $("footerPrefix").textContent = t.footerPrefix;
  }

  // Переключатели
  $("langBtn").addEventListener("click", () => {
    lang = lang === "ru" ? "en" : "ru";
    localStorage.setItem("bento-lang", lang);
    render();
    playClick();
  });

  $("themeBtn").addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("bento-theme", next);
    updateThemeBtn();
    playClick();
  });

  $("soundBtn").addEventListener("click", () => {
    soundOn = !soundOn;
    localStorage.setItem("bento-sfx", soundOn ? "on" : "off");
    updateSoundBtn();
    playClick();
  });

  const easterEgg = $("easterEgg");
  if (easterEgg) easterEgg.addEventListener("click", playClick);

  // Живые часы на OLED
  function updateClock() {
    const now = new Date();
    $("clock").textContent = now.toLocaleTimeString("ru-RU", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    });
  }
  updateClock();
  setInterval(updateClock, 1000);

  updateThemeBtn();
  updateSoundBtn();
  render();
})();
