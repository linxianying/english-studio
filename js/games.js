/* English Studio — Bedtime Mini-Games Module (Quiz, Match, Scramble, Couple PK) */
window.ENGLISH_STUDIO_GAMES = (() => {
  const DATA = window.ENGLISH_STUDIO_DATA;
  const STORE = window.ENGLISH_STUDIO_STORE;

  const COUPLE_MISSIONS = [
    '🗣️ 用这个表达造一个和「今天发生的事」有关的英文短句！',
    '🎭 不直接说中文意思，用生活情境或肢体描述让对方猜！',
    '💬 用这个表达夸夸对方，或者分享一个睡前小念头！',
    '🎧 先别看中文！听一遍发音，说出意思并随便造半句话～',
    '🎬 假装在美剧里对话，用这个词即兴演一句台词！'
  ];

  let wordSource = 'easy'; // 'easy' | 'mix' | 'phrasebook'
  let activeMode = 'quiz'; // 'quiz' | 'match' | 'scramble' | 'couple'
  let pack = []; // [{ word, zh }]
  let packHidden = true;

  // Per-mode runtime state
  let quizState = null;
  let matchState = null;
  let scrambleState = null;
  let coupleState = null;

  function escapeHtml(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.add('hidden'), 2400);
  }

  // Deterministic PRNG seeded by today's date for daily default pack
  function mulberry32(seed) {
    let a = seed >>> 0;
    return () => {
      a |= 0;
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function dateSeed() {
    const s = STORE.todayStr().replace(/-/g, '');
    return Number(s) || 20260101;
  }

  function shuffle(arr, rng = Math.random) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function shortZh(zh) {
    if (!zh) return '';
    return zh.replace(/^[a-z./]+\s+/i, '').split(/[；;|]/)[0].trim();
  }

  function getAllEasyItems() {
    return (DATA.SPOKEN_EASY_POOL || []).map(x => ({ word: x.word, zh: x.zh }));
  }

  function getPhrasebookItems() {
    const out = [];
    for (const p of STORE.state.phrasebook) {
      const zh = p.zh || STORE.getZhInfo(p.word)?.zh || '';
      if (zh) out.push({ word: p.word, zh });
    }
    return out;
  }

  function getDistractorPool() {
    const map = new Map();
    for (const item of getAllEasyItems()) map.set(item.word.toLowerCase(), item);
    for (const item of getPhrasebookItems()) map.set(item.word.toLowerCase(), item);
    return Array.from(map.values());
  }

  function drawPack(useDailySeed = false) {
    const rng = useDailySeed ? mulberry32(dateSeed()) : Math.random;
    const prevWords = new Set(useDailySeed ? [] : pack.map(x => x.word.toLowerCase()));
    const easy = getAllEasyItems();
    const pb = getPhrasebookItems();
    const targetCount = 8;

    function pickFrom(list, count, exclude) {
      const fresh = shuffle(list.filter(x => !exclude.has(x.word.toLowerCase())), rng);
      const fallback = shuffle(list.filter(x => exclude.has(x.word.toLowerCase())), rng);
      const res = [];
      for (const item of [...fresh, ...fallback]) {
        if (res.length >= count) break;
        const low = item.word.toLowerCase();
        if (!res.some(r => r.word.toLowerCase() === low)) {
          res.push(item);
        }
      }
      return res;
    }

    let chosen = [];
    if (wordSource === 'easy') {
      chosen = pickFrom(easy, targetCount, prevWords);
    } else if (wordSource === 'phrasebook') {
      chosen = pickFrom(pb, targetCount, prevWords);
      if (chosen.length < targetCount) {
        const used = new Set([...prevWords, ...chosen.map(x => x.word.toLowerCase())]);
        const extra = pickFrom(easy, targetCount - chosen.length, used);
        chosen = [...chosen, ...extra];
      }
    } else {
      const pbCount = Math.min(4, pb.length);
      const pbPicked = pickFrom(pb, pbCount, prevWords);
      const used = new Set([...prevWords, ...pbPicked.map(x => x.word.toLowerCase())]);
      const easyPicked = pickFrom(easy, targetCount - pbPicked.length, used);
      chosen = shuffle([...pbPicked, ...easyPicked], rng);
    }

    pack = chosen;
    renderHeaderAndPack();
    startActiveMode();
  }

  function renderHeaderAndPack() {
    const bg = STORE.state.bedtimeGames || { totalRounds: 0, totalStars: 0, nightStreak: 0, lastNight: '', todayRounds: 0 };
    const today = STORE.todayStr();
    const todayRounds = bg.lastNight === today ? (bg.todayRounds || 0) : 0;

    const streakEl = document.getElementById('games-stat-streak');
    const todayEl = document.getElementById('games-stat-today');
    const starsEl = document.getElementById('games-stat-stars');
    const dateSubEl = document.getElementById('games-date-sub');
    if (streakEl) streakEl.textContent = `🔥 连续 ${bg.nightStreak || 0} 晚`;
    if (todayEl) todayEl.textContent = `🎮 今晚 ${todayRounds} 局`;
    if (starsEl) starsEl.textContent = `⭐ ${bg.totalStars || 0} 颗星`;
    if (dateSubEl) dateSubEl.textContent = `${today} 睡前词包已就绪 · 躺着点点屏幕就能玩，一起放松背单词～`;

    const dashSub = document.getElementById('dash-bedtime-sub');
    if (dashSub) {
      dashSub.textContent = todayRounds > 0
        ? `今晚已玩 ${todayRounds} 局 · 累计 ⭐ ${bg.totalStars || 0} 颗星（连续 ${bg.nightStreak || 0} 晚），再玩一局更香甜～`
        : `每日自动抽 8 个实用词 · 快答 / 消消乐 / 拼词泡泡 / 双人默契 PK，躺着就能玩两局～`;
    }

    const preview = document.getElementById('games-pack-preview');
    if (!preview) return;
    if (packHidden) {
      preview.innerHTML = pack.map(x =>
        `<button type="button" class="pill pill-primary" data-gspeak="${escapeHtml(x.word)}" title="点击听发音" style="cursor:pointer;">🔊 ${escapeHtml(x.word)}</button>`
      ).join('') + `<button type="button" class="pill" id="games-toggle-peek" style="cursor:pointer;background:var(--surface);color:var(--muted);">👀 偷看中文</button>`;
    } else {
      preview.innerHTML = pack.map(x =>
        `<button type="button" class="pill pill-primary" data-gspeak="${escapeHtml(x.word)}" title="${escapeHtml(x.zh)}" style="cursor:pointer;">${escapeHtml(x.word)} <span style="font-weight:400;opacity:0.8;">(${escapeHtml(shortZh(x.zh).slice(0, 10))})</span></button>`
      ).join('') + `<button type="button" class="pill" id="games-toggle-peek" style="cursor:pointer;background:var(--surface);color:var(--muted);">🙈 隐藏中文</button>`;
    }
  }

  function startActiveMode() {
    if (!pack.length) drawPack(true);
    if (activeMode === 'quiz') initQuiz();
    else if (activeMode === 'match') initMatch();
    else if (activeMode === 'scramble') initScramble();
    else if (activeMode === 'couple') initCouple();
  }

  function saveWordToPhrasebook(word, zh) {
    const added = STORE.addPhrase({ word, zh, source: 'manual', context: '来自睡前小游戏收藏' });
    showToast(added ? `已收藏到活词库：${word}` : `${word} 已在活词库中`);
  }

  /* ==================== GAME 1: 闪电 4 选 1 ==================== */
  function initQuiz() {
    const allPool = getDistractorPool();
    const types = ['en2zh', 'zh2en', 'audio2zh'];
    const questions = shuffle(pack).map((item, idx) => {
      const qType = types[idx % types.length];
      const distractors = shuffle(
        allPool.filter(d => d.word.toLowerCase() !== item.word.toLowerCase() && shortZh(d.zh) !== shortZh(item.zh))
      ).slice(0, 3);
      const options = shuffle([item, ...distractors]).map(opt => ({
        word: opt.word,
        zh: opt.zh,
        label: qType === 'zh2en' ? opt.word : shortZh(opt.zh),
        isCorrect: opt.word.toLowerCase() === item.word.toLowerCase()
      }));
      return { item, qType, options };
    });

    quizState = {
      questions,
      idx: 0,
      score: 0,
      combo: 0,
      maxCombo: 0,
      answered: false,
      selectedIdx: -1,
      missed: []
    };
    renderQuiz();
  }

  function renderQuiz() {
    const stage = document.getElementById('games-stage');
    if (!stage || !quizState) return;
    const { questions, idx, score, combo, maxCombo, answered, selectedIdx, missed } = quizState;

    if (idx >= questions.length) {
      const acc = Math.round((score / questions.length) * 100);
      const stars = acc >= 88 ? 3 : acc >= 60 ? 2 : 1;
      if (!quizState.recorded) {
        quizState.recorded = true;
        STORE.recordBedtimeRound(stars);
        renderHeaderAndPack();
      }
      const badge = acc >= 88 ? '🌟 睡前词汇大师' : acc >= 60 ? '✨ 默契在线，稳步进步' : '🛏️ 轻松热身，晚安好梦';
      stage.innerHTML = `
        <div class="game-result-box">
          <div style="font-size:38px;margin-bottom:6px;">${'⭐'.repeat(stars)}</div>
          <div style="font-size:20px;font-weight:800;">${badge}</div>
          <p class="card-sub" style="margin:8px 0 14px;">本轮答对 <strong>${score} / ${questions.length}</strong> 题（正确率 ${acc}% · 最高连击 ${maxCombo}）</p>
          ${missed.length ? `
            <div style="margin:12px auto 16px;max-width:460px;text-align:left;background:var(--card);border:1px solid var(--border);border-radius:12px;padding:12px 14px;">
              <div style="font-size:12px;font-weight:700;color:var(--muted);margin-bottom:8px;">📌 刚才犹豫的词（点一下可存进活词库）：</div>
              <div style="display:flex;flex-wrap:wrap;gap:6px;">
                ${missed.map(m => `<button type="button" class="pill pill-primary" data-gsave-word="${escapeHtml(m.word)}" data-gsave-zh="${escapeHtml(m.zh)}" style="cursor:pointer;">+ ${escapeHtml(m.word)} (${escapeHtml(shortZh(m.zh))})</button>`).join('')}
              </div>
            </div>
          ` : ''}
          <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:8px;">
            <button type="button" class="btn btn-primary" data-gaction="redraw">🎲 换新词再来一局</button>
            <button type="button" class="btn btn-surface" data-gaction="replay">🔁 用这批词重玩</button>
            <button type="button" class="btn btn-surface" data-gswitch="match">🧩 去玩消消乐</button>
            <button type="button" class="btn btn-surface" data-gswitch="couple">💑 去玩双人 PK</button>
          </div>
        </div>
      `;
      return;
    }

    const q = questions[idx];
    const typeMeta = q.qType === 'en2zh'
      ? { tag: '英 → 中 · 选出正确中文意思', main: escapeHtml(q.item.word), speakBtn: true }
      : q.qType === 'zh2en'
        ? { tag: '中 → 英 · 选出地道英文表达', main: escapeHtml(q.item.zh), speakBtn: false }
        : { tag: '🎧 听音辨词 · 听发音选中文', main: '🔊 点击下方按钮听发音', speakBtn: true, isAudio: true };

    const keys = ['A', 'B', 'C', 'D'];
    stage.innerHTML = `
      <div class="game-topbar">
        <span class="pill pill-primary">⚡ 第 ${idx + 1} / ${questions.length} 题</span>
        <div style="display:flex;gap:8px;align-items:center;">
          ${combo >= 2 ? `<span class="pill pill-success">🔥 ${combo} 连击</span>` : ''}
          <span class="card-sub">当前得分：<strong>${score}</strong></span>
        </div>
      </div>

      <div class="quiz-prompt-box">
        <div class="quiz-badge">${typeMeta.tag}</div>
        <div class="quiz-question">${typeMeta.main}</div>
        ${typeMeta.speakBtn ? `
          <div style="margin-top:12px;">
            <button type="button" class="btn btn-sm ${typeMeta.isAudio ? 'btn-primary' : 'btn-surface'}" data-gspeak="${escapeHtml(q.item.word)}">🔊 ${typeMeta.isAudio ? '播放发音（再听一遍）' : '听发音'}</button>
          </div>
        ` : ''}
      </div>

      <div class="quiz-options">
        ${q.options.map((opt, i) => {
          let cls = 'quiz-opt';
          if (answered) {
            if (opt.isCorrect) cls += ' correct';
            else if (i === selectedIdx) cls += ' wrong';
          }
          return `<button type="button" class="${cls}" data-qopt="${i}" ${answered ? 'disabled' : ''}>
            <span class="quiz-opt-key">${keys[i]}</span>
            <span>${escapeHtml(opt.label)}</span>
          </button>`;
        }).join('')}
      </div>

      ${answered ? `
        <div class="quiz-feedback">
          <div>
            <strong>${q.options[selectedIdx]?.isCorrect ? '✅ 答对啦！' : '💡 正确答案：'}</strong>
            <span style="margin-left:6px;"><strong>${escapeHtml(q.item.word)}</strong> — ${escapeHtml(q.item.zh)}</span>
          </div>
          <div style="display:flex;gap:6px;">
            <button type="button" class="btn btn-sm btn-surface" data-gspeak="${escapeHtml(q.item.word)}">🔊</button>
            <button type="button" class="btn btn-sm btn-surface" data-gsave-word="${escapeHtml(q.item.word)}" data-gsave-zh="${escapeHtml(q.item.zh)}">+ 活词库</button>
            <button type="button" class="btn btn-sm btn-primary" data-gaction="quiz-next">${idx + 1 >= questions.length ? '看成绩 →' : '下一题 →'}</button>
          </div>
        </div>
      ` : ''}
    `;

    if (q.qType === 'audio2zh' && !answered && quizState._spokenIdx !== idx) {
      quizState._spokenIdx = idx;
      STORE.speak(q.item.word);
    }
  }

  function answerQuiz(optIdx) {
    if (!quizState || quizState.answered) return;
    const q = quizState.questions[quizState.idx];
    quizState.answered = true;
    quizState.selectedIdx = optIdx;
    if (q.options[optIdx]?.isCorrect) {
      quizState.score++;
      quizState.combo++;
      quizState.maxCombo = Math.max(quizState.maxCombo, quizState.combo);
      STORE.speak(q.item.word);
    } else {
      quizState.combo = 0;
      quizState.missed.push(q.item);
    }
    renderQuiz();
  }

  /* ==================== GAME 2: 晚安消消乐 ==================== */
  function initMatch() {
    const items = shuffle(pack).slice(0, 6);
    matchState = {
      left: shuffle(items.map((x, i) => ({ id: i, word: x.word, zh: x.zh }))),
      right: shuffle(items.map((x, i) => ({ id: i, word: x.word, zh: x.zh }))),
      selectedLeft: null,
      selectedRight: null,
      matchedIds: new Set(),
      wrongPair: null,
      mistakes: 0,
      startTime: Date.now(),
      recorded: false
    };
    renderMatch();
  }

  function renderMatch() {
    const stage = document.getElementById('games-stage');
    if (!stage || !matchState) return;
    const { left, right, selectedLeft, selectedRight, matchedIds, wrongPair, mistakes, startTime } = matchState;

    if (matchedIds.size >= left.length) {
      const secs = Math.max(1, Math.round((Date.now() - startTime) / 1000));
      const stars = mistakes === 0 ? 3 : mistakes <= 2 ? 2 : 1;
      if (!matchState.recorded) {
        matchState.recorded = true;
        STORE.recordBedtimeRound(stars);
        renderHeaderAndPack();
      }
      stage.innerHTML = `
        <div class="game-result-box">
          <div style="font-size:38px;margin-bottom:6px;">${'⭐'.repeat(stars)}</div>
          <div style="font-size:20px;font-weight:800;">🧩 全部消除成功！丝滑通关～</div>
          <p class="card-sub" style="margin:8px 0 16px;">耗时 <strong>${secs} 秒</strong> · 失误 <strong>${mistakes}</strong> 次</p>
          <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:8px;">
            <button type="button" class="btn btn-primary" data-gaction="redraw">🎲 换 6 个新词再消一局</button>
            <button type="button" class="btn btn-surface" data-gaction="replay">🔁 再来一遍</button>
            <button type="button" class="btn btn-surface" data-gswitch="scramble">🫧 去玩拼词泡泡</button>
            <button type="button" class="btn btn-surface" data-gswitch="couple">💑 去玩双人 PK</button>
          </div>
        </div>
      `;
      return;
    }

    stage.innerHTML = `
      <div class="game-topbar">
        <span class="pill pill-primary">🧩 已消除 ${matchedIds.size} / ${left.length} 组</span>
        <span class="card-sub">点左边英文 + 右边中文即可配对消除 · 失误 ${mistakes} 次</span>
      </div>

      <div class="match-grid">
        <div class="match-col">
          ${left.map(tile => {
            const isMatched = matchedIds.has(tile.id);
            const isSel = selectedLeft === tile.id;
            const isWrong = wrongPair && wrongPair.left === tile.id;
            const cls = `match-tile${isMatched ? ' matched' : ''}${isSel ? ' selected' : ''}${isWrong ? ' wrong' : ''}`;
            return `<button type="button" class="${cls}" data-mleft="${tile.id}" ${isMatched ? 'disabled' : ''}>${escapeHtml(tile.word)}</button>`;
          }).join('')}
        </div>
        <div class="match-col">
          ${right.map(tile => {
            const isMatched = matchedIds.has(tile.id);
            const isSel = selectedRight === tile.id;
            const isWrong = wrongPair && wrongPair.right === tile.id;
            const cls = `match-tile${isMatched ? ' matched' : ''}${isSel ? ' selected' : ''}${isWrong ? ' wrong' : ''}`;
            return `<button type="button" class="${cls}" data-mright="${tile.id}" ${isMatched ? 'disabled' : ''}>${escapeHtml(shortZh(tile.zh))}</button>`;
          }).join('')}
        </div>
      </div>
    `;
  }

  function handleMatchPick(side, id) {
    if (!matchState || matchState.matchedIds.has(id)) return;
    matchState.wrongPair = null;
    if (side === 'left') {
      matchState.selectedLeft = matchState.selectedLeft === id ? null : id;
    } else {
      matchState.selectedRight = matchState.selectedRight === id ? null : id;
    }

    if (matchState.selectedLeft !== null && matchState.selectedRight !== null) {
      if (matchState.selectedLeft === matchState.selectedRight) {
        const hit = matchState.left.find(t => t.id === matchState.selectedLeft);
        matchState.matchedIds.add(matchState.selectedLeft);
        matchState.selectedLeft = null;
        matchState.selectedRight = null;
        if (hit) STORE.speak(hit.word);
      } else {
        matchState.mistakes++;
        matchState.wrongPair = { left: matchState.selectedLeft, right: matchState.selectedRight };
        matchState.selectedLeft = null;
        matchState.selectedRight = null;
      }
    }
    renderMatch();
  }

  /* ==================== GAME 3: 拼词泡泡 ==================== */
  function buildScrambleTask(item) {
    const words = item.word.trim().split(/\s+/);
    if (words.length >= 3) {
      // Multi-word phrase: scramble word blocks
      const tokens = words;
      let scrambled = shuffle(tokens.map((t, i) => ({ id: i, text: t })));
      if (scrambled.map(x => x.text).join(' ') === tokens.join(' ')) scrambled.reverse();
      return {
        item,
        kind: 'phrase',
        prefix: '',
        suffix: '',
        targetTokens: tokens,
        pool: scrambled,
        placed: [] // array of pool ids
      };
    }

    // 1-word or 2-word phrase: scramble letters of the main word
    let mainIdx = 0;
    if (words.length === 2) {
      mainIdx = words[0].length >= words[1].length ? 0 : 1;
    }
    const targetWord = words[mainIdx];
    const letters = targetWord.split('');
    let scrambled = shuffle(letters.map((ch, i) => ({ id: i, text: ch })));
    if (scrambled.length > 1 && scrambled.map(x => x.text).join('') === targetWord) {
      [scrambled[0], scrambled[scrambled.length - 1]] = [scrambled[scrambled.length - 1], scrambled[0]];
    }
    return {
      item,
      kind: 'letters',
      prefix: words.length === 2 && mainIdx === 1 ? words[0] + ' ' : '',
      suffix: words.length === 2 && mainIdx === 0 ? ' ' + words[1] : '',
      targetTokens: letters,
      pool: scrambled,
      placed: []
    };
  }

  function initScramble() {
    const tasks = shuffle(pack).slice(0, 6).map(buildScrambleTask);
    scrambleState = {
      tasks,
      idx: 0,
      solved: 0,
      hintsUsed: 0,
      status: 'playing', // 'playing' | 'correct' | 'wrong'
      recorded: false
    };
    renderScramble();
  }

  function renderScramble() {
    const stage = document.getElementById('games-stage');
    if (!stage || !scrambleState) return;
    const { tasks, idx, solved, hintsUsed, status } = scrambleState;

    if (idx >= tasks.length) {
      const stars = hintsUsed <= 1 ? 3 : hintsUsed <= 3 ? 2 : 1;
      if (!scrambleState.recorded) {
        scrambleState.recorded = true;
        STORE.recordBedtimeRound(stars);
        renderHeaderAndPack();
      }
      stage.innerHTML = `
        <div class="game-result-box">
          <div style="font-size:38px;margin-bottom:6px;">${'⭐'.repeat(stars)}</div>
          <div style="font-size:20px;font-weight:800;">🫧 拼词泡泡大通关！</div>
          <p class="card-sub" style="margin:8px 0 16px;">成功拼出 <strong>${solved} / ${tasks.length}</strong> 个表达 · 使用提示 ${hintsUsed} 次</p>
          <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:8px;">
            <button type="button" class="btn btn-primary" data-gaction="redraw">🎲 换新词再拼一局</button>
            <button type="button" class="btn btn-surface" data-gaction="replay">🔁 重新拼这批</button>
            <button type="button" class="btn btn-surface" data-gswitch="couple">💑 去玩双人 PK</button>
          </div>
        </div>
      `;
      return;
    }

    const t = tasks[idx];
    const usedSet = new Set(t.placed);
    const joiner = t.kind === 'phrase' ? ' ' : '';

    stage.innerHTML = `
      <div class="game-topbar">
        <span class="pill pill-primary">🫧 第 ${idx + 1} / ${tasks.length} 题</span>
        <span class="card-sub">${t.kind === 'phrase' ? '按顺序点击词块拼出地道短语' : '按顺序点击字母拼出对应单词'}</span>
      </div>

      <div class="quiz-prompt-box" style="margin-bottom:14px;">
        <div class="quiz-badge">${t.kind === 'phrase' ? '短语拼装' : '单词拼装'}</div>
        <div class="quiz-question" style="font-size:22px;">${escapeHtml(t.item.zh)}</div>
        ${(t.prefix || t.suffix) ? `<div style="margin-top:8px;font-size:15px;font-weight:700;color:var(--primary);">${escapeHtml(t.prefix)}<span style="border-bottom:2px solid var(--primary);padding:0 16px;">____</span>${escapeHtml(t.suffix)}</div>` : ''}
        <div style="margin-top:10px;">
          <button type="button" class="btn btn-sm btn-surface" data-gspeak="${escapeHtml(t.item.word)}">🔊 听发音提示</button>
        </div>
      </div>

      <div class="scramble-slots ${status === 'wrong' ? 'auth-shake' : ''}" style="${status === 'correct' ? 'border-color:var(--success);background:var(--success-soft);' : status === 'wrong' ? 'border-color:var(--danger);' : ''}">
        ${t.placed.length ? t.placed.map((pid, pos) => {
          const tile = t.pool.find(p => p.id === pid);
          return `<button type="button" class="scramble-tile placed" data-sunplace="${pos}" ${status === 'correct' ? 'disabled' : ''}>${escapeHtml(tile.text)}</button>`;
        }).join('') : `<span class="card-sub">点击下方泡泡开始拼装...</span>`}
      </div>

      <div class="scramble-pool">
        ${t.pool.map(tile => {
          const isUsed = usedSet.has(tile.id);
          return `<button type="button" class="scramble-tile ${isUsed ? 'used' : ''}" data-splace="${tile.id}" ${isUsed || status === 'correct' ? 'disabled' : ''}>${escapeHtml(tile.text)}</button>`;
        }).join('')}
      </div>

      <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:8px;">
        ${status !== 'correct' ? `
          <button type="button" class="btn btn-sm btn-surface" data-gaction="scramble-hint">💡 放一个提示</button>
          <button type="button" class="btn btn-sm btn-surface" data-gaction="scramble-clear">↩️ 清空重拼</button>
          <button type="button" class="btn btn-sm btn-surface" data-gaction="scramble-skip">⏭️ 跳过看答案</button>
        ` : `
          <span class="pill pill-success" style="font-size:13px;">✅ 完美拼出：${escapeHtml(t.prefix + t.targetTokens.join(joiner) + t.suffix)}</span>
          <button type="button" class="btn btn-sm btn-primary" data-gaction="scramble-next">${idx + 1 >= tasks.length ? '看成绩 →' : '下一题 →'}</button>
        `}
      </div>
    `;
  }

  function checkScrambleComplete() {
    const t = scrambleState.tasks[scrambleState.idx];
    if (t.placed.length < t.targetTokens.length) {
      scrambleState.status = 'playing';
      return;
    }
    const built = t.placed.map(pid => t.pool.find(p => p.id === pid).text);
    const ok = built.every((val, i) => val.toLowerCase() === t.targetTokens[i].toLowerCase());
    if (ok) {
      scrambleState.status = 'correct';
      scrambleState.solved++;
      STORE.speak(t.item.word);
    } else {
      scrambleState.status = 'wrong';
      showToast('顺序还差一点点，点已放的泡泡可撤回哦～');
    }
  }

  /* ==================== GAME 4: 双人默契 PK ==================== */
  function initCouple() {
    const p1Name = STORE.state.nickname ? `👦 ${STORE.state.nickname}` : '👦 老公';
    const p2Name = '👧 老婆';
    const rounds = shuffle(pack).map((item, i) => ({
      item,
      mission: COUPLE_MISSIONS[i % COUPLE_MISSIONS.length]
    }));
    const rewards = DATA.BEDTIME_COUPLE_REWARDS || ['💛 互相给对方一个晚安拥抱！'];
    coupleState = {
      players: [
        { name: p1Name, score: 0 },
        { name: p2Name, score: 0 }
      ],
      turn: 0,
      rounds,
      idx: 0,
      revealed: false,
      reward: rewards[Math.floor(Math.random() * rewards.length)],
      recorded: false
    };
    renderCouple();
  }

  function renderCouple() {
    const stage = document.getElementById('games-stage');
    if (!stage || !coupleState) return;
    const { players, turn, rounds, idx, revealed, reward } = coupleState;

    if (idx >= rounds.length) {
      const [p1, p2] = players;
      const total = p1.score + p2.score;
      const stars = total >= 6 ? 3 : total >= 4 ? 2 : 1;
      if (!coupleState.recorded) {
        coupleState.recorded = true;
        STORE.recordBedtimeRound(stars);
        renderHeaderAndPack();
      }
      let headline = '💕 势均力敌 · 满分默契平局！';
      if (p1.score > p2.score) headline = `🏆 今晚冠军：${escapeHtml(p1.name)}！`;
      else if (p2.score > p1.score) headline = `🏆 今晚冠军：${escapeHtml(p2.name)}！`;

      stage.innerHTML = `
        <div class="game-result-box">
          <div style="font-size:34px;margin-bottom:4px;">💑 ${'⭐'.repeat(stars)}</div>
          <div style="font-size:20px;font-weight:800;">${headline}</div>
          <p class="card-sub" style="margin:6px 0 12px;">
            ${escapeHtml(p1.name)} <strong>${p1.score}</strong> 分  vs  ${escapeHtml(p2.name)} <strong>${p2.score}</strong> 分
          </p>
          <div class="reward-banner">
            <div style="font-size:11.5px;color:var(--muted);margin-bottom:4px;">🎁 今晚睡前彩蛋签</div>
            <div>${escapeHtml(reward)}</div>
          </div>
          <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin-top:14px;">
            <button type="button" class="btn btn-sm btn-surface" data-gaction="couple-reroll-reward">🎰 换一张彩蛋签</button>
            <button type="button" class="btn btn-primary" data-gaction="redraw">🎲 换新词再来一局 PK</button>
            <button type="button" class="btn btn-surface" data-gaction="replay">🔁 再来一轮</button>
          </div>
        </div>
      `;
      return;
    }

    const r = rounds[idx];
    const curPlayer = players[turn];
    stage.innerHTML = `
      <div class="game-topbar">
        <span class="pill pill-primary">💑 第 ${idx + 1} / ${rounds.length} 回合</span>
        <button type="button" class="btn btn-sm btn-surface" data-gaction="couple-swap">🔄 切换当前出战方</button>
      </div>

      <div class="couple-score-bar">
        ${players.map((p, i) => `
          <div class="couple-player ${i === turn ? 'active-turn' : ''}">
            <div>
              <div style="font-weight:700;font-size:14px;">${escapeHtml(p.name)}</div>
              <div class="card-sub">${i === turn ? '🎯 正在挑战' : '👀 当裁判 / 猜词'}</div>
            </div>
            <div class="couple-score-num">${p.score}</div>
          </div>
        `).join('')}
      </div>

      <div class="couple-card">
        <div class="quiz-badge">轮到 ${escapeHtml(curPlayer.name)}</div>
        <div class="couple-word">${escapeHtml(r.item.word)}</div>
        <div class="couple-zh ${revealed ? '' : 'blurred'}" data-gaction="couple-reveal" title="点击显示或隐藏中文释义">
          ${escapeHtml(r.item.zh)}
        </div>
        <div class="couple-prompt">${escapeHtml(r.mission)}</div>
        <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin-top:14px;">
          <button type="button" class="btn btn-sm btn-surface" data-gspeak="${escapeHtml(r.item.word)}">🔊 听发音</button>
          <button type="button" class="btn btn-sm btn-surface" data-gaction="couple-reveal">${revealed ? '🙈 遮住中文' : '👁️ 偷看中文'}</button>
          <button type="button" class="btn btn-sm btn-surface" data-gsave-word="${escapeHtml(r.item.word)}" data-gsave-zh="${escapeHtml(r.item.zh)}">+ 活词库</button>
        </div>
      </div>

      <div style="display:flex;gap:10px;">
        <button type="button" class="btn btn-surface" data-gaction="couple-miss" style="flex:1;padding:11px;">⏭️ 没过 / 换下一词</button>
        <button type="button" class="btn btn-primary" data-gaction="couple-hit" style="flex:1.3;padding:11px;">✅ 挑战成功！${escapeHtml(curPlayer.name)} +1 分</button>
      </div>
    `;
  }

  /* ==================== EVENT WIRING ==================== */
  function bindEvents() {
    const srcSeg = document.getElementById('games-src-seg');
    if (srcSeg) {
      srcSeg.addEventListener('click', e => {
        const btn = e.target.closest('button[data-gsrc]');
        if (!btn) return;
        wordSource = btn.dataset.gsrc;
        srcSeg.querySelectorAll('button[data-gsrc]').forEach(b => b.classList.toggle('active', b === btn));
        drawPack(false);
      });
    }

    const redrawBtn = document.getElementById('games-redraw-btn');
    if (redrawBtn) {
      redrawBtn.addEventListener('click', () => {
        drawPack(false);
        showToast('🎲 已随机抽取一组新词，开玩吧！');
      });
    }

    const preview = document.getElementById('games-pack-preview');
    if (preview) {
      preview.addEventListener('click', e => {
        if (e.target.closest('#games-toggle-peek')) {
          packHidden = !packHidden;
          renderHeaderAndPack();
          return;
        }
        const sp = e.target.closest('[data-gspeak]');
        if (sp) STORE.speak(sp.dataset.gspeak);
      });
    }

    const modeGrid = document.getElementById('games-mode-grid');
    if (modeGrid) {
      modeGrid.addEventListener('click', e => {
        const card = e.target.closest('button[data-gmode]');
        if (!card) return;
        activeMode = card.dataset.gmode;
        modeGrid.querySelectorAll('button[data-gmode]').forEach(c => c.classList.toggle('active', c === card));
        startActiveMode();
      });
    }

    const stage = document.getElementById('games-stage');
    if (stage) {
      stage.addEventListener('click', e => {
        const sp = e.target.closest('[data-gspeak]');
        if (sp) {
          STORE.speak(sp.dataset.gspeak);
          return;
        }

        const saveBtn = e.target.closest('[data-gsave-word]');
        if (saveBtn) {
          saveWordToPhrasebook(saveBtn.dataset.gsaveWord, saveBtn.dataset.gsaveZh || '');
          return;
        }

        const sw = e.target.closest('[data-gswitch]');
        if (sw) {
          activeMode = sw.dataset.gswitch;
          document.querySelectorAll('#games-mode-grid button[data-gmode]').forEach(c => {
            c.classList.toggle('active', c.dataset.gmode === activeMode);
          });
          startActiveMode();
          return;
        }

        const qopt = e.target.closest('[data-qopt]');
        if (qopt) {
          answerQuiz(Number(qopt.dataset.qopt));
          return;
        }

        const mleft = e.target.closest('[data-mleft]');
        if (mleft) {
          handleMatchPick('left', Number(mleft.dataset.mleft));
          return;
        }

        const mright = e.target.closest('[data-mright]');
        if (mright) {
          handleMatchPick('right', Number(mright.dataset.mright));
          return;
        }

        const splace = e.target.closest('[data-splace]');
        if (splace && scrambleState && scrambleState.status !== 'correct') {
          const t = scrambleState.tasks[scrambleState.idx];
          const pid = Number(splace.dataset.splace);
          if (!t.placed.includes(pid)) {
            t.placed.push(pid);
            checkScrambleComplete();
            renderScramble();
          }
          return;
        }

        const sunplace = e.target.closest('[data-sunplace]');
        if (sunplace && scrambleState && scrambleState.status !== 'correct') {
          const t = scrambleState.tasks[scrambleState.idx];
          t.placed.splice(Number(sunplace.dataset.sunplace), 1);
          scrambleState.status = 'playing';
          renderScramble();
          return;
        }

        const act = e.target.closest('[data-gaction]');
        if (!act) return;
        const type = act.dataset.gaction;
        if (type === 'redraw') {
          drawPack(false);
        } else if (type === 'replay') {
          startActiveMode();
        } else if (type === 'quiz-next' && quizState) {
          quizState.idx++;
          quizState.answered = false;
          quizState.selectedIdx = -1;
          renderQuiz();
        } else if (type === 'scramble-clear' && scrambleState) {
          scrambleState.tasks[scrambleState.idx].placed = [];
          scrambleState.status = 'playing';
          renderScramble();
        } else if (type === 'scramble-hint' && scrambleState) {
          const t = scrambleState.tasks[scrambleState.idx];
          // Find first position that doesn't match targetTokens
          let mismatchPos = 0;
          while (
            mismatchPos < t.placed.length &&
            t.pool.find(p => p.id === t.placed[mismatchPos]).text.toLowerCase() === t.targetTokens[mismatchPos].toLowerCase()
          ) {
            mismatchPos++;
          }
          t.placed = t.placed.slice(0, mismatchPos);
          if (mismatchPos < t.targetTokens.length) {
            const needed = t.targetTokens[mismatchPos].toLowerCase();
            const used = new Set(t.placed);
            const matchTile = t.pool.find(p => !used.has(p.id) && p.text.toLowerCase() === needed);
            if (matchTile) {
              t.placed.push(matchTile.id);
              scrambleState.hintsUsed++;
              checkScrambleComplete();
              renderScramble();
            }
          }
        } else if (type === 'scramble-skip' && scrambleState) {
          const t = scrambleState.tasks[scrambleState.idx];
          const used = new Set();
          t.placed = t.targetTokens.map(tok => {
            const found = t.pool.find(p => !used.has(p.id) && p.text.toLowerCase() === tok.toLowerCase());
            if (found) used.add(found.id);
            return found ? found.id : 0;
          });
          scrambleState.status = 'correct';
          STORE.speak(t.item.word);
          renderScramble();
        } else if (type === 'scramble-next' && scrambleState) {
          scrambleState.idx++;
          scrambleState.status = 'playing';
          renderScramble();
        } else if (type === 'couple-reveal' && coupleState) {
          coupleState.revealed = !coupleState.revealed;
          renderCouple();
        } else if (type === 'couple-swap' && coupleState) {
          coupleState.turn = 1 - coupleState.turn;
          renderCouple();
        } else if (type === 'couple-hit' && coupleState) {
          coupleState.players[coupleState.turn].score++;
          coupleState.idx++;
          coupleState.turn = 1 - coupleState.turn;
          coupleState.revealed = false;
          renderCouple();
        } else if (type === 'couple-miss' && coupleState) {
          coupleState.idx++;
          coupleState.turn = 1 - coupleState.turn;
          coupleState.revealed = false;
          renderCouple();
        } else if (type === 'couple-reroll-reward' && coupleState) {
          const rewards = DATA.BEDTIME_COUPLE_REWARDS || [];
          const others = rewards.filter(r => r !== coupleState.reward);
          coupleState.reward = others.length ? others[Math.floor(Math.random() * others.length)] : coupleState.reward;
          renderCouple();
        }
      });
    }
  }

  function init() {
    bindEvents();
    drawPack(true);
  }

  init();

  return {
    refreshHeader: renderHeaderAndPack,
    redraw: () => drawPack(false)
  };
})();
