(() => {
  const STORAGE_KEY = 'gpq_state_v1';

  const RANKS = [
    { minXp: 0, title: 'Pharm Intern' },
    { minXp: 250, title: 'Junior Resident' },
    { minXp: 650, title: 'Senior Resident' },
    { minXp: 1200, title: 'Chief Resident' },
    { minXp: 2000, title: 'Attending' },
    { minXp: 3200, title: 'Pharm Legend' }
  ];

  const DEFAULT_STATE = {
    xp: 0,
    streak: 0,
    bestStreak: 0,
    answeredTotal: 0,
    sound: true,
    theme: 'dark',
    mastery: {}, // { Q1: 0..100 }
    weakIds: []  // ['Q4', ...]
  };

  let state = loadState();
  let selectedTopic = 'all';
  let activeSession = null;
  let matchTimer = null;

  // DOM helpers
  const $ = (id) => document.getElementById(id);
  const views = {
    dashboard: $('dashboardView'),
    game: $('gameView'),
    summary: $('summaryView'),
    sheet: $('sheetView')
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_STATE);
      return { ...structuredClone(DEFAULT_STATE), ...JSON.parse(raw) };
    } catch {
      return structuredClone(DEFAULT_STATE);
    }
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function shuffle(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  // Web Audio Synth for subtle satisfying feedback
  let audioCtx = null;
  function playTone(type) {
    if (!state.sound) return;
    try {
      if (!audioCtx) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return;
        audioCtx = new Ctx();
      }
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);

      if (type === 'good') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.exponentialRampToValueAtTime(783.99, now + 0.12);
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
        osc.start(now);
        osc.stop(now + 0.23);
      } else if (type === 'bad') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.exponentialRampToValueAtTime(140, now + 0.18);
        gain.gain.setValueAtTime(0.09, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
        osc.start(now);
        osc.stop(now + 0.23);
      } else if (type === 'win') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.setValueAtTime(659.25, now + 0.09);
        osc.frequency.setValueAtTime(783.99, now + 0.18);
        osc.frequency.setValueAtTime(1046.5, now + 0.27);
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
        osc.start(now);
        osc.stop(now + 0.46);
      }
    } catch {
      // Ignore audio failures
    }
  }

  function showToast(msg) {
    const t = $('toast');
    t.textContent = msg;
    t.classList.remove('hidden');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => t.classList.add('hidden'), 2400);
  }

  function getRank(xp) {
    let current = RANKS[0];
    for (const r of RANKS) {
      if (xp >= r.minXp) current = r;
    }
    return current.title;
  }

  function getComboMultiplier(streak) {
    if (streak >= 10) return 3;
    if (streak >= 6) return 2;
    if (streak >= 3) return 1.5;
    return 1;
  }

  function getMastery(id) {
    return state.mastery[id] || 0;
  }

  function getMasteryClass(score) {
    if (score >= 80) return { cls: 'm-mastered', label: `Mastered ${score}%` };
    if (score > 0) return { cls: 'm-learning', label: `Learning ${score}%` };
    return { cls: 'm-new', label: 'New' };
  }

  function recordOutcome(qId, quality, baseXp) {
    // quality: 'good' | 'partial' | 'bad'
    const prev = getMastery(qId);
    let next = prev;
    let earned = 0;

    if (quality === 'good') {
      state.streak += 1;
      if (state.streak > state.bestStreak) state.bestStreak = state.streak;
      const mult = getComboMultiplier(state.streak);
      earned = Math.round(baseXp * mult);
      next = Math.min(100, prev + (prev === 0 ? 50 : 35));
      state.weakIds = state.weakIds.filter((id) => id !== qId);
      playTone('good');
    } else if (quality === 'partial') {
      earned = Math.round(baseXp * 0.5);
      next = Math.min(100, prev + 18);
      playTone('good');
    } else {
      state.streak = 0;
      earned = 5;
      next = Math.max(10, prev - 25);
      if (!state.weakIds.includes(qId)) state.weakIds.push(qId);
      playTone('bad');
    }

    state.mastery[qId] = next;
    state.xp += earned;
    state.answeredTotal += 1;
    saveState();
    updateHud();

    if (activeSession) {
      activeSession.xpEarned += earned;
      if (state.streak > activeSession.bestStreak) activeSession.bestStreak = state.streak;
      if (quality === 'good') activeSession.correct += 1;
      else if (quality === 'bad') {
        activeSession.missedIds.push(qId);
        if (activeSession.hearts > 0) activeSession.hearts -= 1;
        renderHearts();
      }
    }
    return earned;
  }

  function switchView(name) {
    clearInterval(matchTimer);
    Object.values(views).forEach((v) => v.classList.remove('active'));
    views[name].classList.add('active');
    window.scrollTo(0, 0);
    if (name === 'dashboard') {
      renderDashboard();
    }
  }

  function updateHud() {
    $('rankBadge').textContent = getRank(state.xp);
    $('xpDisplay').textContent = `${state.xp} XP`;
    $('streakDisplay').textContent = state.streak;
    $('comboDisplay').textContent = `${getComboMultiplier(state.streak)}x`;

    const masteredCount = QUESTIONS.filter((q) => getMastery(q.id) >= 80).length;
    const avgPct = Math.round(
      QUESTIONS.reduce((acc, q) => acc + getMastery(q.id), 0) / QUESTIONS.length
    );

    $('masteryDisplay').textContent = `${avgPct}%`;
    $('ringPct').textContent = `${avgPct}%`;
    $('masteredCount').textContent = masteredCount;
    $('bestStreakDisplay').textContent = state.bestStreak;
    $('answeredTotalDisplay').textContent = state.answeredTotal;

    const circumference = 2 * Math.PI * 56;
    const offset = circumference - (avgPct / 100) * circumference;
    $('masteryRing').style.strokeDashoffset = offset.toFixed(2);

    const weakBtn = $('weakDrillBtn');
    if (state.weakIds.length > 0) {
      weakBtn.classList.remove('hidden');
      $('weakCount').textContent = state.weakIds.length;
    } else {
      weakBtn.classList.add('hidden');
    }
  }

  function renderDashboard() {
    updateHud();
    const grid = $('topicSelector');
    grid.innerHTML = '';

    for (const t of TOPICS) {
      const qs = t.id === 'all' ? QUESTIONS : QUESTIONS.filter((q) => q.topic === t.id);
      const pct = Math.round(qs.reduce((s, q) => s + getMastery(q.id), 0) / qs.length);
      const btn = document.createElement('button');
      btn.className = `topic-chip ${selectedTopic === t.id ? 'selected' : ''}`;
      btn.innerHTML = `
        <div class="t-title">${t.icon} ${escapeHtml(t.label)}</div>
        <div class="t-meta"><span>${qs.length} Qs</span><span>${pct}%</span></div>
        <div class="t-bar"><div style="width:${pct}%"></div></div>
      `;
      btn.addEventListener('click', () => {
        selectedTopic = t.id;
        renderDashboard();
      });
      grid.appendChild(btn);
    }
  }

  function getPool(topicId, customIds = null) {
    if (customIds && customIds.length) {
      return QUESTIONS.filter((q) => customIds.includes(q.id));
    }
    return topicId === 'all' ? [...QUESTIONS] : QUESTIONS.filter((q) => q.topic === topicId);
  }

  function startSession(mode, customIds = null) {
    if (mode === 'sheet') {
      openCheatSheet();
      return;
    }

    let pool = getPool(selectedTopic, customIds);
    // Prioritize unmastered / weak questions first in smart order, then shuffle inside tiers
    const weakSet = new Set(state.weakIds);
    const prioritized = [
      ...shuffle(pool.filter((q) => weakSet.has(q.id))),
      ...shuffle(pool.filter((q) => !weakSet.has(q.id) && getMastery(q.id) < 80)),
      ...shuffle(pool.filter((q) => !weakSet.has(q.id) && getMastery(q.id) >= 80))
    ];

    const deck = mode === 'smart'
      ? prioritized.slice(0, Math.min(12, prioritized.length))
      : prioritized;

    const topicObj = TOPICS.find((t) => t.id === selectedTopic) || TOPICS[0];
    const modeLabels = {
      mcq: 'Rapid-Fire MCQ',
      cloze: 'Cloze Blanks Drill',
      essay: 'Essay Boss Mode',
      match: 'Match-Up Sprint',
      flashcards: '3D Flashcards',
      smart: 'Smart Exam Mix'
    };

    activeSession = {
      mode,
      deck,
      index: 0,
      correct: 0,
      totalAttempted: 0,
      xpEarned: 0,
      bestStreak: 0,
      hearts: mode === 'flashcards' ? 0 : 5,
      missedIds: [],
      customIds,
      awaitingNext: false
    };

    $('gameModeBadge').textContent = modeLabels[mode] || mode;
    $('gameTopicBadge').textContent = customIds ? 'Weak Rescue' : topicObj.label;
    renderHearts();
    switchView('game');

    if (mode === 'match') {
      startMatchSprint();
    } else {
      renderCurrentCard();
    }
  }

  function renderHearts() {
    const wrap = $('heartsWrap');
    if (!activeSession || activeSession.mode === 'flashcards' || activeSession.mode === 'match') {
      wrap.textContent = '';
      return;
    }
    const maxH = 5;
    wrap.textContent = '❤️'.repeat(activeSession.hearts) + '🖤'.repeat(maxH - activeSession.hearts);
  }

  function updateProgressHeader() {
    const total = activeSession.deck.length;
    const cur = Math.min(activeSession.index + 1, total);
    $('qCounter').textContent = `${cur} / ${total}`;
    $('sessionBarFill').style.width = `${(activeSession.index / total) * 100}%`;
  }

  function nextQuestion() {
    if (!activeSession) return;
    activeSession.index += 1;
    activeSession.awaitingNext = false;
    if (activeSession.index >= activeSession.deck.length || (activeSession.mode !== 'flashcards' && activeSession.mode !== 'match' && activeSession.hearts === 0)) {
      finishSession();
    } else {
      renderCurrentCard();
    }
  }

  function renderCurrentCard() {
    updateProgressHeader();
    const q = activeSession.deck[activeSession.index];
    let stepMode = activeSession.mode;
    if (stepMode === 'smart') {
      const cycle = ['mcq', 'cloze', 'essay'];
      stepMode = cycle[activeSession.index % cycle.length];
    }

    if (stepMode === 'mcq') renderMcq(q);
    else if (stepMode === 'cloze') renderCloze(q);
    else if (stepMode === 'essay') renderEssay(q);
    else if (stepMode === 'flashcards') renderFlashcard(q);
  }

  function buildBulletsHtml(q) {
    return `
      <ul class="sheet-bullets">
        ${q.answers.map((a) => `<li>${escapeHtml(a)}</li>`).join('')}
      </ul>
      <div class="exam-tip">💡 <strong>Exam Hook:</strong> ${escapeHtml(q.examTip)}</div>
    `;
  }

  function cardHeaderHtml(q) {
    const m = getMasteryClass(getMastery(q.id));
    return `
      <div class="q-header">
        <span class="q-id">${q.id}</span>
        <span class="mastery-chip ${m.cls}">${m.label}</span>
      </div>
    `;
  }

  // 1. RAPID-FIRE MCQ
  function renderMcq(q) {
    const stage = $('stageArea');
    const indexedOpts = q.mcq.options.map((text, idx) => ({
      text,
      isCorrect: idx === q.mcq.correctIndex
    }));
    const shuffledOpts = shuffle(indexedOpts);
    const letters = ['A', 'B', 'C', 'D'];

    stage.innerHTML = `
      <div class="stage-card">
        ${cardHeaderHtml(q)}
        <div class="q-title">${escapeHtml(q.mcq.prompt)}</div>
        <div class="muted" style="margin-bottom:0.9rem;font-size:0.82rem;">Sheet Question: ${escapeHtml(q.question)}</div>
        <div class="options-list">
          ${shuffledOpts.map((opt, i) => `
            <button class="opt-btn" data-idx="${i}">
              <span class="opt-key">${letters[i]}</span>
              <span>${escapeHtml(opt.text)}</span>
            </button>
          `).join('')}
        </div>
        <div id="feedbackSlot"></div>
      </div>
    `;

    const buttons = [...stage.querySelectorAll('.opt-btn')];
    buttons.forEach((btn, i) => {
      btn.addEventListener('click', () => {
        if (activeSession.awaitingNext) return;
        activeSession.awaitingNext = true;
        activeSession.totalAttempted += 1;

        buttons.forEach((b, j) => {
          b.disabled = true;
          if (shuffledOpts[j].isCorrect) b.classList.add('correct');
        });

        const chosenCorrect = shuffledOpts[i].isCorrect;
        if (!chosenCorrect) btn.classList.add('wrong');
        const xp = recordOutcome(q.id, chosenCorrect ? 'good' : 'bad', 20);

        $('feedbackSlot').innerHTML = `
          <div class="feedback-box ${chosenCorrect ? 'good' : 'bad'}">
            <strong>${chosenCorrect ? `✅ Spot on! +${xp} XP` : '❌ Check the exact sheet answer:'}</strong>
            ${buildBulletsHtml(q)}
          </div>
          <div class="stage-actions">
            <button class="btn btn-primary" id="nextBtn">Next Question →</button>
          </div>
        `;
        $('nextBtn').addEventListener('click', nextQuestion);
      });
    });
  }

  // 2. CLOZE BLANKS DRILL
  function renderCloze(q) {
    const stage = $('stageArea');
    const blanks = q.cloze.blanks;
    const bankWords = shuffle([...blanks, ...q.cloze.distractors]);
    const filled = new Array(blanks.length).fill(null);

    function renderSlots() {
      let html = escapeHtml(q.cloze.template);
      blanks.forEach((_, idx) => {
        const val = filled[idx];
        html = html.replace(
          `___${idx}___`,
          `<button type="button" class="cloze-slot ${val ? 'filled' : ''}" data-slot="${idx}">${val ? escapeHtml(val) : `Blank ${idx + 1}`}</button>`
        );
      });
      return html;
    }

    stage.innerHTML = `
      <div class="stage-card">
        ${cardHeaderHtml(q)}
        <div class="q-title">${escapeHtml(q.question)}</div>
        <div class="cloze-box" id="clozeBox">${renderSlots()}</div>
        <div class="muted" style="margin-bottom:0.55rem;font-size:0.82rem;">Tap words below to fill blanks in order (tap a filled blank to clear it):</div>
        <div class="word-bank" id="wordBank">
          ${bankWords.map((w, idx) => `<button type="button" class="bank-chip" data-word-idx="${idx}">${escapeHtml(w)}</button>`).join('')}
        </div>
        <div class="stage-actions" id="clozeActions">
          <button class="btn btn-ghost" id="clearClozeBtn">Clear</button>
          <button class="btn btn-primary" id="checkClozeBtn">Check Blanks</button>
        </div>
        <div id="feedbackSlot"></div>
      </div>
    `;

    const bankBtns = [...stage.querySelectorAll('.bank-chip')];

    function refreshCloze() {
      $('clozeBox').innerHTML = renderSlots();
      bankBtns.forEach((btn) => {
        btn.disabled = btn.dataset.picked === '1';
      });

      stage.querySelectorAll('.cloze-slot').forEach((slotEl) => {
        slotEl.addEventListener('click', () => {
          if (activeSession.awaitingNext) return;
          const idx = Number(slotEl.dataset.slot);
          const prevWord = filled[idx];
          if (prevWord !== null) {
            const matchChip = bankBtns.find((b) => b.dataset.picked === '1' && bankWords[Number(b.dataset.wordIdx)] === prevWord);
            if (matchChip) matchChip.dataset.picked = '0';
            filled[idx] = null;
            refreshCloze();
          }
        });
      });
    }

    bankBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        if (activeSession.awaitingNext) return;
        const nextEmpty = filled.findIndex((x) => x === null);
        if (nextEmpty === -1) return;
        filled[nextEmpty] = bankWords[Number(btn.dataset.wordIdx)];
        btn.dataset.picked = '1';
        refreshCloze();
      });
    });

    refreshCloze();

    $('clearClozeBtn').addEventListener('click', () => {
      if (activeSession.awaitingNext) return;
      filled.fill(null);
      bankBtns.forEach((b) => (b.dataset.picked = '0'));
      refreshCloze();
    });

    $('checkClozeBtn').addEventListener('click', () => {
      if (activeSession.awaitingNext) return;
      if (filled.some((x) => x === null)) {
        showToast('Fill all blanks first!');
        return;
      }
      activeSession.awaitingNext = true;
      activeSession.totalAttempted += 1;

      let allRight = true;
      stage.querySelectorAll('.cloze-slot').forEach((slotEl) => {
        const idx = Number(slotEl.dataset.slot);
        const ok = filled[idx].toLowerCase() === blanks[idx].toLowerCase();
        if (!ok) allRight = false;
        slotEl.classList.add(ok ? 'correct' : 'wrong');
        if (!ok) slotEl.textContent = `${filled[idx]} → ${blanks[idx]}`;
      });

      $('clozeActions').classList.add('hidden');
      bankBtns.forEach((b) => (b.disabled = true));
      const xp = recordOutcome(q.id, allRight ? 'good' : 'bad', 30);

      $('feedbackSlot').innerHTML = `
        <div class="feedback-box ${allRight ? 'good' : 'bad'}">
          <strong>${allRight ? `✅ Exact recall! +${xp} XP` : '❌ Review the exact sheet points:'}</strong>
          ${buildBulletsHtml(q)}
        </div>
        <div class="stage-actions">
          <button class="btn btn-primary" id="nextBtn">Next Question →</button>
        </div>
      `;
      $('nextBtn').addEventListener('click', nextQuestion);
    });
  }

  // 3. ESSAY BOSS MODE
  function renderEssay(q) {
    const stage = $('stageArea');
    stage.innerHTML = `
      <div class="stage-card">
        ${cardHeaderHtml(q)}
        <div class="q-title">${escapeHtml(q.question)}</div>
        <textarea id="essayInput" class="essay-input" placeholder="Type all bullet points from memory (or leave blank & click Reveal to test yourself verbally)..."></textarea>
        <div class="stage-actions" id="essayPreActions">
          <button class="btn btn-primary" id="revealEssayBtn">Check &amp; Reveal Sheet Answer</button>
        </div>
        <div id="feedbackSlot"></div>
      </div>
    `;

    $('revealEssayBtn').addEventListener('click', () => {
      if (activeSession.awaitingNext) return;
      const text = $('essayInput').value.trim().toLowerCase();
      $('essayInput').disabled = true;
      $('essayPreActions').classList.add('hidden');

      let hits = 0;
      const pillsHtml = q.keywords.map((kw) => {
        const matched = text.length > 0 && kw.patterns.some((p) => text.includes(p.toLowerCase()));
        if (matched) hits += 1;
        return `<span class="kw-pill ${matched ? 'kw-hit' : 'kw-miss'}">${matched ? '✓' : '•'} ${escapeHtml(kw.label)}</span>`;
      }).join('');

      const autoNote = text.length > 0
        ? `Auto-match detected <strong>${hits} / ${q.keywords.length}</strong> key points.`
        : 'Compare your verbal/mental recall with the official sheet bullets:';

      $('feedbackSlot').innerHTML = `
        <div class="feedback-box">
          <div>${autoNote}</div>
          <div class="keyword-pills">${pillsHtml}</div>
          ${buildBulletsHtml(q)}
          <div class="self-grade-row">
            <button class="btn btn-bad" data-grade="bad">Forgot (Rescue later)</button>
            <button class="btn btn-warn" data-grade="partial">Partial (+15–20 XP)</button>
            <button class="btn btn-good" data-grade="good">Nailed All Points! (+40 XP)</button>
          </div>
        </div>
      `;

      stage.querySelectorAll('[data-grade]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (activeSession.awaitingNext) return;
          activeSession.awaitingNext = true;
          activeSession.totalAttempted += 1;
          const grade = btn.dataset.grade;
          const xp = recordOutcome(q.id, grade, 40);
          showToast(`+${xp} XP!`);
          nextQuestion();
        });
      });
    });
  }

  // 4. MATCH-UP SPRINT
  function startMatchSprint() {
    const allDeck = activeSession.deck;
    let waveOffset = 0;
    let timeLeft = 60;
    let selectedLeft = null;
    let selectedRight = null;
    let matchedCount = 0;

    function renderWave() {
      const slice = allDeck.slice(waveOffset, waveOffset + 5);
      if (slice.length === 0) {
        finishSession();
        return;
      }

      $('qCounter').textContent = `Pairs ${waveOffset + 1}–${waveOffset + slice.length} / ${allDeck.length}`;
      $('sessionBarFill').style.width = `${(waveOffset / allDeck.length) * 100}%`;

      const leftItems = shuffle(slice.map((q) => ({ id: q.id, text: q.matchPair.left })));
      const rightItems = shuffle(slice.map((q) => ({ id: q.id, text: q.matchPair.right })));
      matchedCount = 0;
      selectedLeft = null;
      selectedRight = null;

      $('stageArea').innerHTML = `
        <div class="stage-card">
          <div class="match-header">
            <div>
              <strong>Match each drug/condition to its exact exam fact</strong>
              <div class="muted" style="font-size:0.82rem;">Clear waves before the 60s clock hits zero!</div>
            </div>
            <div class="timer-pill" id="matchClock">⏱ ${timeLeft}s</div>
          </div>
          <div class="match-columns">
            <div class="match-col" id="leftCol">
              ${leftItems.map((item) => `<button class="match-tile" data-side="left" data-id="${item.id}">${escapeHtml(item.text)}</button>`).join('')}
            </div>
            <div class="match-col" id="rightCol">
              ${rightItems.map((item) => `<button class="match-tile" data-side="right" data-id="${item.id}">${escapeHtml(item.text)}</button>`).join('')}
            </div>
          </div>
        </div>
      `;

      $('stageArea').querySelectorAll('.match-tile').forEach((tile) => {
        tile.addEventListener('click', () => {
          if (tile.classList.contains('matched')) return;
          const side = tile.dataset.side;
          if (side === 'left') {
            $('leftCol').querySelectorAll('.match-tile').forEach((t) => t.classList.remove('selected'));
            tile.classList.add('selected');
            selectedLeft = tile;
          } else {
            $('rightCol').querySelectorAll('.match-tile').forEach((t) => t.classList.remove('selected'));
            tile.classList.add('selected');
            selectedRight = tile;
          }

          if (selectedLeft && selectedRight) {
            const isMatch = selectedLeft.dataset.id === selectedRight.dataset.id;
            activeSession.totalAttempted += 1;
            const qId = selectedLeft.dataset.id;
            if (isMatch) {
              selectedLeft.classList.remove('selected');
              selectedRight.classList.remove('selected');
              selectedLeft.classList.add('matched');
              selectedRight.classList.add('matched');
              recordOutcome(qId, 'good', 18);
              matchedCount += 1;
              selectedLeft = null;
              selectedRight = null;
              if (matchedCount === slice.length) {
                waveOffset += slice.length;
                setTimeout(renderWave, 320);
              }
            } else {
              const l = selectedLeft;
              const r = selectedRight;
              l.classList.add('wrong');
              r.classList.add('wrong');
              recordOutcome(qId, 'bad', 18);
              selectedLeft = null;
              selectedRight = null;
              setTimeout(() => {
                l.classList.remove('wrong', 'selected');
                r.classList.remove('wrong', 'selected');
              }, 350);
            }
          }
        });
      });
    }

    renderWave();
    clearInterval(matchTimer);
    matchTimer = setInterval(() => {
      timeLeft -= 1;
      const el = $('matchClock');
      if (el) el.textContent = `⏱ ${timeLeft}s`;
      if (timeLeft <= 0) {
        clearInterval(matchTimer);
        showToast('⏱ Time up!');
        finishSession();
      }
    }, 1000);
  }

  // 5. FLASHCARDS
  function renderFlashcard(q) {
    const stage = $('stageArea');
    let flipped = false;

    function draw() {
      stage.innerHTML = `
        <div class="stage-card">
          ${cardHeaderHtml(q)}
          <div class="flashcard" id="fcCard">
            <div class="flashcard-inner">
              ${!flipped
                ? `<div class="q-title" style="margin-bottom:0">${escapeHtml(q.question)}</div>
                   <div class="flip-hint">👆 Click card (or press Space) to flip &amp; see exact sheet answer</div>`
                : `<div>
                     <div class="muted" style="font-size:0.8rem;margin-bottom:0.4rem">${escapeHtml(q.question)}</div>
                     ${buildBulletsHtml(q)}
                   </div>`
              }
            </div>
          </div>
          <div class="stage-actions">
            <button class="btn btn-bad" id="fcAgainBtn">Need Review</button>
            <button class="btn btn-good" id="fcGotBtn">Memorized ✓</button>
          </div>
        </div>
      `;

      $('fcCard').addEventListener('click', () => {
        flipped = !flipped;
        draw();
      });

      $('fcAgainBtn').addEventListener('click', () => {
        activeSession.totalAttempted += 1;
        recordOutcome(q.id, 'bad', 10);
        nextQuestion();
      });

      $('fcGotBtn').addEventListener('click', () => {
        activeSession.totalAttempted += 1;
        recordOutcome(q.id, 'good', 15);
        nextQuestion();
      });
    }

    draw();
  }

  // SUMMARY
  function finishSession() {
    clearInterval(matchTimer);
    playTone('win');

    const total = Math.max(1, activeSession.totalAttempted);
    const acc = Math.round((activeSession.correct / total) * 100);
    const outOfHearts = activeSession.hearts === 0 && activeSession.mode !== 'flashcards' && activeSession.mode !== 'match';

    $('summaryEmoji').textContent = outOfHearts ? '🩺' : acc >= 85 ? '🏆' : '🔥';
    $('summaryTitle').textContent = outOfHearts ? 'Out of Hearts — Keep Drilling!' : 'Session Complete!';
    $('summarySubtitle').textContent = `You completed ${activeSession.totalAttempted} question checks.`;
    $('sumScore').textContent = `${acc}%`;
    $('sumXp').textContent = `+${activeSession.xpEarned}`;
    $('sumStreak').textContent = activeSession.bestStreak;

    const uniqueMissed = [...new Set(activeSession.missedIds)];
    const missedWrap = $('missedReviewWrap');
    const retryBtn = $('retryMissedBtn');

    if (uniqueMissed.length > 0) {
      missedWrap.classList.remove('hidden');
      retryBtn.classList.remove('hidden');
      $('missedReviewList').innerHTML = uniqueMissed.map((id) => {
        const q = QUESTIONS.find((item) => item.id === id);
        return `
          <div class="missed-item">
            <strong>${q.id}. ${escapeHtml(q.question)}</strong>
            ${buildBulletsHtml(q)}
          </div>
        `;
      }).join('');
    } else {
      missedWrap.classList.add('hidden');
      retryBtn.classList.add('hidden');
    }

    switchView('summary');
  }

  // 6. MASTER CHEAT SHEET
  function openCheatSheet() {
    const select = $('sheetTopicFilter');
    select.innerHTML = TOPICS.map((t) => `<option value="${t.id}">${escapeHtml(t.label)}</option>`).join('');
    select.value = selectedTopic;
    $('sheetSearchInput').value = '';
    renderCheatSheet();
    switchView('sheet');
  }

  function renderCheatSheet() {
    const query = $('sheetSearchInput').value.trim().toLowerCase();
    const topic = $('sheetTopicFilter').value;

    const filtered = QUESTIONS.filter((q) => {
      if (topic !== 'all' && q.topic !== topic) return false;
      if (!query) return true;
      return (
        q.id.toLowerCase().includes(query) ||
        q.question.toLowerCase().includes(query) ||
        q.answers.some((a) => a.toLowerCase().includes(query))
      );
    });

    $('sheetList').innerHTML = filtered.length
      ? filtered.map((q) => {
          const m = getMasteryClass(getMastery(q.id));
          return `
            <article class="sheet-item">
              <div class="q-header">
                <span class="q-id">${q.id}</span>
                <span class="mastery-chip ${m.cls}">${m.label}</span>
              </div>
              <h4>${escapeHtml(q.question)}</h4>
              ${buildBulletsHtml(q)}
            </article>
          `;
        }).join('')
      : `<div class="stage-card muted">No matching questions found.</div>`;
  }

  // EVENT WIRING
  function initTheme() {
    if (state.theme === 'light') {
      document.body.classList.add('light');
      $('themeToggleBtn').textContent = '🌙';
    } else {
      $('themeToggleBtn').textContent = '☀️';
    }
    $('soundToggleBtn').textContent = state.sound ? '🔊' : '🔇';
  }

  $('themeToggleBtn').addEventListener('click', () => {
    state.theme = state.theme === 'light' ? 'dark' : 'light';
    document.body.classList.toggle('light', state.theme === 'light');
    $('themeToggleBtn').textContent = state.theme === 'light' ? '🌙' : '☀️';
    saveState();
  });

  $('soundToggleBtn').addEventListener('click', () => {
    state.sound = !state.sound;
    $('soundToggleBtn').textContent = state.sound ? '🔊' : '🔇';
    saveState();
    if (state.sound) playTone('good');
  });

  $('goHomeBtn').addEventListener('click', () => switchView('dashboard'));
  $('backToDashBtn').addEventListener('click', () => switchView('dashboard'));
  $('summaryDashBtn').addEventListener('click', () => switchView('dashboard'));
  $('sheetBackBtn').addEventListener('click', () => switchView('dashboard'));

  $('quickStartBtn').addEventListener('click', () => startSession('smart'));
  $('weakDrillBtn').addEventListener('click', () => startSession('smart', [...state.weakIds]));

  document.querySelectorAll('.mode-card').forEach((card) => {
    card.addEventListener('click', () => startSession(card.dataset.mode));
  });

  $('playAgainBtn').addEventListener('click', () => {
    if (activeSession) startSession(activeSession.mode, activeSession.customIds);
  });

  $('retryMissedBtn').addEventListener('click', () => {
    if (activeSession && activeSession.missedIds.length) {
      startSession('smart', [...new Set(activeSession.missedIds)]);
    }
  });

  $('resetProgressBtn').addEventListener('click', () => {
    if (confirm('Reset all XP, streaks, and question mastery?')) {
      const keepTheme = state.theme;
      const keepSound = state.sound;
      state = structuredClone(DEFAULT_STATE);
      state.theme = keepTheme;
      state.sound = keepSound;
      saveState();
      renderDashboard();
      showToast('Progress reset!');
    }
  });

  $('sheetSearchInput').addEventListener('input', renderCheatSheet);
  $('sheetTopicFilter').addEventListener('change', renderCheatSheet);

  // Keyboard shortcuts during quiz
  document.addEventListener('keydown', (e) => {
    if (!views.game.classList.contains('active')) return;
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;

    if (['1', '2', '3', '4'].includes(e.key)) {
      const idx = Number(e.key) - 1;
      const opt = document.querySelectorAll('.opt-btn')[idx];
      if (opt && !opt.disabled) opt.click();
    } else if (e.key === 'Enter') {
      const nextBtn = $('nextBtn');
      if (nextBtn) nextBtn.click();
    } else if (e.key === ' ') {
      const fc = $('fcCard');
      if (fc) {
        e.preventDefault();
        fc.click();
      }
    }
  });

  initTheme();
  renderDashboard();
})();
