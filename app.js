(() => {
  const cfg = window.SITE_CONFIG;
  const $ = (id) => document.getElementById(id);
  const GAME_URL = "https://captain-hse.github.io/tick/";
  const TICK_COMBO = ["AI", "WEB", "TS"];
  const CHESS_COMBO = ["C#", "Go", "Rust"];
  let tickProgress = 0;
  let tickUnlocked = false;
  let chessProgress = 0;
  let chessUnlocked = false;

  // Мягкий механический клик через Web Audio API (включён по умолчанию)
  let soundOn = localStorage.getItem("bento-sfx") !== "off";
  let audioCtx = null;
  function playClick() {
    if (!soundOn) return;
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    if (!audioCtx) audioCtx = new Ctx();
    const trigger = () => {
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(620, now);
      osc.frequency.exponentialRampToValueAtTime(140, now + 0.032);
      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.032);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.035);
    };
    if (audioCtx.state === "suspended") {
      audioCtx.resume().then(trigger).catch(() => {});
    } else {
      trigger();
    }
  }

  // Единый мгновенный клик на pointerdown для всех интерактивных элементов
  document.addEventListener("pointerdown", (e) => {
    const target = e.target.closest("button, a, #statusBadge");
    if (!target || target.id === "soundBtn") return;
    playClick();
  });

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

    // Стек (интерактивные клавиши + секретные комбинации: AI->WEB->TS и C#->Go->Rust)
    $("stackLabel").textContent = t.stackLabel;
    $("stackBadge").textContent = t.stackBadge;
    const stackEl = $("stack");
    stackEl.innerHTML = "";
    cfg.stack.forEach((tech) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "tag";
      btn.dataset.tech = tech;
      btn.textContent = tech;
      if (tickUnlocked && TICK_COMBO.includes(tech)) btn.classList.add("armed");
      if (chessUnlocked && CHESS_COMBO.includes(tech)) btn.classList.add("armed-neon");
      btn.addEventListener("click", () => {
        if (!tickUnlocked) {
          if (tech === TICK_COMBO[tickProgress]) {
            tickProgress += 1;
            btn.classList.add("armed");
            if (tickProgress === TICK_COMBO.length) {
              tickUnlocked = true;
              $("secretLaunch").hidden = false;
              $("secretTickBtn").hidden = false;
            }
          } else {
            stackEl.querySelectorAll(".tag.armed").forEach((el) => el.classList.remove("armed"));
            if (tech === TICK_COMBO[0]) {
              tickProgress = 1;
              btn.classList.add("armed");
            } else {
              tickProgress = 0;
            }
          }
        }

        if (!chessUnlocked) {
          if (tech === CHESS_COMBO[chessProgress]) {
            chessProgress += 1;
            btn.classList.add("armed-neon");
            if (chessProgress === CHESS_COMBO.length) {
              chessUnlocked = true;
              $("secretLaunch").hidden = false;
              $("secretChessBtn").hidden = false;
            }
          } else {
            stackEl.querySelectorAll(".tag.armed-neon").forEach((el) => el.classList.remove("armed-neon"));
            if (tech === CHESS_COMBO[0]) {
              chessProgress = 1;
              btn.classList.add("armed-neon");
            } else {
              chessProgress = 0;
            }
          }
        }
      });
      stackEl.appendChild(btn);
    });

    $("footerPrefix").textContent = t.footerPrefix;
  }

  // Переключатели
  $("langBtn").addEventListener("click", () => {
    lang = lang === "ru" ? "en" : "ru";
    localStorage.setItem("bento-lang", lang);
    render();
  });

  $("themeBtn").addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("bento-theme", next);
    updateThemeBtn();
  });

  $("soundBtn").addEventListener("click", () => {
    soundOn = !soundOn;
    localStorage.setItem("bento-sfx", soundOn ? "on" : "off");
    updateSoundBtn();
    if (soundOn) playClick();
  });

  // Пасхалка #2: тройной клик по зелёному LED (AVAILABLE)
  let ledClicks = 0;
  let ledResetTimer = null;
  let ledBooting = false;
  $("statusBadge").addEventListener("click", () => {
    if (ledBooting) return;
    ledClicks += 1;
    clearTimeout(ledResetTimer);
    if (ledClicks >= 3) {
      ledClicks = 0;
      ledBooting = true;
      $("statusBadge").innerHTML = `BOOTING // TICK-3D<i class="led booting"></i>`;
      setTimeout(() => {
        window.open(GAME_URL, "_blank", "noopener,noreferrer");
      }, 650);
      setTimeout(() => {
        ledBooting = false;
        const t = cfg.i18n[lang];
        $("statusBadge").innerHTML = `${t.status}<i class="led"></i>`;
      }, 1500);
    } else {
      ledResetTimer = setTimeout(() => { ledClicks = 0; }, 1400);
    }
  });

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
