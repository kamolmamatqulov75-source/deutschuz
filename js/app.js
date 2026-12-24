/* ==========================================================================
   DeutschUz — Main Application Engine (Vanilla JS, Zero Dependencies)
   Features: SRS Flashcards, der/die/das Trainer, 14 Grammar Lessons,
             Audio (Web Speech de-DE), Dialogues, Number & Clock Lab,
             Placement Quiz, Sentence Builder, Global Search, LocalStorage
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEY = 'deutschuz_progress_v1';
  const defaultState = {
    xp: 0,
    streak: 1,
    lastVisit: new Date().toISOString().slice(0, 10),
    masteredIds: [],
    hardIds: [],
    savedIds: [],
    completedGrammar: [],
    bestArtStreak: 0,
    bestQuizScore: 0,
    placementLevel: null,
    theme: 'light'
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...defaultState };
      const parsed = JSON.parse(raw);
      return { ...defaultState, ...parsed };
    } catch {
      return { ...defaultState };
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {}
    updateStatsUI();
  }

  const state = loadState();

  // Streak calculation
  (function updateDailyStreak() {
    const today = new Date().toISOString().slice(0, 10);
    if (state.lastVisit !== today) {
      const prev = new Date(state.lastVisit);
      const curr = new Date(today);
      const diffDays = Math.round((curr - prev) / (1000 * 60 * 60 * 24));
      state.streak = diffDays === 1 ? (state.streak || 0) + 1 : 1;
      state.lastVisit = today;
      saveState();
    }
  })();

  // Apply saved theme
  if (state.theme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
  }

  // Helpers
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function addXP(amount, msg) {
    state.xp += amount;
    saveState();
    if (msg) showToast(`+${amount} XP · ${msg}`);
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
  }

  // Speech Synthesis (de-DE)
  let germanVoice = null;
  function pickGermanVoice() {
    if (!('speechSynthesis' in window)) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    germanVoice = voices.find(v => v.lang && v.lang.toLowerCase() === 'de-de')
      || voices.find(v => v.lang && v.lang.toLowerCase().startsWith('de'))
      || null;
    return germanVoice;
  }
  if ('speechSynthesis' in window) {
    pickGermanVoice();
    window.speechSynthesis.onvoiceschanged = pickGermanVoice;
  }

  function speak(text, rate = 0.96, onEnd) {
    if (!('speechSynthesis' in window)) {
      showToast('Brauzeringiz ovozli o‘qishni qo‘llab-quvvatlamaydi.');
      if (onEnd) onEnd();
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'de-DE';
      u.rate = rate;
      if (germanVoice) u.voice = germanVoice;
      u.onend = () => { if (onEnd) onEnd(); };
      u.onerror = () => { if (onEnd) onEnd(); };
      window.speechSynthesis.speak(u);
    } catch {
      if (onEnd) onEnd();
    }
  }

  // View metadata for dynamic SEO titles & descriptions
  const VIEW_META = {
    'home': {
      title: 'DeutschUz — Nemis tilini o‘rganish | Bepul kurs, lug‘at va grammatika (A1–B2)',
      desc: 'O‘zbek tilida nemis tilini noldan B2 darajagacha o‘rganing: audio alifbo, der/die/das kartochkalar, 14 grammatika darsi, dialoglar va Goethe testlari.'
    },
    'alphabet': {
      title: 'Nemis tili alifbosi va talaffuz qoidalari (Audio bilan) — DeutschUz',
      desc: 'Nemis tilining 30 ta harfi (Ä, Ö, Ü, ß) va ei, ie, eu, sch, ch kabi harf birikmalarining o‘zbekcha tushuntirishli audio talaffuzi.'
    },
    'vocab': {
      title: 'Nemischa lug‘at va der/die/das kartochkalar (A1–B2) — DeutschUz',
      desc: '170+ eng muhim nemischa so‘zlar tarjimasi, ko‘plik shakli, audio talaffuz, 3D flashcard va artikl o‘yini.'
    },
    'grammar': {
      title: 'Nemis tili grammatikasi o‘zbek tilida (A1–B2 to‘liq qo‘llanma) — DeutschUz',
      desc: 'Artikllar, kelishiklar (Nominativ, Akkusativ, Dativ, Genitiv), fe’l tuslanishi, Perfekt, modal fe’llar va 40 ta noto‘g‘ri fe’l jadvali.'
    },
    'dialogues': {
      title: 'Nemischa dialoglar va eshitib tushunish (Audio bilan) — DeutschUz',
      desc: 'Tanishuv, kafe, yo‘l so‘rash, shifokor, mehmonxona, kvartira va ish intervyusi bo‘yicha tayyor nemischa dialoglar.'
    },
    'tools': {
      title: 'Nemischa raqamlar, soat va sana kalkulyatori — DeutschUz',
      desc: 'Istalgan sonni nemischa so‘z bilan yozing va eshiting. Rasmiy va og‘zaki soat aytish hamda hafta kunlari va oylar.'
    },
    'quiz': {
      title: 'Nemis tili darajani aniqlash testi va mashqlar (A1–B2) — DeutschUz',
      desc: 'Nemis tili darajangizni bepul aniqlang: grammatika testi, placement test va gap tuzish o‘yini.'
    },
    'guide': {
      title: 'Goethe, Telc, ÖSD imtihonlari va Germaniyada o‘qish qo‘llanmasi — DeutschUz',
      desc: 'Germaniya imtihon tuzilmasi, Ausbildung va universitet uchun kerakli til darajalari hamda tez-tez beriladigan savollar.'
    }
  };

  let currentView = 'home';
  function navigate(viewId, pushHash = true) {
    if (!VIEW_META[viewId]) viewId = 'home';
    currentView = viewId;
    $$('.view').forEach(v => v.classList.toggle('active', v.id === `view-${viewId}`));
    $$('.nav-btn').forEach(b => b.classList.toggle('active', b.dataset.view === viewId));

    const meta = VIEW_META[viewId];
    document.title = meta.title;
    const descEl = $('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', meta.desc);

    if (pushHash) {
      try { history.replaceState(null, '', viewId === 'home' ? '#bosh-sahifa' : `#${viewId}`); } catch {}
    }
    const nav = $('#main-nav');
    if (nav) nav.classList.remove('open');
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Stop auto-playing dialogue if leaving
    if (viewId !== 'dialogues' && 'speechSynthesis' in window) {
      dialogueAutoPlaying = false;
    }
  }

  function formatArticleWord(w) {
    if (!w.art) return `<strong>${esc(w.de)}</strong>`;
    return `<span class="article-word-${w.art}">${w.art}</span> <strong>${esc(w.de)}</strong>`;
  }

  function articleBadge(art) {
    if (!art) return `<span class="badge badge-neutral">ibora/fe’l</span>`;
    return `<span class="badge badge-${art}">${art}</span>`;
  }

  // Update Header & Dashboard Stats
  function updateStatsUI() {
    const totalWords = window.VOCAB_DATA.length;
    const mastered = state.masteredIds.length;
    const totalGrammar = window.GRAMMAR_LESSONS.length;
    const doneGrammar = state.completedGrammar.length;

    const xpEl = $('#header-xp');
    if (xpEl) xpEl.textContent = `${state.xp} XP`;

    const setTxt = (id, val) => { const e = $(id); if (e) e.textContent = val; };
    setTxt('#stat-mastered', `${mastered} / ${totalWords}`);
    setTxt('#stat-grammar', `${doneGrammar} / ${totalGrammar}`);
    setTxt('#stat-streak', `${state.streak} kun`);
    setTxt('#stat-xp', `${state.xp} XP`);
    setTxt('#stat-level', state.placementLevel || 'A1');

    const wPct = Math.min(100, Math.round((mastered / totalWords) * 100));
    const gPct = Math.min(100, Math.round((doneGrammar / totalGrammar) * 100));
    const sPct = Math.min(100, Math.round((state.bestArtStreak / 15) * 100));
    const xpPct = Math.min(100, Math.round(((state.xp % 500) / 500) * 100));

    const setW = (id, pct) => { const e = $(id); if (e) e.style.width = `${pct}%`; };
    setW('#bar-mastered', wPct);
    setW('#bar-grammar', gPct);
    setW('#bar-art', sPct);
    setW('#bar-xp', xpPct);
  }

  // Word of the Day (deterministic per date)
  function renderWordOfDay() {
    const nouns = window.VOCAB_DATA.filter(w => w.art);
    const dayIndex = Math.floor(Date.now() / (1000 * 60 * 60 * 24)) % nouns.length;
    const w = nouns[dayIndex];
    const box = $('#word-of-day');
    if (!box || !w) return;
    box.innerHTML = `
      <div class="wod-top">
        <span class="section-kicker" style="margin:0;">Kun so‘zi · ${w.level}</span>
        <div style="display:flex;gap:6px;align-items:center;">
          ${articleBadge(w.art)}
          <button class="audio-btn audio-icon-btn" type="button" id="wod-audio" title="Eshitish">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>
          </button>
        </div>
      </div>
      <div class="wod-word">${formatArticleWord(w)}</div>
      <div style="display:flex;gap:12px;align-items:center;font-size:13px;color:var(--text-muted);margin-top:2px;">
        <span class="mono">${esc(w.ipa)}</span>
        ${w.pl ? `<span>Ko‘plik: <strong>die ${esc(w.pl)}</strong></span>` : ''}
      </div>
      <div class="wod-meaning">${esc(w.uz)}</div>
      <div class="wod-example"><strong>${esc(w.exDe)}</strong><br>${esc(w.exUz)}</div>
    `;
    $('#wod-audio')?.addEventListener('click', () => speak(`${w.art} ${w.de}. ${w.exDe}`));
  }

  /* ========================= ALPHABET ========================= */
  function renderAlphabet() {
    const grid = $('#alpha-grid');
    if (!grid) return;
    grid.innerHTML = window.ALPHABET_DATA.map((item, idx) => `
      <button class="alpha-card ${item.umlaut ? 'umlaut' : ''}" type="button" data-idx="${idx}" aria-label="${esc(item.l)} — ${esc(item.ex)}">
        <div class="alpha-letter">${esc(item.l)}</div>
        <div class="alpha-sound">${esc(item.sound)}</div>
        <div class="alpha-word">${esc(item.ex)}</div>
        <div class="alpha-uz">${esc(item.uz)}</div>
      </button>
    `).join('');

    grid.addEventListener('click', e => {
      const btn = e.target.closest('.alpha-card');
      if (!btn) return;
      const item = window.ALPHABET_DATA[Number(btn.dataset.idx)];
      speak(`${item.say}. ${item.ex}`, 0.85);
    });

    const combos = $('#combo-grid');
    if (combos) {
      combos.innerHTML = window.PRONUNCIATION_COMBOS.map(c => `
        <div class="combo-card">
          <div class="combo-head">
            <span class="combo-letters">${esc(c.combo)}</span>
            <span class="combo-ipa">${esc(c.ipa)}</span>
          </div>
          <p style="font-size:13.5px;color:var(--text-secondary);margin:0 0 8px;">${esc(c.desc)}</p>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
            <span style="font-size:13px;font-weight:600;">${esc(c.ex)}</span>
            <button class="audio-btn" type="button" data-speak="${esc(c.ex)}">Eshitish</button>
          </div>
        </div>
      `).join('');

      combos.addEventListener('click', e => {
        const b = e.target.closest('[data-speak]');
        if (b) speak(b.dataset.speak, 0.82);
      });
    }

    // Listening mini-test for alphabet
    let currentTarget = null;
    function newAlphaQuiz() {
      const pool = window.ALPHABET_DATA;
      currentTarget = pool[Math.floor(Math.random() * pool.length)];
      const choices = [currentTarget];
      while (choices.length < 4) {
        const r = pool[Math.floor(Math.random() * pool.length)];
        if (!choices.some(c => c.l === r.l)) choices.push(r);
      }
      choices.sort(() => Math.random() - 0.5);
      const wrap = $('#alpha-quiz-opts');
      const fb = $('#alpha-quiz-fb');
      if (fb) fb.innerHTML = '';
      if (!wrap) return;
      wrap.innerHTML = choices.map(c => `
        <button class="chip" style="padding:12px 22px;font-size:18px;font-family:var(--font-serif);" type="button" data-ans="${esc(c.l)}">${esc(c.l)}</button>
      `).join('');
    }
    $('#alpha-quiz-play')?.addEventListener('click', () => {
      if (!currentTarget) newAlphaQuiz();
      speak(`${currentTarget.say}. ${currentTarget.ex}`, 0.8);
    });
    $('#alpha-quiz-next')?.addEventListener('click', () => {
      newAlphaQuiz();
      speak(`${currentTarget.say}. ${currentTarget.ex}`, 0.8);
    });
    $('#alpha-quiz-opts')?.addEventListener('click', e => {
      const btn = e.target.closest('[data-ans]');
      if (!btn || !currentTarget) return;
      const ok = btn.dataset.ans === currentTarget.l;
      const fb = $('#alpha-quiz-fb');
      if (ok) {
        fb.innerHTML = `<div class="feedback-banner success">To‘g‘ri! <strong>${esc(currentTarget.l)}</strong> — <em>${esc(currentTarget.ex)}</em> (${esc(currentTarget.uz)}).</div>`;
        addXP(5, 'Alifbo mashqi');
      } else {
        fb.innerHTML = `<div class="feedback-banner error">Bu emas. To‘g‘ri javob: <strong>${esc(currentTarget.l)}</strong> — <em>${esc(currentTarget.ex)}</em>.</div>`;
      }
    });
    newAlphaQuiz();
  }

  /* ========================= VOCABULARY ========================= */
  let vocabFilters = { level: 'ALL', cat: 'all', art: 'ALL', search: '', onlySaved: false };
  let fcIndex = 0;
  let fcList = [];
  let artCurrent = null;
  let artStreak = 0;
  let artLocked = false;

  function getFilteredVocab() {
    const q = vocabFilters.search.trim().toLowerCase();
    return window.VOCAB_DATA.filter(w => {
      if (vocabFilters.level !== 'ALL' && w.level !== vocabFilters.level) return false;
      if (vocabFilters.cat !== 'all' && w.cat !== vocabFilters.cat) return false;
      if (vocabFilters.art !== 'ALL' && w.art !== vocabFilters.art) return false;
      if (vocabFilters.onlySaved && !state.savedIds.includes(w.id)) return false;
      if (q) {
        const hay = `${w.art} ${w.de} ${w.uz} ${w.exDe} ${w.exUz}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderVocabModule() {
    // Populate categories
    const catSel = $('#vocab-cat');
    if (catSel) {
      catSel.innerHTML = window.VOCAB_CATEGORIES.map(c =>
        `<option value="${c.id}">${esc(c.label)}</option>`
      ).join('');
      catSel.addEventListener('change', () => {
        vocabFilters.cat = catSel.value;
        fcIndex = 0;
        refreshVocabViews();
      });
    }

    $('#vocab-search')?.addEventListener('input', e => {
      vocabFilters.search = e.target.value;
      fcIndex = 0;
      refreshVocabViews();
    });

    $$('[data-vocab-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        $$('[data-vocab-tab]').forEach(b => b.classList.toggle('active', b === btn));
        const mode = btn.dataset.vocabTab;
        $$('.vocab-pane').forEach(p => p.style.display = p.dataset.pane === mode ? 'block' : 'none');
        if (mode === 'trainer') nextArticleCard();
      });
    });

    $$('[data-level-filter]').forEach(btn => {
      btn.addEventListener('click', () => {
        $$('[data-level-filter]').forEach(b => b.classList.toggle('active', b === btn));
        vocabFilters.level = btn.dataset.levelFilter;
        fcIndex = 0;
        refreshVocabViews();
      });
    });

    $$('[data-art-filter]').forEach(btn => {
      btn.addEventListener('click', () => {
        $$('[data-art-filter]').forEach(b => b.classList.toggle('active', b === btn));
        vocabFilters.art = btn.dataset.artFilter;
        fcIndex = 0;
        refreshVocabViews();
      });
    });

    $('#vocab-only-saved')?.addEventListener('click', function () {
      vocabFilters.onlySaved = !vocabFilters.onlySaved;
      this.classList.toggle('active', vocabFilters.onlySaved);
      fcIndex = 0;
      refreshVocabViews();
    });

    // Flashcard events
    const wrap = $('#fc-wrap');
    wrap?.addEventListener('click', e => {
      if (e.target.closest('button')) return;
      wrap.classList.toggle('flipped');
    });
    $('#fc-prev')?.addEventListener('click', () => {
      if (!fcList.length) return;
      fcIndex = (fcIndex - 1 + fcList.length) % fcList.length;
      renderFlashcard();
    });
    $('#fc-next')?.addEventListener('click', () => {
      if (!fcList.length) return;
      fcIndex = (fcIndex + 1) % fcList.length;
      renderFlashcard();
    });
    $('#fc-shuffle')?.addEventListener('click', () => {
      fcList = [...fcList].sort(() => Math.random() - 0.5);
      fcIndex = 0;
      renderFlashcard();
      showToast('Kartochkalar aralashtirildi');
    });
    $('#fc-audio-normal')?.addEventListener('click', e => {
      e.stopPropagation();
      const w = fcList[fcIndex];
      if (w) speak(`${w.art} ${w.de}`, 0.95);
    });
    $('#fc-audio-slow')?.addEventListener('click', e => {
      e.stopPropagation();
      const w = fcList[fcIndex];
      if (w) speak(`${w.art} ${w.de}`, 0.65);
    });
    $('#fc-save-btn')?.addEventListener('click', e => {
      e.stopPropagation();
      const w = fcList[fcIndex];
      if (!w) return;
      toggleSavedWord(w.id);
      renderFlashcard();
      renderVocabTable();
    });

    $$('[data-fc-grade]').forEach(btn => {
      btn.addEventListener('click', () => {
        const w = fcList[fcIndex];
        if (!w) return;
        const grade = btn.dataset.fcGrade;
        if (grade === 'good') {
          if (!state.masteredIds.includes(w.id)) {
            state.masteredIds.push(w.id);
            addXP(10, 'Yangi so‘z yodlandi!');
          }
          state.hardIds = state.hardIds.filter(id => id !== w.id);
        } else if (grade === 'hard') {
          if (!state.hardIds.includes(w.id)) state.hardIds.push(w.id);
        } else {
          state.masteredIds = state.masteredIds.filter(id => id !== w.id);
        }
        saveState();
        fcIndex = (fcIndex + 1) % fcList.length;
        renderFlashcard();
      });
    });

    // Keyboard shortcuts for Flashcards
    document.addEventListener('keydown', e => {
      if (currentView !== 'vocab' || ['INPUT', 'SELECT', 'TEXTAREA'].includes(e.target.tagName)) return;
      const fcPane = $('[data-pane="flashcards"]');
      if (!fcPane || fcPane.style.display === 'none') return;
      if (e.code === 'Space') { e.preventDefault(); wrap?.classList.toggle('flipped'); }
      if (e.code === 'ArrowRight') { fcIndex = (fcIndex + 1) % Math.max(1, fcList.length); renderFlashcard(); }
      if (e.code === 'ArrowLeft') { fcIndex = (fcIndex - 1 + Math.max(1, fcList.length)) % Math.max(1, fcList.length); renderFlashcard(); }
      if (e.key.toLowerCase() === 'a') { const w = fcList[fcIndex]; if (w) speak(`${w.art} ${w.de}`); }
    });

    // Article trainer buttons
    $$('.art-choice').forEach(btn => {
      btn.addEventListener('click', () => checkArticleChoice(btn.dataset.art, btn));
    });
    $('#art-next')?.addEventListener('click', nextArticleCard);
    $('#art-speak')?.addEventListener('click', () => {
      if (artCurrent) speak(artCurrent.de, 0.9);
    });

    refreshVocabViews();
    nextArticleCard();
  }

  function toggleSavedWord(id) {
    if (state.savedIds.includes(id)) {
      state.savedIds = state.savedIds.filter(x => x !== id);
    } else {
      state.savedIds.push(id);
      showToast('So‘z saqlanganlarga qo‘shildi');
    }
    saveState();
  }

  function refreshVocabViews() {
    fcList = getFilteredVocab();
    if (fcIndex >= fcList.length) fcIndex = 0;
    const countEl = $('#vocab-count');
    if (countEl) countEl.textContent = `${fcList.length} ta so‘z topildi`;
    renderFlashcard();
    renderVocabTable();
  }

  function renderFlashcard() {
    const wrap = $('#fc-wrap');
    if (!wrap) return;
    wrap.classList.remove('flipped');
    const pos = $('#fc-pos');
    if (!fcList.length) {
      if (pos) pos.textContent = '0 / 0';
      $('#fc-front-word').textContent = 'So‘z topilmadi';
      $('#fc-front-ipa').textContent = 'Filtrni o‘zgartirib ko‘ring';
      return;
    }
    const w = fcList[fcIndex];
    const saved = state.savedIds.includes(w.id);
    const mastered = state.masteredIds.includes(w.id);
    if (pos) pos.textContent = `${fcIndex + 1} / ${fcList.length}`;
    $('#fc-badge-art').innerHTML = `${articleBadge(w.art)} <span class="badge badge-level">${w.level}</span> ${mastered ? '<span class="badge badge-das">Yodlangan</span>' : ''}`;
    $('#fc-front-word').innerHTML = formatArticleWord(w);
    $('#fc-front-ipa').textContent = `${w.ipa}${w.pl ? `  ·  Ko‘plik: die ${w.pl}` : ''}`;
    $('#fc-save-btn').textContent = saved ? '★ Saqlangan' : '☆ Saqlash';
    $('#fc-back-word').innerHTML = formatArticleWord(w);
    $('#fc-back-uz').textContent = w.uz;
    $('#fc-back-ex').innerHTML = `<div><strong>${esc(w.exDe)}</strong></div><div style="color:var(--text-secondary);margin-top:4px;">${esc(w.exUz)}</div>${w.tip ? `<div style="margin-top:8px;color:var(--gold);font-size:13px;"><strong>Maslahat:</strong> ${esc(w.tip)}</div>` : ''}`;
  }

  function renderVocabTable() {
    const tbody = $('#vocab-tbody');
    if (!tbody) return;
    if (!fcList.length) {
      tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;color:var(--text-muted);padding:32px;">Hech qanday so‘z topilmadi. Filtrni tozalab ko‘ring.</td></tr>`;
      return;
    }
    tbody.innerHTML = fcList.map(w => {
      const saved = state.savedIds.includes(w.id);
      const mastered = state.masteredIds.includes(w.id);
      return `
        <tr>
          <td><span class="badge badge-level">${w.level}</span></td>
          <td>${formatArticleWord(w)}<div class="mono" style="font-size:12px;color:var(--text-muted);">${esc(w.ipa)}</div></td>
          <td>${w.pl ? `die ${esc(w.pl)}` : '—'}</td>
          <td><strong>${esc(w.uz)}</strong>${mastered ? ' <span class="badge badge-das" style="margin-left:4px;">✓</span>' : ''}</td>
          <td style="font-size:13px;color:var(--text-secondary);max-width:260px;">${esc(w.exDe)}</td>
          <td>
            <div style="display:flex;gap:6px;">
              <button class="audio-btn audio-icon-btn" type="button" data-row-speak="${esc((w.art ? w.art + ' ' : '') + w.de)}" title="Eshitish">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
              </button>
              <button class="btn btn-ghost btn-sm" type="button" data-row-save="${w.id}" title="Saqlash">${saved ? '★' : '☆'}</button>
            </div>
          </td>
        </tr>
      `;
    }).join('');

    tbody.onclick = e => {
      const sp = e.target.closest('[data-row-speak]');
      if (sp) speak(sp.dataset.rowSpeak, 0.9);
      const sv = e.target.closest('[data-row-save]');
      if (sv) {
        toggleSavedWord(Number(sv.dataset.rowSave));
        renderVocabTable();
      }
    };
  }

  function nextArticleCard() {
    const nouns = window.VOCAB_DATA.filter(w => ['der', 'die', 'das'].includes(w.art));
    artCurrent = nouns[Math.floor(Math.random() * nouns.length)];
    artLocked = false;
    const wEl = $('#art-word');
    if (wEl) wEl.textContent = artCurrent.de;
    const uzEl = $('#art-uz');
    if (uzEl) uzEl.textContent = `${artCurrent.uz} · (${artCurrent.level})`;
    $('#art-fb').innerHTML = '';
    $('#art-streak').textContent = artStreak;
    $('#art-best').textContent = state.bestArtStreak;
    $$('.art-choice').forEach(b => {
      b.classList.remove('correct', 'wrong');
      b.disabled = false;
    });
  }

  function checkArticleChoice(choice, btn) {
    if (artLocked || !artCurrent) return;
    artLocked = true;
    const ok = choice === artCurrent.art;
    if (ok) {
      btn.classList.add('correct');
      artStreak++;
      if (artStreak > state.bestArtStreak) state.bestArtStreak = artStreak;
      addXP(8, `To‘g‘ri! ${artCurrent.art} ${artCurrent.de}`);
      $('#art-fb').innerHTML = `<div class="feedback-banner success"><strong>To‘g‘ri!</strong> <span class="article-word-${artCurrent.art}">${artCurrent.art} ${esc(artCurrent.de)}</span>${artCurrent.pl ? ` (ko‘plik: die ${esc(artCurrent.pl)})` : ''}.${artCurrent.tip ? `<br><small>${esc(artCurrent.tip)}</small>` : ''}</div>`;
    } else {
      btn.classList.add('wrong');
      const rightBtn = $(`.art-choice[data-art="${artCurrent.art}"]`);
      if (rightBtn) rightBtn.classList.add('correct');
      artStreak = 0;
      $('#art-fb').innerHTML = `<div class="feedback-banner error"><strong>Xato!</strong> To‘g‘ri artikl: <strong>${artCurrent.art} ${esc(artCurrent.de)}</strong>.${artCurrent.tip ? `<br><small>${esc(artCurrent.tip)}</small>` : ''}</div>`;
    }
    $('#art-streak').textContent = artStreak;
    $('#art-best').textContent = state.bestArtStreak;
    saveState();
    speak(`${artCurrent.art} ${artCurrent.de}`, 0.9);
  }

  /* ========================= GRAMMAR ========================= */
  let currentLessonIdx = 0;
  function renderGrammarModule() {
    const sidebar = $('#grammar-sidebar');
    if (!sidebar) return;
    sidebar.innerHTML = window.GRAMMAR_LESSONS.map((les, i) => {
      const done = state.completedGrammar.includes(les.id);
      return `
        <button class="grammar-nav-item ${i === currentLessonIdx ? 'active' : ''} ${done ? 'done' : ''}" type="button" data-les-idx="${i}">
          <span class="grammar-nav-num">${done ? '✓' : les.num}</span>
          <span><span style="display:block;font-size:11px;opacity:0.7;">${les.level}</span>${esc(les.title)}</span>
        </button>
      `;
    }).join('');

    sidebar.onclick = e => {
      const btn = e.target.closest('[data-les-idx]');
      if (!btn) return;
      currentLessonIdx = Number(btn.dataset.lesIdx);
      renderGrammarModule();
    };

    const les = window.GRAMMAR_LESSONS[currentLessonIdx];
    const done = state.completedGrammar.includes(les.id);
    const article = $('#grammar-article');
    if (!article) return;

    let bodyHtml = les.html || '';
    if (les.isVerbTable) {
      bodyHtml = `
        <p>Nemis tilida noto‘g‘ri fe’llarni <strong>Infinitiv · Präsens (er/sie) · Präteritum · Perfekt</strong> shakllari bilan birga yodlash eng samarali usuldir.</p>
        <div class="search-wrap" style="margin:14px 0;">
          <svg class="search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          <input class="input" id="verb-search" type="search" placeholder="Fe’l qidiring (masalan: gehen, yemoq, sah...)" />
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr><th>Infinitiv</th><th>Präsens (er/sie)</th><th>Präteritum</th><th>Perfekt</th><th>O‘zbekcha</th><th>Audio</th></tr>
            </thead>
            <tbody id="verb-tbody"></tbody>
          </table>
        </div>
      `;
    }

    article.innerHTML = `
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px;">
        <span class="badge badge-level">Dars ${les.num} · ${les.level}</span>
        ${done ? '<span class="badge badge-das">✓ Tugatilgan</span>' : ''}
      </div>
      <h3>${esc(les.title)}</h3>
      <p style="font-size:16px;color:var(--text);">${esc(les.summary)}</p>
      <hr style="border:none;border-top:1px solid var(--border);margin:20px 0;" />
      ${bodyHtml}
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-top:28px;padding-top:20px;border-top:1px solid var(--border);">
        <button class="btn btn-secondary" type="button" id="g-prev" ${currentLessonIdx === 0 ? 'disabled style="opacity:0.45;"' : ''}>← Oldingi dars</button>
        <button class="btn ${done ? 'btn-secondary' : 'btn-primary'}" type="button" id="g-complete">${done ? 'Tugatilgan ✓' : 'Darsni tugatdim (+20 XP)'}</button>
        <button class="btn btn-secondary" type="button" id="g-next" ${currentLessonIdx === window.GRAMMAR_LESSONS.length - 1 ? 'disabled style="opacity:0.45;"' : ''}>Keyingi dars →</button>
      </div>
    `;

    $('#g-prev')?.addEventListener('click', () => {
      if (currentLessonIdx > 0) { currentLessonIdx--; renderGrammarModule(); }
    });
    $('#g-next')?.addEventListener('click', () => {
      if (currentLessonIdx < window.GRAMMAR_LESSONS.length - 1) { currentLessonIdx++; renderGrammarModule(); }
    });
    $('#g-complete')?.addEventListener('click', () => {
      if (!state.completedGrammar.includes(les.id)) {
        state.completedGrammar.push(les.id);
        addXP(20, 'Grammatika darsi tugatildi!');
        renderGrammarModule();
      }
    });

    if (les.isVerbTable) {
      const renderVerbs = (q = '') => {
        const lq = q.trim().toLowerCase();
        const rows = window.IRREGULAR_VERBS.filter(v =>
          !lq || `${v.inf} ${v.praesens} ${v.praet} ${v.perf} ${v.uz}`.toLowerCase().includes(lq)
        );
        const tb = $('#verb-tbody');
        if (!tb) return;
        tb.innerHTML = rows.map(v => `
          <tr>
            <td><strong>${esc(v.inf)}</strong></td>
            <td>${esc(v.praesens)}</td>
            <td>${esc(v.praet)}</td>
            <td>${esc(v.perf)}</td>
            <td>${esc(v.uz)}</td>
            <td><button class="audio-btn audio-icon-btn" type="button" data-vspeak="${esc(v.inf)}, ${esc(v.praet)}, ${esc(v.perf)}">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
            </button></td>
          </tr>
        `).join('');
        tb.onclick = e => {
          const b = e.target.closest('[data-vspeak]');
          if (b) speak(b.dataset.vspeak, 0.85);
        };
      };
      renderVerbs('');
      $('#verb-search')?.addEventListener('input', e => renderVerbs(e.target.value));
    }
  }

  /* ========================= DIALOGUES ========================= */
  let currentDlgIdx = 0;
  let showDlgUz = true;
  let dialogueAutoPlaying = false;

  function renderDialoguesModule() {
    const list = $('#dialogue-list');
    if (!list) return;
    list.innerHTML = window.DIALOGUES_DATA.map((d, i) => `
      <button class="dialogue-item ${i === currentDlgIdx ? 'active' : ''}" type="button" data-dlg-idx="${i}">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:3px;">
          <strong style="font-size:14.5px;">${esc(d.title)}</strong>
          <span class="badge badge-level">${d.level}</span>
        </div>
        <span style="font-size:12.5px;color:var(--text-muted);">${esc(d.setting)} · ${d.lines.length} ta replika</span>
      </button>
    `).join('');

    list.onclick = e => {
      const btn = e.target.closest('[data-dlg-idx]');
      if (!btn) return;
      dialogueAutoPlaying = false;
      currentDlgIdx = Number(btn.dataset.dlgIdx);
      renderDialoguesModule();
    };

    const dlg = window.DIALOGUES_DATA[currentDlgIdx];
    const stage = $('#dialogue-stage');
    if (!stage) return;
    stage.innerHTML = `
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-bottom:16px;">
        <div>
          <span class="badge badge-level">${dlg.level} · ${esc(dlg.setting)}</span>
          <h3 class="serif" style="margin:6px 0 0;font-size:26px;">${esc(dlg.title)}</h3>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;">
          <button class="btn btn-primary btn-sm" type="button" id="dlg-play-all">▶ Hammasini eshitish</button>
          <button class="btn btn-secondary btn-sm" type="button" id="dlg-toggle-uz">${showDlgUz ? 'Tarjimani yashirish' : 'Tarjimani ko‘rsatish'}</button>
        </div>
      </div>
      <div class="chat-stream">
        ${dlg.lines.map((ln, idx) => `
          <div class="chat-bubble ${ln.sp === 'B' ? 'b' : ''}" id="dlg-line-${idx}">
            <div class="chat-speaker">
              <span>${esc(ln.role)}</span>
              <button class="audio-btn" type="button" data-ln-idx="${idx}">Eshitish</button>
            </div>
            <div class="chat-de">${esc(ln.de)}</div>
            ${showDlgUz ? `<div class="chat-uz">${esc(ln.uz)}</div>` : ''}
          </div>
        `).join('')}
      </div>
    `;

    stage.onclick = e => {
      const b = e.target.closest('[data-ln-idx]');
      if (b) {
        const idx = Number(b.dataset.lnIdx);
        dialogueAutoPlaying = false;
        $$('.chat-bubble').forEach(c => c.classList.remove('playing'));
        $(`#dlg-line-${idx}`)?.classList.add('playing');
        speak(dlg.lines[idx].de, 0.9, () => $(`#dlg-line-${idx}`)?.classList.remove('playing'));
      }
    };

    $('#dlg-toggle-uz')?.addEventListener('click', () => {
      showDlgUz = !showDlgUz;
      renderDialoguesModule();
    });

    $('#dlg-play-all')?.addEventListener('click', () => {
      dialogueAutoPlaying = true;
      let i = 0;
      const playNext = () => {
        if (!dialogueAutoPlaying || i >= dlg.lines.length) {
          $$('.chat-bubble').forEach(c => c.classList.remove('playing'));
          dialogueAutoPlaying = false;
          return;
        }
        $$('.chat-bubble').forEach(c => c.classList.remove('playing'));
        const cur = $(`#dlg-line-${i}`);
        cur?.classList.add('playing');
        cur?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        const lineText = dlg.lines[i].de;
        i++;
        speak(lineText, 0.9, () => setTimeout(playNext, 350));
      };
      playNext();
    });
  }

  /* ========================= NUMBERS & CLOCK LAB ========================= */
  function numberToGerman(n) {
    n = Math.floor(Number(n));
    if (isNaN(n) || n < 0 || n > 9999) return 'Iltimos, 0 dan 9999 gacha son kiriting.';
    if (n === 0) return 'null';
    const ones = ['', 'ein', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun',
      'zehn', 'elf', 'zwölf', 'dreizehn', 'vierzehn', 'fünfzehn', 'sechzehn', 'siebzehn', 'achtzehn', 'neunzehn'];
    const tens = ['', '', 'zwanzig', 'dreißig', 'vierzig', 'fünfzig', 'sechzig', 'siebzig', 'achtzig', 'neunzig'];

    function under100(x, standalone) {
      if (x === 0) return '';
      if (x === 1) return standalone ? 'eins' : 'ein';
      if (x < 20) return ones[x];
      const o = x % 10;
      const t = Math.floor(x / 10);
      return o === 0 ? tens[t] : `${ones[o]}und${tens[t]}`;
    }

    function under1000(x) {
      if (x < 100) return under100(x, true);
      const h = Math.floor(x / 100);
      const r = x % 100;
      return `${h === 1 ? 'ein' : ones[h]}hundert${under100(r, true)}`;
    }

    if (n < 1000) return under1000(n);
    const th = Math.floor(n / 1000);
    const r = n % 1000;
    return `${th === 1 ? 'ein' : ones[th]}tausend${r > 0 ? under1000(r) : ''}`;
  }

  function renderToolsModule() {
    const numInput = $('#num-input');
    const numOut = $('#num-output');
    const updateNum = () => {
      const val = Math.min(9999, Math.max(0, Number(numInput.value || 0)));
      numOut.textContent = numberToGerman(val);
    };
    numInput?.addEventListener('input', updateNum);
    $('#num-speak')?.addEventListener('click', () => speak(numOut.textContent, 0.85));
    $$('[data-quick-num]').forEach(b => b.addEventListener('click', () => {
      numInput.value = b.dataset.quickNum;
      updateNum();
      speak(numOut.textContent, 0.85);
    }));
    updateNum();

    // Clock Lab
    const hourRange = $('#clock-hour');
    const minRange = $('#clock-min');
    const updateClock = () => {
      const h = Number(hourRange.value);
      const m = Number(minRange.value);
      const hh = String(h).padStart(2, '0');
      const mm = String(m).padStart(2, '0');
      $('#clock-digital').textContent = `${hh}:${mm}`;

      // Official time
      const hWord = h === 1 ? 'ein' : numberToGerman(h);
      const official = `Es ist ${hWord} Uhr${m > 0 ? ' ' + numberToGerman(m) : ''}.`;
      $('#clock-official').textContent = official;

      // Colloquial time
      const h12 = h % 12 || 12;
      const nextH12 = (h % 12) + 1;
      const hw = h12 === 1 ? 'eins' : numberToGerman(h12);
      const nhw = nextH12 === 1 ? 'eins' : numberToGerman(nextH12);
      let col = '';
      if (m === 0) col = `Es ist ${h12 === 1 ? 'eins' : numberToGerman(h12)}.`;
      else if (m === 15) col = `Es ist Viertel nach ${hw}.`;
      else if (m === 30) col = `Es ist halb ${nhw}.`;
      else if (m === 45) col = `Es ist Viertel vor ${nhw}.`;
      else if (m < 25) col = `Es ist ${numberToGerman(m)} nach ${hw}.`;
      else if (m < 30) col = `Es ist ${numberToGerman(30 - m)} vor halb ${nhw}.`;
      else if (m < 40) col = `Es ist ${numberToGerman(m - 30)} nach halb ${nhw}.`;
      else col = `Es ist ${numberToGerman(60 - m)} vor ${nhw}.`;
      $('#clock-colloquial').textContent = col;

      // Update SVG clock hands
      const mAngle = m * 6;
      const hAngle = (h % 12) * 30 + m * 0.5;
      $('#hand-min')?.setAttribute('transform', `rotate(${mAngle} 70 70)`);
      $('#hand-hour')?.setAttribute('transform', `rotate(${hAngle} 70 70)`);
    };
    hourRange?.addEventListener('input', updateClock);
    minRange?.addEventListener('input', updateClock);
    $('#clock-speak-off')?.addEventListener('click', () => speak($('#clock-official').textContent, 0.88));
    $('#clock-speak-col')?.addEventListener('click', () => speak($('#clock-colloquial').textContent, 0.88));
    updateClock();

    // Days & Months
    const daysEl = $('#days-grid');
    if (daysEl) {
      daysEl.innerHTML = window.GERMAN_DAYS.map(d => `
        <button class="alpha-card" type="button" data-speak-dm="der ${esc(d.de)}">
          <div class="badge badge-der" style="margin-bottom:6px;">der</div>
          <div style="font-family:var(--font-serif);font-size:18px;font-weight:700;">${esc(d.de)}</div>
          <div class="alpha-uz" style="margin-top:4px;">${esc(d.uz)}</div>
        </button>
      `).join('');
      daysEl.onclick = e => { const b = e.target.closest('[data-speak-dm]'); if (b) speak(b.dataset.speakDm, 0.88); };
    }
    const monthsEl = $('#months-grid');
    if (monthsEl) {
      monthsEl.innerHTML = window.GERMAN_MONTHS.map(m => `
        <button class="alpha-card" type="button" data-speak-dm="der ${esc(m.de)}">
          <div class="alpha-uz">${esc(m.season)}</div>
          <div style="font-family:var(--font-serif);font-size:17px;font-weight:700;margin-top:3px;">${esc(m.de)}</div>
          <div class="alpha-uz" style="margin-top:4px;">${esc(m.uz)}</div>
        </button>
      `).join('');
      monthsEl.onclick = e => { const b = e.target.closest('[data-speak-dm]'); if (b) speak(b.dataset.speakDm, 0.88); };
    }
  }

  /* ========================= QUIZ & SENTENCE BUILDER ========================= */
  let activeQuizMode = 'placement';
  let quizIdx = 0;
  let quizScore = 0;
  let quizAnswered = false;

  let sbIdx = 0;
  let sbSelected = [];
  let sbBank = [];

  function renderQuizModule() {
    $$('[data-quiz-mode]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeQuizMode = btn.dataset.quizMode;
        $$('[data-quiz-mode]').forEach(b => b.classList.toggle('active', b === btn));
        if (activeQuizMode === 'builder') {
          startSentenceBuilder();
        } else {
          quizIdx = 0; quizScore = 0; quizAnswered = false;
          renderQuizQuestion();
        }
      });
    });
    renderQuizQuestion();
  }

  function renderQuizQuestion() {
    const stage = $('#quiz-stage');
    if (!stage) return;
    const questions = window.QUIZ_QUESTIONS[activeQuizMode] || window.QUIZ_QUESTIONS.placement;

    if (quizIdx >= questions.length) {
      const pct = Math.round((quizScore / questions.length) * 100);
      let estLevel = 'A1';
      let advice = 'Alifbo, artikllar va hozirgi zamon (Präsens) darslaridan boshlashingizni tavsiya qilamiz.';
      if (pct >= 85) { estLevel = 'B2'; advice = 'Ajoyib natija! Sizda kuchli baza bor. B2 so‘zlar va Konjunktiv/Passivni mukammallashtiring.'; }
      else if (pct >= 65) { estLevel = 'B1'; advice = 'Yaxshi! Ergash gaplar, sifat turlanishi va B1 dialoglarga urg‘u bering.'; }
      else if (pct >= 40) { estLevel = 'A2'; advice = 'Asoslar shakllangan. Perfekt, predloglar va Dativ kelishigini mustahkamlang.'; }

      if (activeQuizMode === 'placement') {
        state.placementLevel = estLevel;
        saveState();
      }
      if (quizScore > state.bestQuizScore) { state.bestQuizScore = quizScore; saveState(); }
      addXP(quizScore * 10, 'Test yakunlandi!');

      stage.innerHTML = `
        <div class="card quiz-card" style="text-align:center;">
          <span class="badge badge-gold">Natija · ${activeQuizMode === 'placement' ? 'Daraja testi' : 'Grammatika testi'}</span>
          <h3 class="serif" style="font-size:38px;margin:12px 0 6px;">${quizScore} / ${questions.length} (${pct}%)</h3>
          ${activeQuizMode === 'placement' ? `<p style="font-size:18px;font-weight:700;color:var(--primary);margin:6px 0;">Taxminiy darajangiz: ${estLevel}</p>` : ''}
          <p style="color:var(--text-secondary);max-width:480px;margin:0 auto 22px;">${esc(advice)}</p>
          <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">
            <button class="btn btn-primary" type="button" id="quiz-restart">Qayta topshirish</button>
            <button class="btn btn-secondary" type="button" id="quiz-go-grammar">Grammatika darslariga o‘tish</button>
          </div>
        </div>
      `;
      $('#quiz-restart')?.addEventListener('click', () => { quizIdx = 0; quizScore = 0; quizAnswered = false; renderQuizQuestion(); });
      $('#quiz-go-grammar')?.addEventListener('click', () => navigate('grammar'));
      return;
    }

    const q = questions[quizIdx];
    const pctBar = Math.round((quizIdx / questions.length) * 100);
    stage.innerHTML = `
      <div class="card quiz-card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;font-size:13px;color:var(--text-muted);">
          <span class="badge badge-level">${q.lv}</span>
          <span>Savol ${quizIdx + 1} / ${questions.length} · Ball: ${quizScore}</span>
        </div>
        <div class="progress-bar" style="margin-bottom:20px;"><div class="progress-fill" style="width:${pctBar}%"></div></div>
        <h3 class="serif" style="font-size:24px;margin:0 0 6px;line-height:1.3;">${esc(q.q)}</h3>
        <div class="quiz-options">
          ${q.opts.map((opt, idx) => `
            <button class="quiz-opt" type="button" data-qopt="${idx}">
              <span class="opt-key">${['A', 'B', 'C', 'D'][idx]}</span>
              <span>${esc(opt)}</span>
            </button>
          `).join('')}
        </div>
        <div id="quiz-fb"></div>
        <div style="display:flex;justify-content:flex-end;margin-top:14px;">
          <button class="btn btn-primary" type="button" id="quiz-next" style="display:none;">Keyingi savol →</button>
        </div>
      </div>
    `;

    $$('[data-qopt]', stage).forEach(btn => {
      btn.addEventListener('click', () => {
        if (quizAnswered) return;
        quizAnswered = true;
        const pick = Number(btn.dataset.qopt);
        const ok = pick === q.ans;
        $$('[data-qopt]', stage).forEach((b, i) => {
          b.disabled = true;
          if (i === q.ans) b.classList.add('correct');
          else if (i === pick && !ok) b.classList.add('wrong');
        });
        if (ok) quizScore++;
        $('#quiz-fb').innerHTML = `<div class="feedback-banner ${ok ? 'success' : 'error'}"><strong>${ok ? 'To‘g‘ri!' : 'Noto‘g‘ri.'}</strong> ${esc(q.exp)}</div>`;
        $('#quiz-next').style.display = 'inline-flex';
      });
    });

    $('#quiz-next')?.addEventListener('click', () => {
      quizIdx++; quizAnswered = false; renderQuizQuestion();
    });
  }

  function startSentenceBuilder() {
    const task = window.SENTENCE_TASKS[sbIdx % window.SENTENCE_TASKS.length];
    sbSelected = [];
    sbBank = task.words.map((w, i) => ({ id: i, text: w })).sort(() => Math.random() - 0.5);
    renderSentenceBuilder();
  }

  function renderSentenceBuilder() {
    const stage = $('#quiz-stage');
    if (!stage) return;
    const task = window.SENTENCE_TASKS[sbIdx % window.SENTENCE_TASKS.length];
    stage.innerHTML = `
      <div class="card quiz-card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
          <span class="badge badge-level">Gap tuzish · ${task.level}</span>
          <span style="font-size:13px;color:var(--text-muted);">${(sbIdx % window.SENTENCE_TASKS.length) + 1} / ${window.SENTENCE_TASKS.length}</span>
        </div>
        <p style="font-size:13.5px;color:var(--text-muted);margin:0;">O‘zbekcha gapni nemis tilida to‘g‘ri so‘z tartibi bilan yig‘ing:</p>
        <h3 class="serif" style="font-size:24px;margin:8px 0 12px;">“${esc(task.uz)}”</h3>

        <div class="sentence-slot" id="sb-slot">
          ${sbSelected.length ? sbSelected.map((item, i) => `<button class="word-tile" type="button" data-rm="${i}">${esc(item.text)}</button>`).join('') : '<span style="color:var(--text-muted);font-size:13.5px;">So‘zlarni bu yerga joylashtiring...</span>'}
        </div>

        <div class="word-bank" id="sb-bank">
          ${sbBank.map((item, i) => `<button class="word-tile" type="button" data-add="${i}">${esc(item.text)}</button>`).join('')}
        </div>

        <div id="sb-fb"></div>
        <div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;margin-top:16px;">
          <button class="btn btn-secondary" type="button" id="sb-reset">Tozalash</button>
          <div style="display:flex;gap:8px;">
            <button class="btn btn-secondary" type="button" id="sb-check">Tekshirish</button>
            <button class="btn btn-primary" type="button" id="sb-next">Keyingi gap →</button>
          </div>
        </div>
      </div>
    `;

    $('#sb-bank')?.addEventListener('click', e => {
      const b = e.target.closest('[data-add]');
      if (!b) return;
      const idx = Number(b.dataset.add);
      sbSelected.push(sbBank.splice(idx, 1)[0]);
      renderSentenceBuilder();
    });
    $('#sb-slot')?.addEventListener('click', e => {
      const b = e.target.closest('[data-rm]');
      if (!b) return;
      const idx = Number(b.dataset.rm);
      sbBank.push(sbSelected.splice(idx, 1)[0]);
      renderSentenceBuilder();
    });
    $('#sb-reset')?.addEventListener('click', startSentenceBuilder);
    $('#sb-next')?.addEventListener('click', () => { sbIdx++; startSentenceBuilder(); });
    $('#sb-check')?.addEventListener('click', () => {
      const built = sbSelected.map(x => x.text).join(' ');
      const target = task.words.join(' ');
      const fb = $('#sb-fb');
      if (built === target) {
        fb.innerHTML = `<div class="feedback-banner success"><strong>Ajoyib!</strong> ${esc(target)}</div>`;
        addXP(15, 'To‘g‘ri gap tuzildi!');
        speak(target, 0.9);
      } else {
        fb.innerHTML = `<div class="feedback-banner error"><strong>Yana urinib ko‘ring.</strong> Kutilgan tartib: <em>${esc(target)}</em></div>`;
      }
    });
  }

  /* ========================= FAQ ========================= */
  function renderFAQ() {
    const list = $('#faq-list');
    if (!list) return;
    list.innerHTML = window.FAQ_DATA.map((item, i) => `
      <div class="faq-item ${i === 0 ? 'open' : ''}">
        <button class="faq-q" type="button">
          <span>${esc(item.q)}</span>
          <svg class="faq-arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>
        </button>
        <div class="faq-a">${esc(item.a)}</div>
      </div>
    `).join('');
    list.addEventListener('click', e => {
      const q = e.target.closest('.faq-q');
      if (q) q.parentElement.classList.toggle('open');
    });
  }

  /* ========================= GLOBAL SEARCH ========================= */
  function openSearch() {
    const modal = $('#search-modal');
    if (!modal) return;
    modal.classList.add('open');
    const inp = $('#global-search-input');
    inp.value = '';
    renderSearchResults('');
    setTimeout(() => inp.focus(), 40);
  }
  function closeSearch() {
    $('#search-modal')?.classList.remove('open');
  }
  function renderSearchResults(query) {
    const q = query.trim().toLowerCase();
    const box = $('#global-search-results');
    if (!box) return;
    if (!q) {
      box.innerHTML = `<p style="padding:18px;text-align:center;color:var(--text-muted);font-size:14px;">Masalan: <em>Wohnung, Dativ, Kaffee, weil, gehen, salom</em> deb yozing.</p>`;
      return;
    }
    const results = [];
    window.VOCAB_DATA.forEach(w => {
      if (`${w.art} ${w.de} ${w.uz}`.toLowerCase().includes(q)) {
        results.push({ type: 'Lug‘at', label: `${w.art ? w.art + ' ' : ''}${w.de}`, sub: `${w.uz} · ${w.level}`, action: () => { navigate('vocab'); vocabFilters.search = w.de; $('#vocab-search').value = w.de; refreshVocabViews(); } });
      }
    });
    window.GRAMMAR_LESSONS.forEach((g, idx) => {
      if (`${g.title} ${g.summary}`.toLowerCase().includes(q)) {
        results.push({ type: 'Grammatika', label: g.title, sub: g.level, action: () => { navigate('grammar'); currentLessonIdx = idx; renderGrammarModule(); } });
      }
    });
    window.DIALOGUES_DATA.forEach((d, idx) => {
      if (`${d.title} ${d.setting}`.toLowerCase().includes(q)) {
        results.push({ type: 'Dialog', label: d.title, sub: d.level, action: () => { navigate('dialogues'); currentDlgIdx = idx; renderDialoguesModule(); } });
      }
    });
    window.IRREGULAR_VERBS.forEach(v => {
      if (`${v.inf} ${v.praet} ${v.perf} ${v.uz}`.toLowerCase().includes(q)) {
        results.push({ type: 'Noto‘g‘ri fe’l', label: `${v.inf} → ${v.praet} → ${v.perf}`, sub: v.uz, action: () => { navigate('grammar'); currentLessonIdx = window.GRAMMAR_LESSONS.length - 1; renderGrammarModule(); } });
      }
    });

    if (!results.length) {
      box.innerHTML = `<p style="padding:18px;text-align:center;color:var(--text-muted);font-size:14px;">“${esc(query)}” bo‘yicha natija topilmadi.</p>`;
      return;
    }
    box.innerHTML = results.slice(0, 14).map((r, i) => `
      <button class="search-result-row" type="button" data-sr="${i}">
        <div><strong style="display:block;font-size:14.5px;">${esc(r.label)}</strong><span style="font-size:12.5px;color:var(--text-muted);">${esc(r.sub)}</span></div>
        <span class="badge badge-neutral">${r.type}</span>
      </button>
    `).join('');
    box.onclick = e => {
      const btn = e.target.closest('[data-sr]');
      if (!btn) return;
      closeSearch();
      results[Number(btn.dataset.sr)].action();
    };
  }

  /* ========================= INIT ========================= */
  function init() {
    // Navigation buttons
    document.addEventListener('click', e => {
      const navTarget = e.target.closest('[data-view]');
      if (navTarget && navTarget.dataset.view) {
        e.preventDefault();
        navigate(navTarget.dataset.view);
        if (navTarget.dataset.jumpLevel) {
          vocabFilters.level = navTarget.dataset.jumpLevel;
          $$('[data-level-filter]').forEach(b => b.classList.toggle('active', b.dataset.levelFilter === vocabFilters.level));
          refreshVocabViews();
        }
        if (navTarget.dataset.jumpVocabTab) {
          const tBtn = $(`[data-vocab-tab="${navTarget.dataset.jumpVocabTab}"]`);
          tBtn?.click();
        }
      }
    });

    // Mobile menu
    $('#mobile-menu-btn')?.addEventListener('click', () => {
      $('#main-nav')?.classList.toggle('open');
    });

    // Theme toggle
    $('#theme-toggle')?.addEventListener('click', () => {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      if (isDark) {
        document.documentElement.removeAttribute('data-theme');
        state.theme = 'light';
      } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        state.theme = 'dark';
      }
      saveState();
    });

    // Global Search triggers
    $('#search-open-btn')?.addEventListener('click', openSearch);
    $('#global-search-input')?.addEventListener('input', e => renderSearchResults(e.target.value));
    $('#search-close-btn')?.addEventListener('click', closeSearch);
    $('#search-modal')?.addEventListener('click', e => { if (e.target.id === 'search-modal') closeSearch(); });
    document.addEventListener('keydown', e => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openSearch(); }
      else if (e.key === '/' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) { e.preventDefault(); openSearch(); }
      else if (e.key === 'Escape') closeSearch();
    });

    // Render all sections
    updateStatsUI();
    renderWordOfDay();
    renderAlphabet();
    renderVocabModule();
    renderGrammarModule();
    renderDialoguesModule();
    renderToolsModule();
    renderQuizModule();
    renderFAQ();

    // Respect initial URL hash
    const hash = location.hash.replace('#', '');
    if (hash && VIEW_META[hash]) navigate(hash, false);
    else navigate('home', false);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
