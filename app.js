/**
 * FitRoom × Cycling — Workout Plan App
 * Static vanilla JS application
 */

(function () {
  "use strict";

  // ===========================
  // State
  // ===========================
  let activeDay = getTodayDayIndex();
  let activeTab = "program";
  let completedExercises = loadCompleted();

  // ===========================
  // Helpers
  // ===========================
  function getTodayDayIndex() {
    // JS: Sunday=0 ... Saturday=6
    // Our data: Monday=0 ... Sunday=6
    const jsDay = new Date().getDay();
    return jsDay === 0 ? 6 : jsDay - 1;
  }

  function getTodayName() {
    const names = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
    return names[new Date().getDay()];
  }

  function getStorageKey(dayId) {
    const today = new Date().toISOString().slice(0, 10); // YYYY-MM-DD
    return `workout_${today}_day${dayId}`;
  }

  function loadCompleted() {
    try {
      const key = getStorageKey(activeDay);
      const stored = localStorage.getItem(key);
      return stored ? JSON.parse(stored) : {};
    } catch {
      return {};
    }
  }

  function saveCompleted() {
    try {
      const key = getStorageKey(activeDay);
      localStorage.setItem(key, JSON.stringify(completedExercises));
    } catch {
      // localStorage might be unavailable
    }
  }

  function toggleExercise(sectionKey, index) {
    const id = `${sectionKey}_${index}`;
    if (completedExercises[id]) {
      delete completedExercises[id];
    } else {
      completedExercises[id] = true;
    }
    saveCompleted();
    renderProgramTab();
  }

  function getCompletionStats(day) {
    const key = getStorageKey(day.id);
    let stored;
    try {
      const raw = localStorage.getItem(key);
      stored = raw ? JSON.parse(raw) : {};
    } catch {
      stored = {};
    }

    let total = day.exercises.length;
    if (day.bonus) total += day.bonus.length;
    if (day.corefinisher) total += day.corefinisher.length;

    let completed = 0;
    for (const k in stored) {
      if (stored[k]) completed++;
    }

    return { total, completed };
  }

  function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  // ===========================
  // Init
  // ===========================
  function init() {
    renderHeaderStats();
    renderTodayBadge();
    renderTabs();
    renderContent();
  }

  // ===========================
  // Header Stats
  // ===========================
  function renderHeaderStats() {
    const container = document.getElementById("header-stats");
    container.innerHTML = HEADER_STATS.map(
      (s) => `
      <div class="stat-item">
        <div class="stat-item__value">${escapeHtml(s.value)}</div>
        <div class="stat-item__label">${escapeHtml(s.label)}</div>
      </div>
    `
    ).join("");
  }

  function renderTodayBadge() {
    const container = document.getElementById("header-today");
    const todayDay = DAYS[getTodayDayIndex()];
    container.innerHTML = `
      <div class="today-badge">
        <span class="today-badge__dot"></span>
        Hari ini: ${escapeHtml(todayDay.fullName)} — ${escapeHtml(todayDay.typeLabel)}
      </div>
    `;
  }

  // ===========================
  // Tab Navigation
  // ===========================
  function renderTabs() {
    const nav = document.getElementById("tab-nav");
    nav.innerHTML = TABS.map(
      (tab) => `
      <button
        class="tab-btn ${activeTab === tab.id ? "tab-btn--active" : ""}"
        data-tab="${tab.id}"
        id="tab-${tab.id}"
      >
        ${escapeHtml(tab.label)}
      </button>
    `
    ).join("");

    nav.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeTab = btn.dataset.tab;
        renderTabs();
        renderContent();
      });
    });
  }

  // ===========================
  // Content Router
  // ===========================
  function renderContent() {
    const content = document.getElementById("content");
    switch (activeTab) {
      case "program":
        renderProgramTab();
        break;
      case "nutrition":
        renderNutritionTab();
        break;
      case "tips":
        renderTipsTab();
        break;
    }
  }

  // ===========================
  // Program Tab
  // ===========================
  function renderProgramTab() {
    const content = document.getElementById("content");
    const day = DAYS[activeDay];
    const todayIndex = getTodayDayIndex();

    // Re-load completed for current day
    completedExercises = loadCompleted();

    // Build day selector
    const daySelectorHtml = DAYS.map(
      (d, i) => `
      <button
        class="day-btn ${activeDay === i ? "day-btn--active" : ""} ${todayIndex === i ? "day-btn--today" : ""}"
        data-day="${i}"
        style="
          border-color: ${activeDay === i ? d.typeColor : ""};
          background: ${activeDay === i ? d.typeColor + "18" : ""};
          color: ${activeDay === i ? d.typeColor : ""};
        "
      >
        ${escapeHtml(d.label)}
      </button>
    `
    ).join("");

    // Build day header
    const dayHeaderHtml = `
      <div class="day-header" style="
        background: linear-gradient(135deg, ${day.typeColor}22, ${day.typeColor}08);
        border: 1px solid ${day.typeColor}40;
      ">
        <div class="day-header__left">
          <div class="day-header__type" style="color: ${day.typeColor}">${escapeHtml(day.typeLabel)}</div>
          <div class="day-header__name">${escapeHtml(day.fullName)}</div>
          <div class="day-header__desc">${escapeHtml(day.desc)}</div>
        </div>
        <div class="day-header__duration" style="
          background: ${day.typeColor}22;
          border: 1px solid ${day.typeColor}40;
        ">
          <div class="day-header__duration-label" style="color: ${day.typeColor}">DURASI</div>
          <div class="day-header__duration-value">${escapeHtml(day.duration)}</div>
        </div>
      </div>
    `;

    // Warmup
    let warmupHtml = "";
    if (day.warmup && day.warmup.length > 0) {
      warmupHtml = `
        <div class="section-card" style="animation-delay: 0.05s">
          <div class="section-card__title" style="color: var(--accent-yellow)">🔥 Warm-Up</div>
          ${day.warmup
            .map(
              (w) => `
            <div class="warmup-item">
              <div class="warmup-item__dot"></div>
              <span class="warmup-item__text">${escapeHtml(w)}</span>
            </div>
          `
            )
            .join("")}
        </div>
      `;
    }

    // Main exercises
    let exercisesHtml = "";
    if (day.exercises && day.exercises.length > 0) {
      const isCompletable = day.type !== "rest" && day.type !== "recovery";
      exercisesHtml = `
        <div class="section-card" style="animation-delay: 0.1s">
          <div class="section-card__title" style="color: ${day.typeColor}">💪 Latihan Utama</div>
          ${day.exercises
            .map((ex, i) => renderExerciseItem(ex, day.typeColor, "exercises", i, isCompletable))
            .join("")}
          ${isCompletable ? renderProgressBar("exercises", day) : ""}
        </div>
      `;
    }

    // Bonus (Selasa)
    let bonusHtml = "";
    if (day.bonus) {
      bonusHtml = `
        <div class="section-card" style="animation-delay: 0.15s">
          <div class="section-card__title" style="color: var(--accent-lime)">➕ Core Bonus (Setelah Ride)</div>
          ${day.bonus
            .map((ex, i) => renderExerciseItem(ex, "#84cc16", "bonus", i, true))
            .join("")}
        </div>
      `;
    }

    // Core finisher (Jumat)
    let finisherHtml = "";
    if (day.corefinisher) {
      finisherHtml = `
        <div class="section-card" style="animation-delay: 0.15s">
          <div class="section-card__title" style="color: var(--accent-red)">🔥 Core Finisher (Circuit)</div>
          <div class="section-card__subtitle">
            Lakukan back-to-back tanpa istirahat. Istirahat 60 detik antar round. 2–3 round.
          </div>
          ${day.corefinisher
            .map(
              (ex, i) => `
            <div class="finisher-item exercise-item--completable ${completedExercises[`corefinisher_${i}`] ? "exercise-item--completed" : ""}"
                 data-section="corefinisher" data-index="${i}">
              <div style="display: flex; align-items: center; gap: 10px;">
                <div class="exercise-check" style="background: ${completedExercises[`corefinisher_${i}`] ? day.typeColor : "transparent"}">✓</div>
                <span class="finisher-item__name">${escapeHtml(ex.name)}</span>
              </div>
              <span class="finisher-item__reps" style="color: var(--accent-red)">${escapeHtml(ex.reps)}</span>
            </div>
          `
            )
            .join("")}
        </div>
      `;
    }

    // Cooldown
    let cooldownHtml = "";
    if (day.cooldown) {
      cooldownHtml = `
        <div class="section-card" style="animation-delay: 0.2s">
          <div class="section-card__title" style="color: var(--accent-cyan)">🧊 Cool Down</div>
          <p class="cooldown-text">${escapeHtml(day.cooldown)}</p>
        </div>
      `;
    }

    // Pro tip
    const tipHtml = `
      <div class="pro-tip">
        <div class="pro-tip__accent" style="background: ${day.typeColor}"></div>
        <div class="pro-tip__label" style="color: ${day.typeColor}">💡 PRO TIP</div>
        <p class="pro-tip__text">${escapeHtml(day.tip)}</p>
      </div>
    `;

    content.innerHTML = `
      <div class="day-selector" id="day-selector">${daySelectorHtml}</div>
      <div class="day-content">
        ${dayHeaderHtml}
        ${warmupHtml}
        ${exercisesHtml}
        ${bonusHtml}
        ${finisherHtml}
        ${cooldownHtml}
        ${tipHtml}
      </div>
    `;

    // Bind day selector events
    content.querySelectorAll(".day-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeDay = parseInt(btn.dataset.day, 10);
        completedExercises = loadCompleted();
        renderProgramTab();
      });
    });

    // Bind exercise completion events
    content.querySelectorAll(".exercise-item--completable").forEach((el) => {
      el.addEventListener("click", () => {
        const section = el.dataset.section;
        const index = parseInt(el.dataset.index, 10);
        toggleExercise(section, index);
      });
    });
  }

  function renderExerciseItem(ex, color, sectionKey, index, completable) {
    const id = `${sectionKey}_${index}`;
    const isCompleted = completedExercises[id];
    const completedClass = isCompleted ? "exercise-item--completed" : "";
    const completableClass = completable ? "exercise-item--completable" : "";

    return `
      <div class="exercise-item ${completableClass} ${completedClass}"
           ${completable ? `data-section="${sectionKey}" data-index="${index}"` : ""}>
        <div class="exercise-item__row">
          ${
            completable
              ? `<div class="exercise-check" style="background: ${isCompleted ? color : "transparent"}">✓</div>`
              : ""
          }
          <div class="exercise-item__info">
            <div class="exercise-item__name">${escapeHtml(ex.name)}</div>
            ${ex.note ? `<div class="exercise-item__note">${escapeHtml(ex.note)}</div>` : ""}
          </div>
          <div class="exercise-item__meta">
            <div class="exercise-item__sets" style="color: ${color}">${escapeHtml(ex.sets)}</div>
            ${ex.reps && ex.reps !== "—" ? `<div class="exercise-item__reps">${escapeHtml(ex.reps)}</div>` : ""}
          </div>
        </div>
      </div>
    `;
  }

  function renderProgressBar(sectionKey, day) {
    let total = day.exercises.length;
    let completed = 0;

    day.exercises.forEach((_, i) => {
      if (completedExercises[`exercises_${i}`]) completed++;
    });

    if (day.bonus) {
      total += day.bonus.length;
      day.bonus.forEach((_, i) => {
        if (completedExercises[`bonus_${i}`]) completed++;
      });
    }

    if (day.corefinisher) {
      total += day.corefinisher.length;
      day.corefinisher.forEach((_, i) => {
        if (completedExercises[`corefinisher_${i}`]) completed++;
      });
    }

    const pct = total > 0 ? Math.round((completed / total) * 100) : 0;

    return `
      <div class="progress-bar">
        <div class="progress-bar__fill" style="width: ${pct}%"></div>
      </div>
      <div class="progress-label">${completed}/${total} selesai (${pct}%)</div>
    `;
  }

  // ===========================
  // Nutrition Tab
  // ===========================
  function renderNutritionTab() {
    const content = document.getElementById("content");

    const cardsHtml = NUTRITION_TIPS.map(
      (tip, i) => `
      <div class="nutrition-card" style="animation-delay: ${0.05 + i * 0.05}s">
        <div class="nutrition-card__icon">${tip.icon}</div>
        <div>
          <div class="nutrition-card__title">${escapeHtml(tip.title)}</div>
          <div class="nutrition-card__desc">${escapeHtml(tip.desc)}</div>
        </div>
      </div>
    `
    ).join("");

    const menuHtml = DAILY_MENU.map(
      (m, i) => `
      <div class="menu-item">
        <div class="menu-item__time">${escapeHtml(m.waktu)}</div>
        <div class="menu-item__food">${escapeHtml(m.menu)}</div>
      </div>
    `
    ).join("");

    content.innerHTML = `
      <div class="nutrition-section">
        <div class="nutrition-banner">
          <div class="nutrition-banner__title">⚠️ Catatan Penting Untuk Kamu</div>
          <p class="nutrition-banner__text">
            Dengan BB 45kg dan TB 155cm, BMI kamu ~18.7 (batas bawah normal). Untuk tujuan tubuh lebih atletis dan berisi,
            kamu perlu <span class="nutrition-banner__highlight">makan lebih banyak, bukan lebih sedikit</span>. Fokus pada kualitas makanan dan asupan protein yang cukup.
          </p>
        </div>
        ${cardsHtml}
        <div class="menu-section">
          <div class="menu-section__title">📋 Contoh Menu Sehari</div>
          ${menuHtml}
        </div>
      </div>
    `;
  }

  // ===========================
  // Consistency / Tips Tab
  // ===========================
  function renderTipsTab() {
    const content = document.getElementById("content");

    const tipsHtml = CONSISTENCY_TIPS.map(
      (t, i) => `
      <div class="tip-card" style="animation-delay: ${0.05 + i * 0.05}s">
        <div class="tip-card__icon">${t.icon}</div>
        <div class="tip-card__text">${escapeHtml(t.tip)}</div>
      </div>
    `
    ).join("");

    const timelineHtml = PROGRESS_TIMELINE.map(
      (p) => `
      <div class="timeline-item">
        <div class="timeline-item__period">${escapeHtml(p.period)}</div>
        <div>
          <div class="timeline-item__title">${escapeHtml(p.title)}</div>
          <div class="timeline-item__desc">${escapeHtml(p.desc)}</div>
        </div>
      </div>
    `
    ).join("");

    content.innerHTML = `
      <div class="tips-section">
        <div class="tips-banner">
          <div class="tips-banner__title">🧠 Konsistensi > Intensitas</div>
          <p class="tips-banner__text">
            Latihan 4x seminggu secara konsisten selama 3 bulan jauh lebih efektif daripada latihan intens 2 minggu lalu absen 1 bulan.
            Bangun <span class="tips-banner__highlight">sistem & kebiasaan</span>, bukan bergantung pada motivasi.
          </p>
        </div>

        ${tipsHtml}

        <div class="section-card" style="animation-delay: 0.3s">
          <div class="section-card__title" style="color: var(--accent-purple)">📅 Timeline Progres Realistis</div>
          ${timelineHtml}
        </div>

        <div class="motivation-cta">
          <div class="motivation-cta__icon">🏆</div>
          <div class="motivation-cta__title">Ingat 1 Hal Ini</div>
          <div class="motivation-cta__text">
            Kamu tidak harus sempurna. Kamu hanya harus lebih baik dari kemarin.
            Mulai hari ini, satu rep pada satu waktu.
          </div>
        </div>
      </div>
    `;
  }

  // ===========================
  // Boot
  // ===========================
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
