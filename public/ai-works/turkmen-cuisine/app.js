(function () {
  'use strict';

  const DISHES = window.TURKMEN_DISHES || [];
  const PILLARS = window.TURKMEN_CULTURE_PILLARS || [];

  // Application State
  const state = {
    category: 'all',
    timeBucket: 'all',
    query: '',
    activeDishId: null,
    scaleMultiplier: 1,
    checkedIngredients: {}, // { [dishId]: Set<number> }
    completedSteps: {} // { [dishId]: Set<number> }
  };

  // Kitchen Timer State
  const timerState = {
    intervalId: null,
    dishName: '',
    stepTitle: '',
    initialSeconds: 0,
    remainingSeconds: 0,
    running: false
  };

  // DOM Elements
  const dom = {
    dishGrid: document.getElementById('dishGrid'),
    emptyState: document.getElementById('emptyState'),
    resultMeta: document.getElementById('resultMeta'),
    directoryBody: document.getElementById('directoryBody'),
    pillarsGrid: document.getElementById('pillarsGrid'),
    filterChips: Array.from(document.querySelectorAll('.filter-chip')),
    timeFilter: document.getElementById('timeFilter'),
    searchInput: document.getElementById('searchInput'),
    resetFiltersBtn: document.getElementById('resetFiltersBtn'),
    modal: document.getElementById('recipeModal'),
    modalBody: document.getElementById('modalBody'),
    modalIndexLabel: document.getElementById('modalIndexLabel'),
    prevDishBtn: document.getElementById('prevDishBtn'),
    nextDishBtn: document.getElementById('nextDishBtn'),
    closeModalBtn: document.getElementById('closeModalBtn'),
    printRecipeBtn: document.getElementById('printRecipeBtn'),
    floatingTimer: document.getElementById('floatingTimer'),
    timerPulse: document.getElementById('timerPulse'),
    timerDishName: document.getElementById('timerDishName'),
    timerStepLabel: document.getElementById('timerStepLabel'),
    timerDisplay: document.getElementById('timerDisplay'),
    timerToggleBtn: document.getElementById('timerToggleBtn'),
    timerResetBtn: document.getElementById('timerResetBtn'),
    timerCloseBtn: document.getElementById('timerCloseBtn'),
    toast: document.getElementById('toast')
  };

  // Utilities
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // Strip Turkmen & Latin diacritics so typing "islekli", "corek", "cal", "pisme", "unas" matches effortlessly
  function normalizeText(text) {
    return String(text || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[ş]/g, 's')
      .replace(/[ç]/g, 'c')
      .replace(/[ň]/g, 'n')
      .replace(/[ý]/g, 'y')
      .replace(/[ä]/g, 'a')
      .replace(/[ö]/g, 'o')
      .replace(/[ü]/g, 'u')
      .replace(/[ž]/g, 'z')
      .replace(/[ı]/g, 'i');
  }

  function formatAmount(amount, multiplier) {
    if (amount === null || amount === undefined) return '适量';
    const scaled = amount * multiplier;
    if (scaled >= 10) {
      return Number.isInteger(scaled) ? String(scaled) : String(Math.round(scaled * 10) / 10);
    }
    const rounded = Math.round(scaled * 100) / 100;
    const fractions = {
      0.25: '1/4',
      0.5: '1/2',
      0.75: '3/4',
      1.25: '1.25',
      1.5: '1.5',
      1.75: '1.75',
      2.5: '2.5'
    };
    if (fractions[rounded]) return fractions[rounded];
    return String(Number(rounded.toFixed(2)));
  }

  function formatTimer(seconds) {
    const safe = Math.max(0, Math.floor(seconds));
    const hrs = Math.floor(safe / 3600);
    const mins = Math.floor((safe % 3600) / 60);
    const secs = safe % 60;
    const pad = (n) => String(n).padStart(2, '0');
    return hrs > 0 ? `${pad(hrs)}:${pad(mins)}:${pad(secs)}` : `${pad(mins)}:${pad(secs)}`;
  }

  let toastTimeout = null;
  function showToast(message) {
    dom.toast.textContent = message;
    dom.toast.hidden = false;
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      dom.toast.hidden = true;
    }, 2600);
  }

  function playGentleChime() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const notes = [523.25, 659.25, 783.99];
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime + i * 0.16);
        gain.gain.setValueAtTime(0.001, ctx.currentTime + i * 0.16);
        gain.gain.exponentialRampToValueAtTime(0.12, ctx.currentTime + i * 0.16 + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.16 + 0.45);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + i * 0.16);
        osc.stop(ctx.currentTime + i * 0.16 + 0.5);
      });
    } catch (_) {
      // Ignore audio errors when autoplay is blocked
    }
  }

  // Filtering
  function getFilteredDishes() {
    const normQuery = normalizeText(state.query.trim());
    return DISHES.filter((dish) => {
      if (state.category !== 'all' && dish.category !== state.category) {
        return false;
      }
      if (state.timeBucket !== 'all' && dish.timing.timeBucket !== state.timeBucket) {
        return false;
      }
      if (!normQuery) return true;

      const haystack = normalizeText(
        [
          dish.nameZh,
          dish.nameEn,
          dish.nameTm,
          dish.pronunciation,
          dish.categoryLabel,
          dish.tagline,
          dish.story,
          dish.cookware,
          ...dish.ingredients.map((i) => `${i.name} ${i.note || ''}`)
        ].join(' ')
      );
      return haystack.includes(normQuery);
    });
  }

  function updateCategoryCounts() {
    const counts = { all: DISHES.length, feast: 0, pastry: 0, soup: 0, 'tea-drink': 0 };
    DISHES.forEach((d) => {
      if (counts[d.category] !== undefined) counts[d.category] += 1;
    });
    Object.keys(counts).forEach((key) => {
      const el = document.getElementById(`count-${key}`);
      if (el) el.textContent = counts[key];
    });
  }

  // Render Dish Grid
  function renderDishGrid() {
    const filtered = getFilteredDishes();
    dom.resultMeta.textContent = `显示 ${filtered.length} / ${DISHES.length} 道经典美食`;

    const isUnfilteredFullView =
      state.category === 'all' &&
      state.timeBucket === 'all' &&
      state.query.trim() === '' &&
      filtered.length === 10;
    dom.dishGrid.classList.toggle('has-featured', isUnfilteredFullView);

    if (filtered.length === 0) {
      dom.dishGrid.innerHTML = '';
      dom.emptyState.hidden = false;
      return;
    }

    dom.emptyState.hidden = true;
    dom.dishGrid.innerHTML = filtered
      .map((dish) => {
        const previewIngredients = dish.ingredients.slice(0, 4);
        const remainingCount = Math.max(0, dish.ingredients.length - previewIngredients.length);
        return `
          <article
            class="dish-card"
            data-dish-id="${escapeHtml(dish.id)}"
            tabindex="0"
            role="button"
            aria-label="查看 ${escapeHtml(dish.nameZh)}（${escapeHtml(dish.nameTm)}）详细食谱"
          >
            <div class="dish-media">
              <img src="${escapeHtml(dish.image)}" alt="${escapeHtml(dish.nameZh)} · ${escapeHtml(dish.nameTm)}" loading="lazy" />
              <div class="dish-media-badges">
                <span class="badge-cat">${escapeHtml(dish.categoryLabel)}</span>
                <span class="badge-time">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 2" />
                  </svg>
                  ${escapeHtml(dish.timing.totalLabel)}
                </span>
              </div>
            </div>

            <div class="dish-content">
              <div class="trilingual-head">
                <div class="dish-title-row">
                  <h3 class="dish-name-zh">${escapeHtml(dish.nameZh)}</h3>
                  <span class="dish-index">No.${escapeHtml(dish.index)}</span>
                </div>
                <div class="dish-names-sub">
                  <div class="name-tm-row">
                    <span class="name-lang-tag">Türkmen</span>
                    <span class="name-tm-pill">${escapeHtml(dish.nameTm)}</span>
                  </div>
                  <div class="name-en-row">${escapeHtml(dish.nameEn)}</div>
                </div>
              </div>

              <p class="dish-tagline">${escapeHtml(dish.tagline)}</p>

              <div class="dish-timing-line">
                <span>备料 ${escapeHtml(dish.timing.prepLabel)}</span>
                <span>·</span>
                <span>烹饪 ${escapeHtml(dish.timing.cookLabel)}</span>
              </div>

              <div class="dish-ingredients-preview">
                ${previewIngredients
                  .map((ing) => `<span class="ing-pill">${escapeHtml(ing.name.replace(/（.*?）/g, ''))}</span>`)
                  .join('')}
                ${remainingCount > 0 ? `<span class="ing-pill-more">+${remainingCount} 项食材</span>` : ''}
              </div>

              <div class="dish-card-footer">
                <span class="step-count">${dish.ingredients.length} 种食材 · ${dish.steps.length} 个步骤</span>
                <span class="dish-card-cta">
                  查看食谱
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                    <path d="M5 12h14M13 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  // Render Trilingual Reference Table
  function renderDirectoryTable() {
    dom.directoryBody.innerHTML = DISHES.map((dish) => {
      const topIngredients = dish.ingredients
        .slice(0, 4)
        .map((i) => i.name.replace(/（.*?）/g, ''))
        .join('、');
      return `
        <tr data-dish-id="${escapeHtml(dish.id)}" tabindex="0">
          <td class="td-num">${escapeHtml(dish.index)}</td>
          <td class="td-zh">${escapeHtml(dish.nameZh)}</td>
          <td class="td-tm">
            ${escapeHtml(dish.nameTm)}
            <span class="td-tm-pron">${escapeHtml(dish.pronunciation)}</span>
          </td>
          <td class="td-en">${escapeHtml(dish.nameEn)}</td>
          <td><span class="td-cat-badge">${escapeHtml(dish.categoryLabel)}</span></td>
          <td class="td-ingredients">${escapeHtml(topIngredients)} 等 ${dish.ingredients.length} 项</td>
          <td class="td-time">
            <span class="td-time-main">${escapeHtml(dish.timing.totalLabel)}</span>
            <span class="td-time-sub">备料 ${escapeHtml(dish.timing.prepLabel)} / 烹制 ${escapeHtml(dish.timing.cookLabel)}</span>
          </td>
          <td>
            <button type="button" class="table-open-btn" data-dish-id="${escapeHtml(dish.id)}">查看步骤</button>
          </td>
        </tr>
      `;
    }).join('');
  }

  // Render Culture Pillars
  function renderCulturePillars() {
    dom.pillarsGrid.innerHTML = PILLARS.map(
      (p) => `
        <article class="pillar-card">
          <div class="pillar-tm">${escapeHtml(p.tm)}</div>
          <div class="pillar-titles">
            <span class="pillar-zh">${escapeHtml(p.zh)}</span>
            <span class="pillar-en">${escapeHtml(p.en)}</span>
          </div>
          <p class="pillar-desc">${escapeHtml(p.desc)}</p>
        </article>
      `
    ).join('');
  }

  // Recipe Modal Rendering
  function openDishModal(dishId, updateHash = true) {
    const dish = DISHES.find((d) => d.id === dishId);
    if (!dish) return;

    state.activeDishId = dishId;
    state.scaleMultiplier = 1;

    if (!state.checkedIngredients[dishId]) {
      state.checkedIngredients[dishId] = new Set();
    }
    if (!state.completedSteps[dishId]) {
      state.completedSteps[dishId] = new Set();
    }

    renderModalContent(dish);

    dom.modal.hidden = false;
    document.body.classList.add('modal-open');
    document.body.style.overflow = 'hidden';

    requestAnimationFrame(() => {
      dom.modal.classList.add('is-open');
      dom.modalBody.scrollTop = 0;
    });

    if (updateHash) {
      history.replaceState(null, '', `#dish/${dish.id}`);
    }
  }

  function closeDishModal() {
    if (dom.modal.hidden) return;
    dom.modal.classList.remove('is-open');
    document.body.classList.remove('modal-open');
    document.body.style.overflow = '';
    state.activeDishId = null;

    setTimeout(() => {
      if (!state.activeDishId) {
        dom.modal.hidden = true;
      }
    }, 200);

    if (window.location.hash.startsWith('#dish/')) {
      history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  }

  function navigateModal(delta) {
    if (!state.activeDishId) return;
    const idx = DISHES.findIndex((d) => d.id === state.activeDishId);
    if (idx === -1) return;
    const nextIdx = (idx + delta + DISHES.length) % DISHES.length;
    openDishModal(DISHES[nextIdx].id, true);
  }

  function renderModalContent(dish) {
    const idx = DISHES.findIndex((d) => d.id === dish.id);
    dom.modalIndexLabel.textContent = `${String(idx + 1).padStart(2, '0')} / ${String(DISHES.length).padStart(2, '0')}`;

    const checkedSet = state.checkedIngredients[dish.id] || new Set();
    const doneStepsSet = state.completedSteps[dish.id] || new Set();

    // Group ingredients while preserving original indices
    const grouped = [];
    const groupMap = new Map();
    dish.ingredients.forEach((item, originalIdx) => {
      const gName = item.group || '主要食材';
      if (!groupMap.has(gName)) {
        const entry = { name: gName, items: [] };
        groupMap.set(gName, entry);
        grouped.push(entry);
      }
      groupMap.get(gName).items.push({ ...item, originalIdx });
    });

    const scaleOptions = [0.5, 1, 1.5, 2];
    const currentServings = Math.round(dish.baseServings * state.scaleMultiplier * 10) / 10;

    dom.modalBody.innerHTML = `
      <div class="recipe-hero">
        <div class="recipe-photo-wrap">
          <img src="${escapeHtml(dish.image)}" alt="${escapeHtml(dish.nameZh)} · ${escapeHtml(dish.nameTm)}" />
        </div>

        <div class="recipe-intro">
          <div class="recipe-badges">
            <span class="recipe-cat-tag">${escapeHtml(dish.categoryLabel)}</span>
            <span class="recipe-context-tag">${escapeHtml(dish.regionOrContext)}</span>
            <span class="recipe-context-tag">难度：${escapeHtml(dish.difficulty)}</span>
          </div>

          <h2 class="recipe-title-zh" id="modalTitleZh">${escapeHtml(dish.nameZh)}</h2>

          <div class="trilingual-box">
            <div class="trilingual-item">
              <span class="trilingual-label">土库曼语原名 · Türkmençe</span>
              <span class="trilingual-val-tm">${escapeHtml(dish.nameTm)}</span>
              <span class="trilingual-pron">读音参考：${escapeHtml(dish.pronunciation)}</span>
            </div>
            <div class="trilingual-item">
              <span class="trilingual-label">英文名称 · English</span>
              <span class="trilingual-val-en">${escapeHtml(dish.nameEn)}</span>
              <span class="trilingual-pron">器皿：${escapeHtml(dish.cookware)}</span>
            </div>
          </div>

          <p class="recipe-story">${escapeHtml(dish.story)}</p>
        </div>
      </div>

      <div class="timing-strip">
        <div class="timing-cell">
          <span class="timing-key">备料时长 (Prep)</span>
          <span class="timing-val">${escapeHtml(dish.timing.prepLabel)}</span>
        </div>
        <div class="timing-cell">
          <span class="timing-key">烹饪 / 发酵时长 (Cook)</span>
          <span class="timing-val">${escapeHtml(dish.timing.cookLabel)}</span>
        </div>
        <div class="timing-cell">
          <span class="timing-key">总耗时 (Total)</span>
          <span class="timing-val timing-val-accent">${escapeHtml(dish.timing.totalLabel)}</span>
        </div>
        <div class="timing-cell">
          <span class="timing-key">参考份量</span>
          <span class="timing-val" id="servingsDisplay">${currentServings} 人份</span>
        </div>
      </div>

      <div class="recipe-columns">
        <section class="ingredients-panel" aria-label="所需食材">
          <div class="recipe-section-bar">
            <h3 class="recipe-subhead">
              所需食材
              <span class="subhead-count" id="ingProgressBadge">已备 ${checkedSet.size} / ${dish.ingredients.length}</span>
            </h3>
          </div>

          <div class="scaler-bar">
            <span class="scaler-label">按用餐人数换算用量</span>
            <div class="scaler-buttons" role="group" aria-label="份量缩放">
              ${scaleOptions
                .map((mult) => {
                  const srv = Math.round(dish.baseServings * mult * 10) / 10;
                  const active = mult === state.scaleMultiplier ? 'is-active' : '';
                  return `<button type="button" class="scale-btn ${active}" data-scale="${mult}">${srv}人份</button>`;
                })
                .join('')}
            </div>
          </div>

          <div class="ingredients-card">
            ${grouped
              .map(
                (grp) => `
                  <h4 class="ing-group-title">${escapeHtml(grp.name)}</h4>
                  <ul class="ingredient-list">
                    ${grp.items
                      .map((ing) => {
                        const isChecked = checkedSet.has(ing.originalIdx);
                        const qtyText =
                          ing.amount !== null
                            ? `${formatAmount(ing.amount, state.scaleMultiplier)} ${escapeHtml(ing.unit)}`
                            : escapeHtml(ing.unit || '适量');
                        return `
                          <li>
                            <label class="ingredient-item ${isChecked ? 'is-checked' : ''}">
                              <input
                                type="checkbox"
                                class="ing-checkbox"
                                data-ing-idx="${ing.originalIdx}"
                                ${isChecked ? 'checked' : ''}
                              />
                              <span class="ing-main">
                                <span class="ing-top">
                                  <span class="ing-name">${escapeHtml(ing.name)}</span>
                                  <span class="ing-qty" data-base-amount="${ing.amount ?? ''}" data-unit="${escapeHtml(ing.unit)}">${qtyText}</span>
                                </span>
                                ${ing.note ? `<span class="ing-note">${escapeHtml(ing.note)}</span>` : ''}
                              </span>
                            </label>
                          </li>
                        `;
                      })
                      .join('')}
                  </ul>
                `
              )
              .join('')}

            <button type="button" class="btn btn-secondary copy-ing-btn" id="copyIngredientsBtn">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <rect x="9" y="9" width="13" height="13" rx="2" />
                <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
              </svg>
              <span>复制当前份量食材清单</span>
            </button>
          </div>
        </section>

        <section class="steps-panel" aria-label="制作步骤">
          <div class="recipe-section-bar">
            <h3 class="recipe-subhead">
              详细制作步骤
              <span class="subhead-count" id="stepProgressBadge">已完成 ${doneStepsSet.size} / ${dish.steps.length}</span>
            </h3>
          </div>

          <ol class="steps-list">
            ${dish.steps
              .map((step, sIdx) => {
                const isDone = doneStepsSet.has(sIdx);
                return `
                  <li class="step-card ${isDone ? 'is-done' : ''}" data-step-idx="${sIdx}">
                    <div class="step-header">
                      <div class="step-title-wrap" data-toggle-step="${sIdx}">
                        <button type="button" class="step-num-btn" aria-label="标记第 ${sIdx + 1} 步完成">
                          ${isDone ? '✓' : sIdx + 1}
                        </button>
                        <h4 class="step-title">${escapeHtml(step.title)}</h4>
                      </div>
                      ${
                        step.durationMinutes
                          ? `
                            <button
                              type="button"
                              class="step-timer-trigger"
                              data-timer-mins="${step.durationMinutes}"
                              data-timer-step="${escapeHtml(step.title)}"
                              title="启动此步骤倒计时"
                            >
                              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                                <circle cx="12" cy="13" r="8" />
                                <path d="M12 9v4l2.5 1.5M9 2h6" />
                              </svg>
                              ${escapeHtml(step.durationLabel)} · 计时
                            </button>
                          `
                          : `<span class="step-timer-trigger">${escapeHtml(step.durationLabel)}</span>`
                      }
                    </div>
                    <p class="step-detail">${escapeHtml(step.detail)}</p>
                  </li>
                `;
              })
              .join('')}
          </ol>

          <div class="serving-tip-box">
            <div class="serving-tip-title">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
              <span>土库曼餐桌礼仪与风味小贴士</span>
            </div>
            <p class="serving-tip-text">${escapeHtml(dish.servingTips)}</p>
          </div>
        </section>
      </div>
    `;
  }

  function updateModalServings(newMultiplier) {
    const dish = DISHES.find((d) => d.id === state.activeDishId);
    if (!dish) return;
    state.scaleMultiplier = newMultiplier;

    const currentServings = Math.round(dish.baseServings * newMultiplier * 10) / 10;
    const srvDisplay = document.getElementById('servingsDisplay');
    if (srvDisplay) srvDisplay.textContent = `${currentServings} 人份`;

    dom.modalBody.querySelectorAll('.scale-btn').forEach((btn) => {
      btn.classList.toggle('is-active', Number(btn.dataset.scale) === newMultiplier);
    });

    dom.modalBody.querySelectorAll('.ing-qty').forEach((qtyEl) => {
      const raw = qtyEl.dataset.baseAmount;
      const unit = qtyEl.dataset.unit || '';
      if (raw !== '') {
        qtyEl.textContent = `${formatAmount(Number(raw), newMultiplier)} ${unit}`;
      }
    });
  }

  function copyCurrentIngredients() {
    const dish = DISHES.find((d) => d.id === state.activeDishId);
    if (!dish) return;
    const servings = Math.round(dish.baseServings * state.scaleMultiplier * 10) / 10;
    const lines = [
      `【${dish.nameZh} · ${dish.nameTm} / ${dish.nameEn}】(${servings}人份 | 总耗时：${dish.timing.totalLabel})`,
      ...dish.ingredients.map((ing) => {
        const qty = ing.amount !== null ? `${formatAmount(ing.amount, state.scaleMultiplier)} ${ing.unit}` : ing.unit || '适量';
        return `- ${ing.name}：${qty}${ing.note ? `（${ing.note}）` : ''}`;
      })
    ];
    const text = lines.join('\n');

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(() => showToast(`已复制「${dish.nameZh}」${servings}人份食材清单`))
        .catch(() => showToast('复制失败，请手动选中复制'));
    } else {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      showToast(`已复制「${dish.nameZh}」${servings}人份食材清单`);
    }
  }

  // Kitchen Countdown Timer
  function startStepTimer(dishName, stepTitle, minutes) {
    clearInterval(timerState.intervalId);
    const totalSecs = Math.max(1, Math.round(minutes * 60));

    timerState.dishName = dishName;
    timerState.stepTitle = stepTitle;
    timerState.initialSeconds = totalSecs;
    timerState.remainingSeconds = totalSecs;
    timerState.running = true;

    dom.timerDishName.textContent = dishName;
    dom.timerStepLabel.textContent = stepTitle;
    dom.timerDisplay.textContent = formatTimer(totalSecs);
    dom.timerToggleBtn.textContent = '暂停';
    dom.timerPulse.className = 'timer-pulse';
    dom.floatingTimer.hidden = false;

    runTimerLoop();
    showToast(`已启动「${stepTitle}」倒计时（${minutes} 分钟）`);
  }

  function runTimerLoop() {
    clearInterval(timerState.intervalId);
    timerState.intervalId = setInterval(() => {
      if (!timerState.running) return;
      timerState.remainingSeconds -= 1;
      dom.timerDisplay.textContent = formatTimer(timerState.remainingSeconds);

      if (timerState.remainingSeconds <= 0) {
        clearInterval(timerState.intervalId);
        timerState.running = false;
        dom.timerToggleBtn.textContent = '已完成';
        dom.timerPulse.className = 'timer-pulse is-finished';
        playGentleChime();
        showToast(`计时结束：${timerState.dishName} · ${timerState.stepTitle}`);
      }
    }, 1000);
  }

  function toggleTimer() {
    if (timerState.remainingSeconds <= 0) {
      resetTimer();
      return;
    }
    timerState.running = !timerState.running;
    if (timerState.running) {
      dom.timerToggleBtn.textContent = '暂停';
      dom.timerPulse.className = 'timer-pulse';
      runTimerLoop();
    } else {
      clearInterval(timerState.intervalId);
      dom.timerToggleBtn.textContent = '继续';
      dom.timerPulse.className = 'timer-pulse is-paused';
    }
  }

  function resetTimer() {
    clearInterval(timerState.intervalId);
    timerState.remainingSeconds = timerState.initialSeconds;
    timerState.running = false;
    dom.timerDisplay.textContent = formatTimer(timerState.remainingSeconds);
    dom.timerToggleBtn.textContent = '开始';
    dom.timerPulse.className = 'timer-pulse is-paused';
  }

  function closeTimer() {
    clearInterval(timerState.intervalId);
    timerState.running = false;
    dom.floatingTimer.hidden = true;
  }

  // Event Binding
  function bindEvents() {
    // Category filters
    dom.filterChips.forEach((chip) => {
      chip.addEventListener('click', () => {
        state.category = chip.dataset.category;
        dom.filterChips.forEach((c) => {
          const active = c === chip;
          c.classList.toggle('is-active', active);
          c.setAttribute('aria-selected', String(active));
        });
        renderDishGrid();
      });
    });

    // Time filter
    dom.timeFilter.addEventListener('change', (e) => {
      state.timeBucket = e.target.value;
      renderDishGrid();
    });

    // Live search
    dom.searchInput.addEventListener('input', (e) => {
      state.query = e.target.value;
      renderDishGrid();
    });

    // Reset filters
    dom.resetFiltersBtn.addEventListener('click', () => {
      state.category = 'all';
      state.timeBucket = 'all';
      state.query = '';
      dom.timeFilter.value = 'all';
      dom.searchInput.value = '';
      dom.filterChips.forEach((c) => {
        const active = c.dataset.category === 'all';
        c.classList.toggle('is-active', active);
        c.setAttribute('aria-selected', String(active));
      });
      renderDishGrid();
    });

    // Dish card click & keyboard open
    dom.dishGrid.addEventListener('click', (e) => {
      const card = e.target.closest('.dish-card');
      if (card) openDishModal(card.dataset.dishId);
    });

    dom.dishGrid.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        const card = e.target.closest('.dish-card');
        if (card) {
          e.preventDefault();
          openDishModal(card.dataset.dishId);
        }
      }
    });

    // Trilingual table click & keyboard open
    dom.directoryBody.addEventListener('click', (e) => {
      const row = e.target.closest('tr[data-dish-id]');
      if (row) openDishModal(row.dataset.dishId);
    });

    dom.directoryBody.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        const row = e.target.closest('tr[data-dish-id]');
        if (row) {
          e.preventDefault();
          openDishModal(row.dataset.dishId);
        }
      }
    });

    // Modal controls
    dom.closeModalBtn.addEventListener('click', closeDishModal);
    dom.prevDishBtn.addEventListener('click', () => navigateModal(-1));
    dom.nextDishBtn.addEventListener('click', () => navigateModal(1));
    dom.printRecipeBtn.addEventListener('click', () => window.print());

    dom.modal.addEventListener('click', (e) => {
      if (e.target === dom.modal) closeDishModal();
    });

    // Modal internal delegated interactions
    dom.modalBody.addEventListener('click', (e) => {
      const scaleBtn = e.target.closest('.scale-btn');
      if (scaleBtn) {
        updateModalServings(Number(scaleBtn.dataset.scale));
        return;
      }

      if (e.target.closest('#copyIngredientsBtn')) {
        copyCurrentIngredients();
        return;
      }

      const timerTrigger = e.target.closest('.step-timer-trigger[data-timer-mins]');
      if (timerTrigger) {
        const dish = DISHES.find((d) => d.id === state.activeDishId);
        const mins = Number(timerTrigger.dataset.timerMins);
        const stepTitle = timerTrigger.dataset.timerStep;
        if (dish && mins > 0) {
          startStepTimer(dish.nameZh, stepTitle, mins);
        }
        return;
      }

      const stepToggle = e.target.closest('[data-toggle-step]');
      if (stepToggle && state.activeDishId) {
        const sIdx = Number(stepToggle.dataset.toggleStep);
        const set = state.completedSteps[state.activeDishId];
        if (set.has(sIdx)) set.delete(sIdx);
        else set.add(sIdx);

        const card = stepToggle.closest('.step-card');
        const numBtn = card.querySelector('.step-num-btn');
        const done = set.has(sIdx);
        card.classList.toggle('is-done', done);
        numBtn.textContent = done ? '✓' : String(sIdx + 1);

        const dish = DISHES.find((d) => d.id === state.activeDishId);
        const badge = document.getElementById('stepProgressBadge');
        if (badge && dish) {
          badge.textContent = `已完成 ${set.size} / ${dish.steps.length}`;
        }
      }
    });

    dom.modalBody.addEventListener('change', (e) => {
      const checkbox = e.target.closest('.ing-checkbox');
      if (!checkbox || !state.activeDishId) return;
      const idx = Number(checkbox.dataset.ingIdx);
      const set = state.checkedIngredients[state.activeDishId];
      if (checkbox.checked) set.add(idx);
      else set.delete(idx);

      const label = checkbox.closest('.ingredient-item');
      if (label) label.classList.toggle('is-checked', checkbox.checked);

      const dish = DISHES.find((d) => d.id === state.activeDishId);
      const badge = document.getElementById('ingProgressBadge');
      if (badge && dish) {
        badge.textContent = `已备 ${set.size} / ${dish.ingredients.length}`;
      }
    });

    // Global keyboard shortcuts when modal is open
    document.addEventListener('keydown', (e) => {
      if (dom.modal.hidden) return;
      if (e.key === 'Escape') closeDishModal();
      else if (e.key === 'ArrowLeft') navigateModal(-1);
      else if (e.key === 'ArrowRight') navigateModal(1);
    });

    // Timer buttons
    dom.timerToggleBtn.addEventListener('click', toggleTimer);
    dom.timerResetBtn.addEventListener('click', resetTimer);
    dom.timerCloseBtn.addEventListener('click', closeTimer);
  }

  function handleInitialHash() {
    const match = window.location.hash.match(/^#dish\/([a-z0-9-]+)$/i);
    if (match) {
      const target = DISHES.find((d) => d.id === match[1]);
      if (target) openDishModal(target.id, false);
    }
  }

  // Initialize
  updateCategoryCounts();
  renderDishGrid();
  renderDirectoryTable();
  renderCulturePillars();
  bindEvents();
  handleInitialHash();
})();
