/* English Studio V1 — Main Controller (Dashboard, Novel Lab, Podcast Studio, Speaking Coach, Phrasebook & Flashcards) */
(() => {
  const DATA = window.ENGLISH_STUDIO_DATA;
  const STORE = window.ENGLISH_STUDIO_STORE;

  const TIER1 = DATA.TIER1;
  const TIER2_ALL = DATA.TIER2_ALL;
  const LITERARY_B2 = DATA.LITERARY_B2_KEEP;
  const B2_FILTER = new Set([...TIER2_ALL].filter(w => !LITERARY_B2.has(w) || TIER1.has(w)));
  const ADV_SUFFIXES = [
    "ious","eous","uous","acity","icity","itude","escent","escence","esque","ocracy","ology",
    "phobia","cide","ferous","loquent","morphic","pathy","aneous","itious","acious","icious",
    "ocious","ulent","atory","itory","ality","ibility","ability","ification","ization","isation",
    "ment","ance","ence","ancy","ency","ible","able","ive","ous"
  ];
  const EXTRA_STOP = new Set([
    "ain","aren","couldn","didn","doesn","don","hadn","hasn","haven","isn","mightn","mustn",
    "needn","shan","shouldn","wasn","weren","won","wouldn","aye","nay","thou","thee","thy",
    "chapter","part","book","page","volume","prologue","epilogue","okay","yeah","well"
  ]);

  let activeTab = 'dashboard';
  let toastTimer = null;

  function escapeHtml(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function highlightWord(sentence, word) {
    const safe = word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return escapeHtml(sentence).replace(new RegExp(`\\b(${safe}[a-z]*)\\b`, 'ig'), '<span class="word-hl">$1</span>');
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), 2400);
  }

  function copyText(str, okMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(str).then(() => showToast(okMsg)).catch(() => fallbackCopy(str, okMsg));
    } else {
      fallbackCopy(str, okMsg);
    }
  }

  function fallbackCopy(str, okMsg) {
    const ta = document.createElement('textarea');
    ta.value = str;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
    showToast(okMsg);
  }

  function downloadFile(content, filename, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  /* ==================== THEME & NAVIGATION ==================== */
  const themeBtn = document.getElementById('theme-btn');
  function initTheme() {
    let saved = null;
    try { saved = localStorage.getItem(STORE.THEME_KEY); } catch (_) {}
    const dark = saved ? saved === 'dark' : (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
    applyTheme(dark ? 'dark' : 'light');
  }
  function applyTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    themeBtn.textContent = t === 'dark' ? '☀️' : '🌙';
  }
  themeBtn.addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    try { localStorage.setItem(STORE.THEME_KEY, next); } catch (_) {}
  });

  function switchTab(tab) {
    activeTab = tab;
    document.querySelectorAll('.nav-tab').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.toggle('hidden', p.id !== `panel-${tab}`));
    if (tab === 'dashboard') renderDashboard();
    if (tab === 'speaking') renderSpeakingTargets();
    if (tab === 'phrasebook') renderPhrasebook();
    if (tab === 'games' && window.ENGLISH_STUDIO_GAMES) window.ENGLISH_STUDIO_GAMES.refreshHeader();
  }

  document.querySelectorAll('.nav-tab').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  /* ==================== TAB 1: DASHBOARD ==================== */
  function renderDashboard() {
    const st = STORE.state;
    const today = STORE.getTodayActivity();
    const doneCount = [today.podcast, today.novel, today.speaking].filter(Boolean).length;

    document.getElementById('nav-phrase-count').textContent = String(st.phrasebook.length);
    document.getElementById('dash-greeting').textContent = `给 ${st.nickname || '亲爱的'} 的今日小纸条`;
    const notes = st.wifeNotes.length ? st.wifeNotes : DATA.DEFAULT_WIFE_NOTES;
    document.getElementById('dash-love-note').textContent = notes[st.noteIndex % notes.length];

    document.getElementById('dash-progress-label').textContent = `${doneCount} / 3 已完成`;
    document.getElementById('dash-progress-fill').style.width = `${Math.round((doneCount / 3) * 100)}%`;
    document.getElementById('dash-celebrate').classList.toggle('hidden', doneCount < 3);

    const pillars = [
      { key: 'podcast', icon: '🎧', title: '听 Podcast（精听或跟读）', desc: '导入一期播客精听盲听，或跟读 3 句', tab: 'podcast' },
      { key: 'novel', icon: '📖', title: '读英文小说（扫雷或精读）', desc: '按章提取高频难词，收藏 2–3 个新表达', tab: 'novel' },
      { key: 'speaking', icon: '🎙️', title: '跟 AI 练口语（带词开口）', desc: '选一张场景卡，把活词库的目标词用进对话', tab: 'speaking' }
    ];

    document.getElementById('pillar-list').innerHTML = pillars.map(p => {
      const checked = Boolean(today[p.key]);
      return `
        <div class="pillar-item ${checked ? 'done' : ''}">
          <label class="pillar-left">
            <input type="checkbox" class="pillar-check" data-pillar="${p.key}" ${checked ? 'checked' : ''} />
            <div>
              <div class="pillar-name">${p.icon} ${p.title}</div>
              <div class="pillar-desc">${p.desc}</div>
            </div>
          </label>
          <button type="button" class="btn btn-sm btn-surface" data-jump="${p.tab}">${checked ? '再去看看' : '去完成 →'}</button>
        </div>
      `;
    }).join('');

    // Stats & 12-week heatmap (84 days)
    document.getElementById('stat-streak').textContent = String(STORE.getStreak());
    document.getElementById('stat-phrases').textContent = String(st.phrasebook.length);
    document.getElementById('stat-mastered').textContent = String(st.phrasebook.filter(p => (p.mastery || 0) >= 3).length);
    document.getElementById('stat-missions').textContent = String(st.speakingMissionsDone || 0);

    const heatCells = [];
    for (let i = 83; i >= 0; i--) {
      const ds = STORE.todayStr(-i);
      const a = st.activity[ds];
      const lv = a ? [a.podcast, a.novel, a.speaking].filter(Boolean).length : 0;
      const tip = lv === 0
        ? `${ds} · 未打卡`
        : `${ds} · 完成 ${lv}/3 项（${[a.podcast && '播客', a.novel && '小说', a.speaking && '口语'].filter(Boolean).join(' / ')}）`;
      heatCells.push(`<div class="heat-cell ${lv ? `l${lv}` : ''} ${i === 0 ? 'today' : ''}" title="${tip}"></div>`);
    }
    document.getElementById('heatmap-grid').innerHTML = heatCells.join('');

    // Dashboard target words preview
    ensureMissionTargets();
    document.getElementById('dash-target-chips').innerHTML = speakingTargets.length
      ? speakingTargets.map(w => {
          const zh = getTargetZh(w);
          const shortZh = zh ? zh.split(/[；;]/)[0].slice(0, 10) : '';
          return `<button type="button" class="pill pill-primary" data-speak="${escapeHtml(w)}" title="${escapeHtml(zh || '点击听发音')}" style="cursor:pointer;">${escapeHtml(w)}${shortZh ? ` <span style="font-weight:400;opacity:0.78;">(${escapeHtml(shortZh)})</span>` : ''}</button>`;
        }).join('')
      : '<span class="card-sub">活词库暂无词条，先去小说/播客收藏几个吧</span>';

    const dueCount = st.phrasebook.filter(p => (p.mastery || 0) < 3).length;
    document.getElementById('dash-due-badge').textContent = `${dueCount} 张待复习`;
    if (window.ENGLISH_STUDIO_GAMES) window.ENGLISH_STUDIO_GAMES.refreshHeader();
  }

  document.getElementById('pillar-list').addEventListener('change', e => {
    const cb = e.target.closest('input[data-pillar]');
    if (!cb) return;
    STORE.togglePillar(cb.dataset.pillar);
  });

  document.getElementById('pillar-list').addEventListener('click', e => {
    const btn = e.target.closest('button[data-jump]');
    if (btn) switchTab(btn.dataset.jump);
  });

  document.getElementById('next-note-btn').addEventListener('click', () => {
    STORE.state.noteIndex = (STORE.state.noteIndex + 1) % STORE.state.wifeNotes.length;
    STORE.save();
  });

  document.getElementById('edit-notes-shortcut').addEventListener('click', () => openSettingsModal());
  document.getElementById('dash-shuffle-targets').addEventListener('click', () => {
    shuffleTargets();
    renderDashboard();
    renderSpeakingTargets();
  });
  document.getElementById('dash-target-chips').addEventListener('click', e => {
    const btn = e.target.closest('button[data-speak]');
    if (btn) STORE.speak(btn.dataset.speak);
  });
  document.getElementById('dash-go-speaking').addEventListener('click', () => switchTab('speaking'));
  document.getElementById('dash-go-flashcards').addEventListener('click', () => {
    switchTab('phrasebook');
    setPhrasebookMode('cards');
  });
  document.getElementById('dash-go-games').addEventListener('click', () => switchTab('games'));

  document.getElementById('quick-add-form').addEventListener('submit', async e => {
    e.preventDefault();
    const wEl = document.getElementById('quick-word');
    const zEl = document.getElementById('quick-zh');
    const word = wEl.value.trim();
    if (!word) return;
    let zh = zEl.value.trim();
    if (!zh) {
      const info = await STORE.lookupWord(word);
      if (info && info.zh) zh = info.zh;
    }
    const added = STORE.addPhrase({ word, zh, source: 'manual', context: '' });
    wEl.value = '';
    zEl.value = '';
    showToast(added ? `已加入活词库：${word}` : `${word} 已在活词库中（已更新）`);
  });

  /* ==================== TAB 2: NOVEL LAB ==================== */
  let novelTitle = '英文小说';
  let novelChapters = []; // [{ title, text }]
  let novelActiveChapter = -1; // -1 = full book
  let novelLevel = 'b2';
  let novelEntries = [];
  let novelExpanded = new Set();
  let novelLoading = new Set();

  const novelTextarea = document.getElementById('novel-textarea');
  const novelStatus = document.getElementById('novel-status');
  const novelChapterWrap = document.getElementById('novel-chapter-wrap');
  const novelChapterSelect = document.getElementById('novel-chapter-select');
  const novelMinFreq = document.getElementById('novel-min-freq');
  const novelMinFreqVal = document.getElementById('novel-min-freq-val');
  const novelFilterProper = document.getElementById('novel-filter-proper');
  const novelSearch = document.getElementById('novel-search');
  const novelTbody = document.getElementById('novel-tbody');
  const novelEmpty = document.getElementById('novel-empty');
  const novelTableWrap = document.getElementById('novel-table-wrap');
  const novelSendSpeakingBtn = document.getElementById('novel-send-speaking-btn');

  function splitChaptersFromText(text) {
    const lines = text.replace(/\r\n?/g, '\n').split('\n');
    const chapRe = /^\s*(chapter\s+(?:\d+|[ivxlcdm]+|one|two|three|four|five|six|seven|eight|nine|ten)\b.*|part\s+(?:\d+|[ivxlcdm]+)\b.*|prologue\b.*|epilogue\b.*)$/i;
    const chapters = [];
    let curTitle = null;
    let buf = [];
    for (const line of lines) {
      if (chapRe.test(line) && line.trim().length < 90) {
        if (buf.join('\n').trim().length > 40) {
          chapters.push({ title: curTitle || '开头部分', text: buf.join('\n').trim() });
        }
        curTitle = line.trim();
        buf = [];
      } else {
        buf.push(line);
      }
    }
    if (buf.join('\n').trim().length > 40 && curTitle) {
      chapters.push({ title: curTitle, text: buf.join('\n').trim() });
    }
    return chapters.length >= 2 ? chapters : [];
  }

  function normalizePath(p) {
    const out = [];
    for (const seg of p.split('/')) {
      if (!seg || seg === '.') continue;
      if (seg === '..') out.pop();
      else out.push(seg);
    }
    return out.join('/');
  }

  function htmlToPlainText(rawHtml) {
    const doc = new DOMParser().parseFromString(rawHtml, 'text/html');
    doc.querySelectorAll('script, style, noscript').forEach(el => el.remove());
    return (doc.body ? doc.body.textContent : doc.documentElement.textContent) || '';
  }

  async function parseEpubWithChapters(arrayBuffer) {
    const bytes = new Uint8Array(arrayBuffer);
    const view = new DataView(arrayBuffer);
    let eocd = -1;
    const minPos = Math.max(0, bytes.length - 65558);
    for (let i = bytes.length - 22; i >= minPos; i--) {
      if (view.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
    }
    if (eocd === -1) throw new Error('无效的 EPUB 文件');

    const cdCount = view.getUint16(eocd + 10, true);
    let offset = view.getUint32(eocd + 16, true);
    const entries = new Map();
    const decoder = new TextDecoder('utf-8');
    for (let i = 0; i < cdCount; i++) {
      if (view.getUint32(offset, true) !== 0x02014b50) break;
      const method = view.getUint16(offset + 10, true);
      const compSize = view.getUint32(offset + 20, true);
      const nameLen = view.getUint16(offset + 28, true);
      const extraLen = view.getUint16(offset + 30, true);
      const commentLen = view.getUint16(offset + 32, true);
      const localOffset = view.getUint32(offset + 42, true);
      const name = decoder.decode(bytes.subarray(offset + 46, offset + 46 + nameLen));
      entries.set(name, { method, compSize, localOffset });
      offset += 46 + nameLen + extraLen + commentLen;
    }

    async function readEntry(name) {
      const m = entries.get(name);
      if (!m) return '';
      const lo = m.localOffset;
      const start = lo + 30 + view.getUint16(lo + 26, true) + view.getUint16(lo + 28, true);
      const slice = bytes.subarray(start, start + m.compSize);
      if (m.method === 0) return decoder.decode(slice);
      if (m.method === 8 && typeof DecompressionStream !== 'undefined') {
        return await new Response(new Blob([slice]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text();
      }
      throw new Error('当前浏览器不支持 EPUB 解压');
    }

    const dp = new DOMParser();
    let ordered = [];
    if (entries.has('META-INF/container.xml')) {
      const doc = dp.parseFromString(await readEntry('META-INF/container.xml'), 'application/xml');
      const opfPath = doc.querySelector('rootfile')?.getAttribute('full-path');
      if (opfPath && entries.has(opfPath)) {
        const dir = opfPath.includes('/') ? opfPath.slice(0, opfPath.lastIndexOf('/') + 1) : '';
        const opf = dp.parseFromString(await readEntry(opfPath), 'application/xml');
        const manifest = new Map();
        opf.querySelectorAll('item').forEach(it => {
          const id = it.getAttribute('id');
          const href = (it.getAttribute('href') || '').split('#')[0];
          if (id && href) manifest.set(id, normalizePath(dir + href));
        });
        opf.querySelectorAll('spine itemref').forEach(ref => {
          const t = manifest.get(ref.getAttribute('idref'));
          if (t && entries.has(t)) ordered.push(t);
        });
      }
    }
    if (!ordered.length) ordered = [...entries.keys()].filter(k => /\.(xhtml|html|htm)$/i.test(k)).sort();

    const chapters = [];
    let idx = 0;
    for (const p of ordered) {
      const raw = await readEntry(p);
      const plain = htmlToPlainText(raw).trim();
      if (plain.length < 180) continue;
      idx++;
      const firstLine = plain.split('\n').map(s => s.trim()).find(s => s.length > 0 && s.length < 70);
      chapters.push({ title: firstLine || `Section ${idx}`, text: plain });
    }
    return { fullText: chapters.map(c => c.text).join('\n\n'), chapters };
  }

  function splitSentences(text) {
    const norm = text.replace(/\r\n?/g, '\n').replace(/(?<!\n)\n(?!\n)/g, ' ').replace(/\s+/g, ' ').trim();
    if (!norm) return [];
    const abbrev = /\b(Mr|Mrs|Ms|Dr|Prof|Sr|Jr|St|Capt|Col|Gen|Lt|Rev|Inc|Ltd|vs|etc)\./gi;
    const s = '\u0000';
    return norm.replace(abbrev, m => m.slice(0, -1) + s)
      .split(/(?<=[.!?])(?:["”’'\)\]]+)?\s+(?=[A-Z“"‘'\(])/)
      .map(x => x.replaceAll(s, '.').trim())
      .filter(Boolean);
  }

  function lemmatize(word) {
    const w = word.toLowerCase();
    if (DATA.IRREGULAR[w]) return DATA.IRREGULAR[w];
    if (w.length <= 3 || TIER2_ALL.has(w)) return w;
    if (w.endsWith('ies') && w.length > 4) return w.slice(0, -3) + 'y';
    if (/(ches|shes|xes|zes|sses)$/.test(w) && w.length > 5) return w.slice(0, -2);
    if (w.endsWith('s') && !/(ss|us|is|ous|ness|less)$/.test(w) && w.length > 3) return w.slice(0, -1);
    if (w.endsWith('ied') && w.length > 4) return w.slice(0, -3) + 'y';
    if (w.endsWith('ed') && w.length > 4) {
      const st = w.slice(0, -2);
      if (TIER2_ALL.has(st) || LITERARY_B2.has(st)) return st;
      if (TIER2_ALL.has(st + 'e') || LITERARY_B2.has(st + 'e')) return st + 'e';
      if (st.length >= 4 && st[st.length - 1] === st[st.length - 2] && !'lsz'.includes(st[st.length - 1])) return st.slice(0, -1);
      if (/(at|iz|is|iv|ur|ac|ic|uc|bl|pl|dl|gl|tl|nc|rc|sc|rg|dg)$/.test(st)) return st + 'e';
      return st;
    }
    if (w.endsWith('ing') && w.length > 5) {
      const st = w.slice(0, -3);
      if (TIER2_ALL.has(st) || LITERARY_B2.has(st)) return st;
      if (TIER2_ALL.has(st + 'e') || LITERARY_B2.has(st + 'e')) return st + 'e';
      if (st.length >= 4 && st[st.length - 1] === st[st.length - 2] && !'lsz'.includes(st[st.length - 1])) return st.slice(0, -1);
      if (/(at|iz|is|iv|ur|ac|uc|bl|pl|dl|gl|tl|nc|rc|sc|rg|dg|v)$/.test(st)) return st + 'e';
      return st;
    }
    return w;
  }

  function isBasicDerivative(lemma, filterSet) {
    if (filterSet.has(lemma)) return true;
    if (lemma.endsWith('ily') && lemma.length > 5 && filterSet.has(lemma.slice(0, -3) + 'y')) return true;
    if (lemma.endsWith('ly') && lemma.length > 4) {
      const b = lemma.slice(0, -2);
      if (filterSet.has(b) || filterSet.has(b + 'e') || filterSet.has(b + 'le')) return true;
    }
    for (const suf of ['er', 'est']) {
      if (lemma.endsWith(suf) && lemma.length > suf.length + 2) {
        const b = lemma.slice(0, -suf.length);
        if (filterSet.has(b) || filterSet.has(b + 'e')) return true;
      }
    }
    for (const suf of ['ness', 'ful', 'less']) {
      if (lemma.endsWith(suf) && lemma.length > suf.length + 3 && TIER1.has(lemma.slice(0, -suf.length))) return true;
    }
    if (lemma.startsWith('un') && lemma.length > 5 && TIER1.has(lemma.slice(2))) return true;
    return false;
  }

  function scoreWord(lemma, count) {
    let diff = 4.0;
    if (!TIER2_ALL.has(lemma)) diff += 2.6;
    else if (LITERARY_B2.has(lemma)) diff += 1.4;
    if (lemma.length >= 11) diff += 1.8;
    else if (lemma.length >= 8) diff += 1.1;
    else if (lemma.length >= 6) diff += 0.5;
    const syl = Math.max(1, (lemma.replace(/e$/, '').match(/[aeiouy]+/g) || []).length);
    if (syl >= 4) diff += 1.0; else if (syl === 3) diff += 0.5;
    if (ADV_SUFFIXES.some(s => lemma.endsWith(s))) diff += 0.9;
    if (/(qu|ph|x|z|ae|oe|gh)/.test(lemma)) diff += 0.4;
    diff = Math.round(Math.min(10, diff) * 100) / 100;
    const cefr = diff >= 8.3 ? 'C2' : diff >= 6.8 ? 'C1' : diff >= 5.2 ? 'B2' : 'B1';
    const score = Math.round(Math.log2(count + 1) * (0.55 + diff / 10) * 1000) / 1000;
    return { score, diff, cefr };
  }

  function syncChapterDropdown() {
    if (novelChapters.length >= 2) {
      novelChapterWrap.classList.remove('hidden');
      novelChapterSelect.innerHTML = `<option value="-1">全书 (${novelChapters.length} 章)</option>` +
        novelChapters.map((c, i) => `<option value="${i}">${escapeHtml(c.title.slice(0, 36))}</option>`).join('');
      novelChapterSelect.value = String(novelActiveChapter);
    } else {
      novelChapterWrap.classList.add('hidden');
      novelActiveChapter = -1;
    }
  }

  function analyzeNovel(autoDetectChapters = false) {
    const raw = novelTextarea.value.trim();
    if (!raw) {
      novelEntries = [];
      novelChapters = [];
      syncChapterDropdown();
      renderNovelTable();
      return;
    }
    if (autoDetectChapters) {
      novelChapters = splitChaptersFromText(raw);
      novelActiveChapter = -1;
      syncChapterDropdown();
    }

    const targetText = (novelActiveChapter >= 0 && novelChapters[novelActiveChapter])
      ? novelChapters[novelActiveChapter].text
      : raw;

    const filterSet = novelLevel === 'b1' ? TIER1 : novelLevel === 'c1' ? TIER2_ALL : B2_FILTER;
    const minFreq = Number(novelMinFreq.value);
    const filterProper = novelFilterProper.checked;
    const sents = splitSentences(targetText);
    const wordRe = /[A-Za-z]+(?:['’-][A-Za-z]+)*/g;
    const romanRe = /^[ivxlcdm]+$/;

    const midCap = new Map(), midLow = new Map(), startCap = new Map();
    const counts = new Map(), forms = new Map(), sentMap = new Map();
    const inc = (m, k) => m.set(k, (m.get(k) || 0) + 1);

    for (const sent of sents) {
      let m, idx = 0;
      wordRe.lastIndex = 0;
      while ((m = wordRe.exec(sent)) !== null) {
        let w = m[0].replace(/’/g, "'");
        idx++;
        if (w.includes("'")) {
          if (w.toLowerCase().endsWith("'s")) w = w.slice(0, -2);
          else continue;
        }
        if (w.includes('-') || w.length < 4 || !/^[A-Za-z]+$/.test(w)) continue;
        const low = w.toLowerCase();
        if (EXTRA_STOP.has(low) || romanRe.test(low)) continue;
        const isCap = w[0] >= 'A' && w[0] <= 'Z' && w !== w.toUpperCase();
        const atStart = idx === 1 || /["“'‘:—-]$/.test(sent.slice(0, m.index).trimEnd());
        if (atStart) inc(isCap ? startCap : midLow, low);
        else inc(isCap ? midCap : midLow, low);

        const lemma = lemmatize(low);
        if (lemma.length < 4 || EXTRA_STOP.has(lemma)) continue;
        inc(counts, lemma);
        if (!forms.has(lemma)) forms.set(lemma, new Map());
        inc(forms.get(lemma), low);
        if (!sentMap.has(lemma)) sentMap.set(lemma, []);
        const pool = sentMap.get(lemma);
        if (pool.length < 8 && sent.length >= 24 && sent.length <= 280) {
          pool.push({ dist: Math.abs(sent.length - 95), sent, surface: w });
        }
      }
    }

    const proper = new Set();
    if (filterProper) {
      for (const low of new Set([...midCap.keys(), ...midLow.keys(), ...startCap.keys()])) {
        const mc = midCap.get(low) || 0, ml = midLow.get(low) || 0, sc = startCap.get(low) || 0;
        if (mc >= 1 && ml === 0) proper.add(low);
        else if (mc >= 2 && mc / (mc + ml) >= 0.72) proper.add(low);
        else if (sc >= 2 && ml === 0 && mc === 0 && !TIER2_ALL.has(low) && !LITERARY_B2.has(low)) proper.add(low);
      }
    }

    const out = [];
    for (const [lemma, cnt] of counts.entries()) {
      if (cnt < minFreq || isBasicDerivative(lemma, filterSet)) continue;
      const fmap = forms.get(lemma);
      if (filterProper) {
        let pn = 0;
        for (const [f, c] of fmap.entries()) if (proper.has(f)) pn += c;
        if (pn / cnt >= 0.65) continue;
      }
      const { score, diff, cefr } = scoreWord(lemma, cnt);
      const examples = [];
      const seen = new Set();
      for (const item of (sentMap.get(lemma) || []).slice().sort((a, b) => a.dist - b.dist)) {
        if (seen.has(item.sent)) continue;
        seen.add(item.sent);
        examples.push({ sent: item.sent, surface: item.surface });
        if (examples.length >= 3) break;
      }
      out.push({ lemma, count: cnt, level: cefr, difficulty: diff, score, examples });
    }
    out.sort((a, b) => b.score - a.score || b.count - a.count || a.lemma.localeCompare(b.lemma));
    novelEntries = out;
    novelExpanded.clear();
    const scopeName = novelActiveChapter >= 0 ? novelChapters[novelActiveChapter].title : '全书';
    novelStatus.textContent = `${scopeName} · 命中 ${out.length} 个高频难词（已过滤 ${proper.size} 个人名/地名）`;
    novelSendSpeakingBtn.classList.toggle('hidden', out.length === 0);
    if (out.length > 0) STORE.markPillar('novel', true);
    renderNovelTable();
  }

  function renderNovelTable() {
    const q = novelSearch.value.trim().toLowerCase();
    const list = novelEntries.filter(e => !q || e.lemma.includes(q) || e.examples.some(ex => ex.sent.toLowerCase().includes(q)));
    const has = list.length > 0;
    novelEmpty.classList.toggle('hidden', has);
    novelTableWrap.classList.toggle('hidden', !has);
    if (!has) { novelTbody.innerHTML = ''; return; }

    novelTbody.innerHTML = list.slice(0, 180).map((e, i) => {
      const exp = novelExpanded.has(e.lemma);
      const saved = STORE.hasPhrase(e.lemma);
      const exPreview = e.examples[0] ? highlightWord(e.examples[0].sent, e.examples[0].surface) : '—';

      let detailHtml = '';
      if (exp) {
        const info = STORE.getZhInfo(e.lemma);
        const loading = novelLoading.has(e.lemma);
        const zhHtml = loading
          ? '<div class="card-sub">正在查询中文翻译与音标...</div>'
          : info?.zh
            ? `<div style="font-size:14px;font-weight:700;">${escapeHtml(info.zh)}</div>${info.en ? `<div class="card-sub">${escapeHtml(info.en)}</div>` : ''}`
            : `<div class="card-sub">离线未收录，可手动填写释义：</div>
               <div style="display:flex;gap:6px;margin-top:4px;">
                 <input type="text" class="input" style="padding:4px 8px;font-size:12px;max-width:260px;" data-n-zh-input="${escapeHtml(e.lemma)}" placeholder="输入中文释义..." />
                 <button type="button" class="btn btn-sm btn-surface" data-n-zh-save="${escapeHtml(e.lemma)}">保存</button>
               </div>`;

        detailHtml = `
          <tr class="detail-row">
            <td colspan="6">
              <div class="detail-box">
                <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;">
                  <div style="display:flex;align-items:center;gap:8px;">
                    <strong style="color:var(--primary);font-size:15px;">${escapeHtml(e.lemma)}</strong>
                    ${info?.phonetic ? `<span class="card-sub" style="font-family:ui-monospace,monospace;">${escapeHtml(info.phonetic)}</span>` : ''}
                    <button type="button" class="btn btn-sm btn-surface" data-speak="${escapeHtml(e.lemma)}">🔊 朗读</button>
                  </div>
                  <div style="display:flex;gap:8px;align-items:center;font-size:11px;">
                    ${info?.source ? `<span class="pill">${escapeHtml(info.source)}</span>` : ''}
                    <a href="https://dict.youdao.com/result?word=${encodeURIComponent(e.lemma)}&lang=en" target="_blank" rel="noopener noreferrer" style="color:var(--muted);">有道</a>
                    <a href="https://dictionary.cambridge.org/dictionary/english-chinese-simplified/${encodeURIComponent(e.lemma)}" target="_blank" rel="noopener noreferrer" style="color:var(--muted);">剑桥</a>
                  </div>
                </div>
                ${zhHtml}
                <div style="border-top:1px dashed var(--border);padding-top:6px;display:flex;flex-direction:column;gap:4px;font-size:12px;">
                  ${e.examples.map((ex, idx) => `<div>${idx + 1}. ${highlightWord(ex.sent, ex.surface)}</div>`).join('')}
                </div>
              </div>
            </td>
          </tr>
        `;
      }

      return `
        <tr class="word-row ${exp ? 'expanded' : ''}" data-nword="${escapeHtml(e.lemma)}">
          <td style="color:var(--muted);font-family:ui-monospace,monospace;">${i + 1}</td>
          <td><strong>${escapeHtml(e.lemma)}</strong> <span style="font-size:10px;color:var(--muted);">${exp ? '▴' : '▾'}</span></td>
          <td style="font-family:ui-monospace,monospace;font-weight:600;">${e.count} 次</td>
          <td><span class="badge badge-${e.level.toLowerCase()}">${e.level}</span></td>
          <td>${exPreview}</td>
          <td>
            <button type="button" class="btn btn-sm ${saved ? 'btn-success' : 'btn-surface'}" data-add-pb="${escapeHtml(e.lemma)}">
              ${saved ? '✓ 已收录' : '+ 活词库'}
            </button>
          </td>
        </tr>
        ${detailHtml}
      `;
    }).join('');
  }

  async function handleNovelFile(file) {
    if (!file) return;
    novelTitle = file.name.replace(/\.[^.]+$/, '');
    const badge = document.getElementById('novel-file-badge');
    badge.textContent = `${file.name} (${(file.size / 1024).toFixed(1)} KB)`;
    badge.classList.remove('hidden');
    novelStatus.textContent = '正在解析电子书...';
    try {
      const ext = file.name.split('.').pop().toLowerCase();
      if (ext === 'epub') {
        const res = await parseEpubWithChapters(await file.arrayBuffer());
        novelTextarea.value = res.fullText;
        novelChapters = res.chapters;
        novelActiveChapter = -1;
        syncChapterDropdown();
        analyzeNovel(false);
      } else {
        const txt = await file.text();
        novelTextarea.value = (ext === 'html' || ext === 'htm') ? htmlToPlainText(txt) : txt;
        analyzeNovel(true);
      }
      showToast(`已载入《${novelTitle}》`);
    } catch (err) {
      novelStatus.textContent = `解析失败：${err.message}`;
      showToast(`解析失败：${err.message}`);
    }
  }

  const novelDrop = document.getElementById('novel-dropzone');
  const novelFileIn = document.getElementById('novel-file-input');
  novelDrop.addEventListener('click', () => novelFileIn.click());
  novelFileIn.addEventListener('change', e => handleNovelFile(e.target.files[0]));
  novelDrop.addEventListener('dragover', e => { e.preventDefault(); novelDrop.classList.add('drag-over'); });
  novelDrop.addEventListener('dragleave', () => novelDrop.classList.remove('drag-over'));
  novelDrop.addEventListener('drop', e => {
    e.preventDefault();
    novelDrop.classList.remove('drag-over');
    if (e.dataTransfer.files[0]) handleNovelFile(e.dataTransfer.files[0]);
  });

  document.getElementById('novel-sample-btn').addEventListener('click', () => {
    novelTitle = 'Shadows Over the Bay (示例小说)';
    novelTextarea.value = DATA.SAMPLE_NOVEL;
    novelMinFreq.value = '1';
    novelMinFreqVal.textContent = '≥ 1';
    analyzeNovel(true);
    showToast('已加载 2 章节示例小说，可在下方切换单章扫雷');
  });

  document.getElementById('novel-clear-btn').addEventListener('click', () => {
    novelTextarea.value = '';
    document.getElementById('novel-file-badge').classList.add('hidden');
    analyzeNovel(true);
    novelStatus.textContent = '就绪';
  });

  document.getElementById('novel-analyze-btn').addEventListener('click', () => analyzeNovel(true));
  novelChapterSelect.addEventListener('change', () => {
    novelActiveChapter = Number(novelChapterSelect.value);
    analyzeNovel(false);
  });
  document.querySelectorAll('[data-nlevel]').forEach(btn => {
    btn.addEventListener('click', () => {
      novelLevel = btn.dataset.nlevel;
      document.querySelectorAll('[data-nlevel]').forEach(b => b.classList.toggle('active', b.dataset.nlevel === novelLevel));
      if (novelTextarea.value.trim()) analyzeNovel(false);
    });
  });
  novelMinFreq.addEventListener('input', () => {
    novelMinFreqVal.textContent = `≥ ${novelMinFreq.value}`;
    if (novelTextarea.value.trim()) analyzeNovel(false);
  });
  novelFilterProper.addEventListener('change', () => { if (novelTextarea.value.trim()) analyzeNovel(false); });
  novelSearch.addEventListener('input', renderNovelTable);

  novelTbody.addEventListener('click', async e => {
    const addBtn = e.target.closest('button[data-add-pb]');
    if (addBtn) {
      e.stopPropagation();
      const w = addBtn.dataset.addPb;
      const entry = novelEntries.find(x => x.lemma === w);
      const info = STORE.getZhInfo(w);
      STORE.addPhrase({
        word: w,
        zh: info?.zh || '',
        source: 'novel',
        context: entry?.examples[0]?.sent || ''
      });
      showToast(`已加入活词库：${w}`);
      renderNovelTable();
      return;
    }
    const spk = e.target.closest('button[data-speak]');
    if (spk) { e.stopPropagation(); STORE.speak(spk.dataset.speak); return; }

    const saveZhBtn = e.target.closest('button[data-n-zh-save]');
    if (saveZhBtn) {
      e.stopPropagation();
      const w = saveZhBtn.dataset.nZhSave;
      const inp = novelTbody.querySelector(`input[data-n-zh-input="${CSS.escape(w)}"]`);
      if (inp && inp.value.trim()) {
        STORE.updatePhraseZh(w, inp.value.trim());
        renderNovelTable();
        showToast(`已保存 ${w} 释义`);
      }
      return;
    }

    if (e.target.closest('tr.detail-row')) return;
    const row = e.target.closest('tr.word-row');
    if (!row) return;
    const w = row.dataset.nword;
    if (novelExpanded.has(w)) {
      novelExpanded.delete(w);
      renderNovelTable();
    } else {
      novelExpanded.add(w);
      renderNovelTable();
      if (!STORE.getZhInfo(w)) {
        novelLoading.add(w);
        renderNovelTable();
        await STORE.lookupWord(w);
        novelLoading.delete(w);
        renderNovelTable();
      }
    }
  });

  novelSendSpeakingBtn.addEventListener('click', () => {
    const top = novelEntries.slice(0, 4).map(e => e.lemma);
    if (!top.length) return;
    top.forEach(w => {
      const entry = novelEntries.find(x => x.lemma === w);
      STORE.addPhrase({ word: w, zh: STORE.getZhInfo(w)?.zh || '', source: 'novel', context: entry?.examples[0]?.sent || '' });
    });
    speakingTargets = top;
    speakingHits.clear();
    selectScenario('novel-retell', `《${novelTitle}》`);
    switchTab('speaking');
    showToast(`已将本章 ${top.length} 个高频难词带入 AI 口语任务！`);
  });

  /* ==================== TAB 3: PODCAST STUDIO (YOUTUBE-FIRST) ==================== */
  let podMode = 'none'; // 'youtube' | 'audio' | 'tts' | 'none'
  let podCues = []; // [{ time, sec, endSec, text }]
  let podTitle = '';
  let podVideoId = '';
  let podActiveIdx = -1;
  let podRate = 1.0;
  let podRevealed = new Set();
  let abPointA = null;
  let abPointB = null;
  let ytPlayer = null;
  let ytReady = false;
  let ytApiPromise = null;
  let podPollTimer = null;
  let mediaRecorder = null;
  let recChunks = [];
  let isRecording = false;
  let ttsLoopTimer = null;

  const ytUrlInput = document.getElementById('yt-url-input');
  const ytPlayerWrap = document.getElementById('yt-player-wrap');
  const ytAudioOnlyBtn = document.getElementById('yt-audio-only-btn');
  const podTransportBar = document.getElementById('pod-transport-bar');
  const podAbBar = document.getElementById('pod-ab-bar');
  const podClock = document.getElementById('pod-clock');
  const abStatus = document.getElementById('ab-status');
  const abClearBtn = document.getElementById('ab-clear');
  const ytHistoryWrap = document.getElementById('yt-history-wrap');
  const ytHistoryList = document.getElementById('yt-history-list');
  const podAudio = document.getElementById('pod-audio');
  const podTtsNote = document.getElementById('pod-tts-note');
  const podTitleBar = document.getElementById('pod-title-bar');
  const podList = document.getElementById('pod-transcript-list');
  const podCueCount = document.getElementById('pod-cue-count');
  const podLoopCb = document.getElementById('pod-loop-cb');
  const podBlindCb = document.getElementById('pod-blind-cb');
  const shadowTargetText = document.getElementById('shadow-target-text');
  const shadowRecBtn = document.getElementById('shadow-rec-btn');
  const shadowReplayBtn = document.getElementById('shadow-replay-orig-btn');
  const shadowStatus = document.getElementById('shadow-status');
  const shadowAudio = document.getElementById('shadow-audio');
  const podToSpeakingBtn = document.getElementById('pod-to-speaking-btn');

  function formatSec(sec) {
    if (sec == null || Number.isNaN(sec) || sec < 0) return '00:00';
    const total = Math.floor(sec);
    const h = Math.floor(total / 3600);
    const m = Math.floor((total % 3600) / 60);
    const s = total % 60;
    const mm = String(m).padStart(2, '0');
    const ss = String(s).padStart(2, '0');
    return h > 0 ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
  }

  function extractYoutubeId(input) {
    const raw = (input || '').trim();
    if (!raw) return null;
    if (/^[A-Za-z0-9_-]{11}$/.test(raw)) return raw;
    try {
      const u = new URL(raw.startsWith('http') ? raw : `https://${raw}`);
      const host = u.hostname.replace(/^www\./, '');
      if (host === 'youtu.be') {
        const id = u.pathname.split('/').filter(Boolean)[0];
        return id && /^[A-Za-z0-9_-]{11}$/.test(id) ? id : null;
      }
      if (host.endsWith('youtube.com')) {
        const v = u.searchParams.get('v');
        if (v && /^[A-Za-z0-9_-]{11}$/.test(v)) return v;
        const parts = u.pathname.split('/').filter(Boolean);
        if (parts.length >= 2 && ['embed', 'shorts', 'live', 'v'].includes(parts[0]) && /^[A-Za-z0-9_-]{11}$/.test(parts[1])) {
          return parts[1];
        }
      }
    } catch (_) {}
    const m = raw.match(/(?:v=|youtu\.be\/|\/embed\/|\/shorts\/|\/live\/)([A-Za-z0-9_-]{11})/);
    return m ? m[1] : null;
  }

  function parseTimecode(tc) {
    const parts = tc.replace(',', '.').split(':').map(Number);
    if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
    if (parts.length === 2) return parts[0] * 60 + parts[1];
    return 0;
  }

  function parseSubtitlesOrText(raw) {
    const clean = raw.replace(/\r\n?/g, '\n').trim();
    if (!clean) return [];

    // 1. Standard SRT / VTT format
    const blocks = clean.split(/\n{2,}/);
    const srtCues = [];
    const tcRe = /(\d{1,2}:\d{2}(?::\d{2})?[.,]\d{3})\s*-->\s*(\d{1,2}:\d{2}(?::\d{2})?[.,]\d{3})/;
    for (const blk of blocks) {
      const m = blk.match(tcRe);
      if (m) {
        const lines = blk.split('\n').filter(l => l.trim() && !/^\d+$/.test(l.trim()) && !tcRe.test(l) && !l.startsWith('WEBVTT'));
        const text = lines.join(' ').replace(/<[^>]+>/g, '').trim();
        if (text) srtCues.push({ time: m[1].slice(0, 8), sec: parseTimecode(m[1]), endSec: parseTimecode(m[2]), text });
      }
    }
    if (srtCues.length > 0) return srtCues;

    // 2. YouTube native "Show transcript" copy-paste format:
    //    Format A: timestamp on its own line ("0:05" or "1:02:15"), text on next line(s)
    //    Format B: inline timestamp ("0:05 Welcome back everyone")
    const lines = clean.split('\n').map(l => l.trim()).filter(Boolean);
    const standaloneTsRe = /^(\d{1,2}:\d{2}(?::\d{2})?)$/;
    const inlineTsRe = /^(\d{1,2}:\d{2}(?::\d{2})?)\s+(.+)$/;
    const ytCues = [];
    let pendingTs = null;
    let pendingBuf = [];

    const flushPending = () => {
      if (pendingTs && pendingBuf.length > 0) {
        ytCues.push({ time: pendingTs, sec: parseTimecode(pendingTs), endSec: null, text: pendingBuf.join(' ').trim() });
      }
      pendingTs = null;
      pendingBuf = [];
    };

    for (const line of lines) {
      const sm = line.match(standaloneTsRe);
      if (sm) {
        flushPending();
        pendingTs = sm[1];
        continue;
      }
      const im = line.match(inlineTsRe);
      if (im) {
        flushPending();
        ytCues.push({ time: im[1], sec: parseTimecode(im[1]), endSec: null, text: im[2].trim() });
        continue;
      }
      if (pendingTs) pendingBuf.push(line);
    }
    flushPending();

    if (ytCues.length >= 2) {
      for (let i = 0; i < ytCues.length; i++) {
        ytCues[i].endSec = i + 1 < ytCues.length ? ytCues[i + 1].sec : ytCues[i].sec + 8;
      }
      return ytCues;
    }

    // 3. Plain English transcript fallback
    return splitSentences(clean).map((s, i) => ({ time: `#${i + 1}`, sec: null, endSec: null, text: s }));
  }

  function ensureYoutubeApi() {
    if (window.YT && window.YT.Player) return Promise.resolve(window.YT);
    if (ytApiPromise) return ytApiPromise;
    ytApiPromise = new Promise((resolve, reject) => {
      const prev = window.onYouTubeIframeAPIReady;
      const timer = setTimeout(() => reject(new Error('YouTube API 加载超时')), 8000);
      window.onYouTubeIframeAPIReady = () => {
        clearTimeout(timer);
        if (typeof prev === 'function') prev();
        resolve(window.YT);
      };
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      tag.onerror = () => { clearTimeout(timer); reject(new Error('无法加载 YouTube API')); };
      document.head.appendChild(tag);
    });
    return ytApiPromise;
  }

  function saveCurrentYoutubeToHistory() {
    if (!podVideoId) return;
    const list = STORE.state.podcastHistory || [];
    const filtered = list.filter(item => item.id !== podVideoId);
    filtered.unshift({
      id: podVideoId,
      title: podTitle || `YouTube (${podVideoId})`,
      cues: podCues.slice(0, 400),
      updatedAt: Date.now()
    });
    STORE.state.podcastHistory = filtered.slice(0, 8);
    STORE.save();
    renderYoutubeHistory();
  }

  function renderYoutubeHistory() {
    const list = STORE.state.podcastHistory || [];
    ytHistoryWrap.classList.toggle('hidden', list.length === 0);
    ytHistoryList.innerHTML = list.map(ep => `
      <button type="button" class="btn btn-sm btn-surface" data-yt-hist="${escapeHtml(ep.id)}" title="${escapeHtml(ep.title)}">
        ▶ ${escapeHtml(ep.title.slice(0, 22))}${ep.cues?.length ? ` (${ep.cues.length}句)` : ''}
      </button>
    `).join('');
  }

  function getMediaCurrentTime() {
    if (podMode === 'youtube' && ytPlayer && ytReady && typeof ytPlayer.getCurrentTime === 'function') {
      return ytPlayer.getCurrentTime() || 0;
    }
    if (podMode === 'audio') return podAudio.currentTime || 0;
    return 0;
  }

  function seekMediaTo(sec, autoPlay = true) {
    const target = Math.max(0, sec);
    if (podMode === 'youtube' && ytPlayer && ytReady && typeof ytPlayer.seekTo === 'function') {
      ytPlayer.seekTo(target, true);
      if (autoPlay && typeof ytPlayer.playVideo === 'function') ytPlayer.playVideo();
    } else if (podMode === 'audio') {
      podAudio.currentTime = target;
      if (autoPlay) podAudio.play().catch(() => {});
    }
  }

  function updateAbUi() {
    if (abPointA == null && abPointB == null) {
      abStatus.textContent = '未设置';
      abClearBtn.classList.add('hidden');
    } else if (abPointA != null && abPointB == null) {
      abStatus.textContent = `A = ${formatSec(abPointA)}（再点「设为 B 点」开始循环）`;
      abClearBtn.classList.remove('hidden');
    } else {
      abStatus.textContent = `循环中 ${formatSec(abPointA)} → ${formatSec(abPointB)}`;
      abClearBtn.classList.remove('hidden');
    }
  }

  function startMediaPolling() {
    clearInterval(podPollTimer);
    podPollTimer = setInterval(() => {
      if (podMode !== 'youtube' && podMode !== 'audio') return;
      const t = getMediaCurrentTime();
      podClock.textContent = formatSec(t);

      // 1. Custom A-B segment loop (works even without transcript!)
      if (abPointA != null && abPointB != null && abPointB > abPointA + 0.4) {
        if (t >= abPointB || t < abPointA - 0.5) {
          seekMediaTo(abPointA, true);
          return;
        }
      }

      // 2. Single-cue loop if checked
      if (podLoopCb.checked && podActiveIdx >= 0 && podCues[podActiveIdx]) {
        const cur = podCues[podActiveIdx];
        const next = podCues[podActiveIdx + 1];
        const end = cur.endSec || (next ? next.sec : null);
        if (cur.sec != null && end && t >= end) {
          seekMediaTo(cur.sec, true);
          return;
        }
      }

      // 3. Auto-highlight currently spoken cue when transcript has timestamps
      if (!podLoopCb.checked && podCues.length > 0 && podCues[0].sec != null) {
        let found = -1;
        for (let i = 0; i < podCues.length; i++) {
          if (podCues[i].sec != null && podCues[i].sec <= t + 0.2) found = i;
          else if (podCues[i].sec != null && podCues[i].sec > t + 0.2) break;
        }
        if (found !== -1 && found !== podActiveIdx) {
          podActiveIdx = found;
          shadowTargetText.textContent = `当前跟读句：${podCues[found].text}`;
          shadowReplayBtn.disabled = false;
          renderPodcastTranscript();
        }
      }
    }, 260);
  }

  const ytErrorBar = document.getElementById('yt-error-bar');
  const ytErrorMsg = document.getElementById('yt-error-msg');
  const ytSwitchHostBtn = document.getElementById('yt-switch-host-btn');
  const ytOpenExternal = document.getElementById('yt-open-external');
  const ytQuickLinks = document.getElementById('yt-quick-links');
  const ytHostLabel = document.getElementById('yt-host-label');
  const ytToggleLineBtn = document.getElementById('yt-toggle-line-btn');
  const ytDirectLink = document.getElementById('yt-direct-link');
  let ytUseNoCookie = false;
  let ytAutoRetriedForId = '';

  function hideYtError() {
    if (ytErrorBar) ytErrorBar.classList.add('hidden');
  }

  function updateYtQuickBar(videoId) {
    if (!ytQuickLinks) return;
    if (!videoId) {
      ytQuickLinks.classList.add('hidden');
      return;
    }
    ytQuickLinks.classList.remove('hidden');
    const url = `https://www.youtube.com/watch?v=${encodeURIComponent(videoId)}`;
    if (ytDirectLink) ytDirectLink.href = url;
    if (ytOpenExternal) ytOpenExternal.href = url;
    if (ytHostLabel) ytHostLabel.textContent = ytUseNoCookie ? '线路：无 Cookie 备用' : '线路：YouTube 标准';
    if (ytToggleLineBtn) ytToggleLineBtn.textContent = ytUseNoCookie ? '🔄 切回标准线路' : '🔄 换备用线路';
  }

  function showYtError(msg, videoId) {
    if (!ytErrorBar) return;
    ytErrorMsg.textContent = msg;
    updateYtQuickBar(videoId);
    if (ytSwitchHostBtn) {
      ytSwitchHostBtn.textContent = ytUseNoCookie ? '🔄 切回标准 YouTube 线路重试' : '🔄 切换无 Cookie 线路重试';
    }
    ytErrorBar.classList.remove('hidden');
  }

  function buildYoutubeEmbedUrl(videoId, useNoCookie = false) {
    const host = useNoCookie ? 'https://www.youtube-nocookie.com' : 'https://www.youtube.com';
    const params = new URLSearchParams({
      enablejsapi: '1',
      rel: '0',
      playsinline: '1'
    });
    if (window.location && /^https?:$/i.test(window.location.protocol)) {
      params.set('origin', window.location.origin);
      params.set('widget_referrer', window.location.href);
    }
    return `${host}/embed/${encodeURIComponent(videoId)}?${params.toString()}`;
  }

  function createYoutubeIframe(videoId, useNoCookie = false) {
    const iframe = document.createElement('iframe');
    iframe.id = 'yt-player-iframe';
    iframe.title = 'YouTube Podcast Player';
    // CRITICAL for YouTube Error 153: set referrerpolicy BEFORE assigning src so the initial request sends Referer!
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    iframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
    iframe.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share');
    iframe.setAttribute('allowfullscreen', '');
    iframe.setAttribute('frameborder', '0');
    iframe.src = buildYoutubeEmbedUrl(videoId, useNoCookie);
    return iframe;
  }

  async function mountYoutubePlayer(videoId, forceRecreate = false) {
    hideYtError();
    updateYtQuickBar(videoId);

    if (!forceRecreate && ytPlayer && ytReady && typeof ytPlayer.loadVideoById === 'function') {
      try {
        ytPlayer.loadVideoById(videoId);
        ytPlayer.setPlaybackRate(podRate);
        return;
      } catch (_) {}
    }

    if (ytPlayer && typeof ytPlayer.destroy === 'function') {
      try { ytPlayer.destroy(); } catch (_) {}
    }
    ytPlayer = null;
    ytReady = false;

    const iframe = createYoutubeIframe(videoId, ytUseNoCookie);
    ytPlayerWrap.innerHTML = '';
    ytPlayerWrap.appendChild(iframe);

    try {
      const YT = await ensureYoutubeApi();
      ytPlayer = new YT.Player(iframe, {
        events: {
          onReady: ev => {
            ytReady = true;
            hideYtError();
            try {
              ev.target.setPlaybackRate(podRate);
              const data = ev.target.getVideoData && ev.target.getVideoData();
              if (data && data.title) {
                podTitle = data.title;
                podTitleBar.textContent = `📺 ${podTitle}`;
                saveCurrentYoutubeToHistory();
              }
            } catch (_) {}
          },
          onStateChange: ev => {
            if (ev.data === YT.PlayerState.PLAYING) {
              hideYtError();
              try {
                const data = ev.target.getVideoData && ev.target.getVideoData();
                if (data && data.title && podTitle !== data.title) {
                  podTitle = data.title;
                  podTitleBar.textContent = `📺 ${podTitle}`;
                  saveCurrentYoutubeToHistory();
                }
              } catch (_) {}
            }
          },
          onError: ev => {
            const code = ev && ev.data;
            if (code === 153 && ytAutoRetriedForId !== videoId) {
              ytAutoRetriedForId = videoId;
              ytUseNoCookie = !ytUseNoCookie;
              showToast('检测到 153 播放限制，已自动切换备用线路重试...');
              mountYoutubePlayer(videoId, true);
              return;
            }
            if (code === 101 || code === 150) {
              showYtError(
                '该视频作者禁止在第三方网页内嵌播放（错误 ' + code + '）。可点下方直接去 YouTube 播放，本页仍可配合字幕精读与收藏生词！',
                videoId
              );
            } else if (code === 153) {
              showYtError(
                'YouTube 播放器配置报错（153）：通常是因为当前浏览器/微信内置浏览器或去广告插件屏蔽了 Referer 来源头。请点「切换线路重试」，或改用 Chrome / Safari 直接打开本网站。',
                videoId
              );
            } else {
              showYtError(
                `YouTube 暂时无法加载此视频（错误码 ${code || '未知'}），可切换线路或直接去 YouTube 打开。`,
                videoId
              );
            }
          }
        }
      });
    } catch (_) {
      // Iframe is already mounted with proper referrerpolicy; leave it usable even if YT JS API script failed
      ytReady = false;
    }
  }

  function switchYoutubeLine() {
    if (!podVideoId) return;
    ytUseNoCookie = !ytUseNoCookie;
    showToast(ytUseNoCookie ? '已切换无 Cookie 备用线路重新加载...' : '已切回标准 YouTube 线路重新加载...');
    mountYoutubePlayer(podVideoId, true);
  }

  if (ytSwitchHostBtn) ytSwitchHostBtn.addEventListener('click', switchYoutubeLine);
  if (ytToggleLineBtn) ytToggleLineBtn.addEventListener('click', switchYoutubeLine);

  async function loadYoutubeVideo(videoId, restoredTitle = '', restoredCues = null) {
    podMode = 'youtube';
    podVideoId = videoId;
    ytAutoRetriedForId = '';
    abPointA = null;
    abPointB = null;
    updateAbUi();

    podAudio.pause();
    podAudio.classList.add('hidden');
    podTtsNote.classList.add('hidden');
    ytPlayerWrap.classList.remove('hidden');
    podTransportBar.classList.remove('hidden');
    podAbBar.classList.remove('hidden');
    ytAudioOnlyBtn.classList.remove('hidden');

    podTitle = restoredTitle || `YouTube 播客 (${videoId})`;
    podTitleBar.textContent = `📺 ${podTitle}`;
    if (Array.isArray(restoredCues)) {
      podCues = restoredCues;
      podActiveIdx = podCues.length ? 0 : -1;
      podRevealed.clear();
      renderPodcastTranscript();
    }
    podToSpeakingBtn.disabled = false;
    shadowReplayBtn.disabled = false;
    STORE.markPillar('podcast', true);
    saveCurrentYoutubeToHistory();
    startMediaPolling();

    await mountYoutubePlayer(videoId, false);
  }

  function renderPodcastTranscript() {
    podCueCount.textContent = `${podCues.length} 句`;
    podToSpeakingBtn.disabled = podCues.length === 0 && !podVideoId;
    if (!podCues.length) {
      podList.innerHTML = '<div style="padding:40px 12px;text-align:center;" class="card-sub">粘贴 YouTube 播客链接即可直接播放 + 变速 + 区间 A-B 循环；粘贴 YouTube 转录稿后可点击任意句子秒跳对应时间点！</div>';
      return;
    }
    const blind = podBlindCb.checked;
    podList.innerHTML = podCues.map((c, idx) => {
      const isAct = idx === podActiveIdx;
      const isBlurred = blind && !podRevealed.has(idx);
      return `
        <div class="cue-row ${isAct ? 'active' : ''}" data-cue-idx="${idx}">
          <div class="cue-top">
            <span style="font-family:ui-monospace,monospace;">${escapeHtml(c.time || `#${idx + 1}`)}</span>
            <div style="display:flex;gap:6px;">
              <button type="button" class="btn btn-sm btn-surface" data-play-cue="${idx}">▶ 播此句</button>
              <button type="button" class="btn btn-sm btn-surface" data-save-cue="${idx}" title="可先用鼠标选中句中短语再点收藏">+ 收藏表达</button>
            </div>
          </div>
          <div class="cue-text ${isBlurred ? 'blurred' : ''}" data-reveal-cue="${idx}" title="${isBlurred ? '点击刮开查看原文' : ''}">${escapeHtml(c.text)}</div>
        </div>
      `;
    }).join('');
  }

  function playPodcastCue(idx) {
    if (idx < 0 || idx >= podCues.length) return;
    clearTimeout(ttsLoopTimer);
    podActiveIdx = idx;
    const cue = podCues[idx];
    shadowTargetText.textContent = `当前跟读句：${cue.text}`;
    shadowReplayBtn.disabled = false;
    STORE.markPillar('podcast', true);
    renderPodcastTranscript();

    if (podMode === 'youtube' && cue.sec !== null) {
      seekMediaTo(cue.sec, true);
    } else if (podMode === 'audio' && podAudio.src) {
      if (cue.sec !== null && !Number.isNaN(cue.sec)) podAudio.currentTime = cue.sec;
      podAudio.playbackRate = podRate;
      podAudio.play().catch(() => {});
    } else if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(cue.text);
      u.lang = 'en-US';
      u.rate = podRate;
      u.onend = () => {
        if (podLoopCb.checked && podActiveIdx === idx && activeTab === 'podcast') {
          ttsLoopTimer = setTimeout(() => playPodcastCue(idx), 450);
        }
      };
      window.speechSynthesis.speak(u);
    }
  }

  // YouTube URL form submit
  document.getElementById('yt-load-form').addEventListener('submit', e => {
    e.preventDefault();
    const id = extractYoutubeId(ytUrlInput.value);
    if (!id) {
      showToast('请输入有效的 YouTube 链接（支持 youtube.com / youtu.be / music.youtube.com）');
      return;
    }
    loadYoutubeVideo(id);
    showToast('已载入 YouTube 播客！可直接使用变速、-5s 倒带与区间 A-B 循环');
  });

  // Transport controls (-5s / play-pause / +5s / audio-only)
  document.getElementById('pod-back5-btn').addEventListener('click', () => {
    seekMediaTo(getMediaCurrentTime() - 5, true);
  });
  document.getElementById('pod-fwd5-btn').addEventListener('click', () => {
    seekMediaTo(getMediaCurrentTime() + 5, true);
  });
  document.getElementById('pod-playpause-btn').addEventListener('click', () => {
    if (podMode === 'youtube' && ytPlayer && ytReady) {
      const st = ytPlayer.getPlayerState ? ytPlayer.getPlayerState() : -1;
      if (st === 1) ytPlayer.pauseVideo();
      else ytPlayer.playVideo();
    } else if (podMode === 'audio') {
      if (podAudio.paused) podAudio.play().catch(() => {});
      else podAudio.pause();
    }
  });
  ytAudioOnlyBtn.addEventListener('click', () => {
    const compact = ytPlayerWrap.classList.toggle('audio-only');
    ytAudioOnlyBtn.textContent = compact ? '📺 展开画面' : '🎧 纯音频模式';
  });

  // Arbitrary A-B loop controls
  document.getElementById('ab-set-a').addEventListener('click', () => {
    abPointA = getMediaCurrentTime();
    if (abPointB != null && abPointB <= abPointA) abPointB = null;
    updateAbUi();
    showToast(`已设起点 A = ${formatSec(abPointA)}`);
  });
  document.getElementById('ab-set-b').addEventListener('click', () => {
    const now = getMediaCurrentTime();
    if (abPointA == null) abPointA = Math.max(0, now - 5);
    if (now <= abPointA + 0.5) {
      showToast('B 点时间需要大于 A 点');
      return;
    }
    abPointB = now;
    updateAbUi();
    seekMediaTo(abPointA, true);
    showToast(`开始循环 ${formatSec(abPointA)} → ${formatSec(abPointB)}`);
  });
  abClearBtn.addEventListener('click', () => {
    abPointA = null;
    abPointB = null;
    updateAbUi();
  });

  ytHistoryList.addEventListener('click', e => {
    const btn = e.target.closest('button[data-yt-hist]');
    if (!btn) return;
    const ep = (STORE.state.podcastHistory || []).find(x => x.id === btn.dataset.ytHist);
    if (!ep) return;
    ytUrlInput.value = `https://www.youtube.com/watch?v=${ep.id}`;
    loadYoutubeVideo(ep.id, ep.title, ep.cues || []);
    showToast(`已恢复：${ep.title}`);
  });

  document.getElementById('pod-demo-btn').addEventListener('click', () => {
    podMode = 'tts';
    podVideoId = '';
    clearInterval(podPollTimer);
    hideYtError();
    updateYtQuickBar('');
    ytPlayerWrap.classList.add('hidden');
    podTransportBar.classList.add('hidden');
    podAbBar.classList.add('hidden');
    podAudio.classList.add('hidden');
    podTtsNote.classList.remove('hidden');
    podTitle = DATA.SAMPLE_PODCAST.title;
    podCues = DATA.SAMPLE_PODCAST.cues.map(c => ({ ...c }));
    podActiveIdx = 0;
    podRevealed.clear();
    podTitleBar.textContent = podTitle;
    shadowTargetText.textContent = `当前跟读句：${podCues[0].text}`;
    shadowReplayBtn.disabled = false;
    renderPodcastTranscript();
    showToast('已加载演示播客，试试「🙈 盲听遮罩」和单句循环！');
  });

  document.getElementById('pod-audio-input').addEventListener('change', e => {
    const f = e.target.files[0];
    if (!f) return;
    podMode = 'audio';
    podVideoId = '';
    hideYtError();
    updateYtQuickBar('');
    ytPlayerWrap.classList.add('hidden');
    ytAudioOnlyBtn.classList.add('hidden');
    podTransportBar.classList.remove('hidden');
    podAbBar.classList.remove('hidden');
    podAudio.src = URL.createObjectURL(f);
    podAudio.playbackRate = podRate;
    podAudio.classList.remove('hidden');
    podTtsNote.classList.add('hidden');
    podTitle = f.name.replace(/\.[^.]+$/, '');
    podTitleBar.textContent = `🎵 ${f.name}`;
    STORE.markPillar('podcast', true);
    startMediaPolling();
    showToast(`已导入音频：${f.name}`);
  });

  document.getElementById('pod-sub-input').addEventListener('change', async e => {
    const f = e.target.files[0];
    if (!f) return;
    const raw = await f.text();
    podCues = parseSubtitlesOrText(raw);
    podActiveIdx = podCues.length ? 0 : -1;
    podRevealed.clear();
    if (!podTitle) {
      podTitle = f.name.replace(/\.[^.]+$/, '');
      podTitleBar.textContent = `📄 ${podTitle}`;
    }
    if (podVideoId) saveCurrentYoutubeToHistory();
    renderPodcastTranscript();
    showToast(`已导入 ${podCues.length} 句播客字幕`);
  });

  document.getElementById('pod-parse-paste-btn').addEventListener('click', () => {
    const raw = document.getElementById('pod-paste-input').value.trim();
    if (!raw) return;
    podCues = parseSubtitlesOrText(raw);
    podActiveIdx = podCues.length ? 0 : -1;
    podRevealed.clear();
    if (podMode === 'none') {
      podMode = 'tts';
      podTtsNote.classList.remove('hidden');
    }
    if (!podTitle) {
      podTitle = '自定义播客文稿';
      podTitleBar.textContent = podTitle;
    }
    if (podVideoId) saveCurrentYoutubeToHistory();
    renderPodcastTranscript();
    const hasTs = podCues.some(c => c.sec !== null);
    showToast(hasTs ? `已解析 ${podCues.length} 句带时间戳转录稿，点哪句跳哪秒！` : `已切分为 ${podCues.length} 句可交互脚本`);
  });

  document.getElementById('pod-speed-bar').addEventListener('click', e => {
    const btn = e.target.closest('button[data-rate]');
    if (!btn) return;
    podRate = Number(btn.dataset.rate);
    podAudio.playbackRate = podRate;
    if (podMode === 'youtube' && ytPlayer && ytReady && typeof ytPlayer.setPlaybackRate === 'function') {
      ytPlayer.setPlaybackRate(podRate);
    }
    document.querySelectorAll('#pod-speed-bar .seg-btn').forEach(b => b.classList.toggle('active', b === btn));
  });

  podBlindCb.addEventListener('change', () => {
    podRevealed.clear();
    renderPodcastTranscript();
  });

  podList.addEventListener('click', async e => {
    const playBtn = e.target.closest('button[data-play-cue]');
    if (playBtn) { playPodcastCue(Number(playBtn.dataset.playCue)); return; }

    const saveBtn = e.target.closest('button[data-save-cue]');
    if (saveBtn) {
      const idx = Number(saveBtn.dataset.saveCue);
      const cue = podCues[idx];
      if (!cue) return;
      const sel = window.getSelection ? window.getSelection().toString().trim() : '';
      const chosen = (sel && sel.length >= 2 && sel.length <= 60) ? sel : cue.text.slice(0, 48);
      const zhInfo = chosen.includes(' ') ? await STORE.translateTextOnline(chosen) : await STORE.lookupWord(chosen);
      const zh = zhInfo ? (zhInfo.zh || zhInfo.text || '') : '';
      STORE.addPhrase({ word: chosen, zh, source: 'podcast', context: cue.text });
      showToast(`已收藏到活词库：${chosen}`);
      return;
    }

    const rev = e.target.closest('[data-reveal-cue]');
    if (rev && podBlindCb.checked) {
      podRevealed.add(Number(rev.dataset.revealCue));
      renderPodcastTranscript();
    }
  });

  shadowReplayBtn.addEventListener('click', () => {
    if (podActiveIdx >= 0 && podCues[podActiveIdx]) {
      playPodcastCue(podActiveIdx);
    } else if (abPointA != null) {
      seekMediaTo(abPointA, true);
    } else if (podMode === 'youtube' || podMode === 'audio') {
      seekMediaTo(getMediaCurrentTime() - 5, true);
    }
  });

  shadowRecBtn.addEventListener('click', async () => {
    if (isRecording && mediaRecorder) {
      mediaRecorder.stop();
      return;
    }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      showToast('当前浏览器环境不支持麦克风录音');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      recChunks = [];
      mediaRecorder = new MediaRecorder(stream);
      mediaRecorder.ondataavailable = ev => { if (ev.data.size > 0) recChunks.push(ev.data); };
      mediaRecorder.onstop = () => {
        isRecording = false;
        stream.getTracks().forEach(t => t.stop());
        const blob = new Blob(recChunks, { type: 'audio/webm' });
        shadowAudio.src = URL.createObjectURL(blob);
        shadowAudio.classList.remove('hidden');
        shadowRecBtn.innerHTML = '🔴 重新跟读录音';
        shadowStatus.textContent = '录音完成，可对比原句回放';
        STORE.markPillar('podcast', true);
      };
      mediaRecorder.start();
      isRecording = true;
      shadowRecBtn.innerHTML = '<span class="rec-dot"></span> 停止录音';
      shadowStatus.textContent = '正在录音...';
    } catch (_) {
      showToast('无法访问麦克风，请检查浏览器权限');
    }
  });

  podToSpeakingBtn.addEventListener('click', () => {
    const snippet = podCues.slice(0, 5).map(c => c.text).join(' ');
    selectScenario('podcast-debrief', `播客《${podTitle || 'YouTube 播客'}》`, snippet);
    switchTab('speaking');
    showToast('已带着这期 YouTube 播客进入 AI 口语讨论！');
  });

  renderYoutubeHistory();

  /* ==================== TAB 4: AI SPEAKING COACH ==================== */
  const SPOKEN_POOL = DATA.SPOKEN_EASY_POOL || [];
  const SPOKEN_ZH_MAP = new Map(SPOKEN_POOL.map(x => [x.word.toLowerCase(), x.zh]));
  const PHRASE_VERB_FORMS = {
    make: ['make', 'makes', 'made', 'making'],
    get: ['get', 'gets', 'got', 'gotten', 'getting'],
    go: ['go', 'goes', 'went', 'gone', 'going'],
    break: ['break', 'breaks', 'broke', 'broken', 'breaking'],
    take: ['take', 'takes', 'took', 'taken', 'taking'],
    hang: ['hang', 'hangs', 'hung', 'hanging'],
    give: ['give', 'gives', 'gave', 'given', 'giving'],
    come: ['come', 'comes', 'came', 'coming'],
    deal: ['deal', 'deals', 'dealt', 'dealing'],
    stick: ['stick', 'sticks', 'stuck', 'sticking'],
    pay: ['pay', 'pays', 'paid', 'paying'],
    burn: ['burn', 'burns', 'burned', 'burnt', 'burning'],
    catch: ['catch', 'catches', 'caught', 'catching'],
    keep: ['keep', 'keeps', 'kept', 'keeping'],
    wrap: ['wrap', 'wraps', 'wrapped', 'wrapping'],
    figure: ['figure', 'figures', 'figured', 'figuring'],
    end: ['end', 'ends', 'ended', 'ending'],
    turn: ['turn', 'turns', 'turned', 'turning'],
    look: ['look', 'looks', 'looked', 'looking'],
    depend: ['depend', 'depends', 'depended', 'depending'],
    follow: ['follow', 'follows', 'followed', 'following'],
    point: ['point', 'points', 'pointed', 'pointing'],
    narrow: ['narrow', 'narrows', 'narrowed', 'narrowing'],
    push: ['push', 'pushes', 'pushed', 'pushing']
  };

  let speakingTargetSource = 'easy'; // 'easy' | 'mix' | 'phrasebook'
  let spokenBag = [];
  let speakingTargets = [];
  let speakingHits = new Set();
  let activeScenario = DATA.SCENARIOS[0];
  let extraContextTopic = '';
  let chatMessages = []; // [{ role: 'ai'|'user', text }]

  function shuffleArray(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function getTargetZh(word) {
    if (!word) return '';
    const low = word.toLowerCase();
    const pbItem = STORE.state.phrasebook.find(p => p.word.toLowerCase() === low);
    if (pbItem && pbItem.zh) return pbItem.zh;
    if (SPOKEN_ZH_MAP.has(low)) return SPOKEN_ZH_MAP.get(low);
    return STORE.getZhInfo(word)?.zh || '';
  }

  function drawFromSpokenBag(count, excludeSet) {
    const picked = [];
    const used = new Set(excludeSet || []);
    const allWords = SPOKEN_POOL.map(x => x.word);
    if (!allWords.length) return picked;

    let guard = 0;
    while (picked.length < count && guard < 3) {
      if (spokenBag.length === 0) {
        spokenBag = shuffleArray(allWords);
        guard++;
      }
      const next = [];
      for (const w of spokenBag) {
        if (picked.length < count && !used.has(w.toLowerCase())) {
          picked.push(w);
          used.add(w.toLowerCase());
        } else {
          next.push(w);
        }
      }
      spokenBag = next;
      // If remaining bag only contained excluded items, clear to refill on next pass
      if (picked.length < count && spokenBag.every(w => used.has(w.toLowerCase()))) {
        spokenBag = [];
        guard++;
      }
    }
    return picked;
  }

  function pickFromPhrasebook(count, excludeSet) {
    const used = new Set(excludeSet || []);
    const unmastered = STORE.state.phrasebook.filter(p => (p.mastery || 0) < 3);
    const primary = unmastered.length >= count ? unmastered : STORE.state.phrasebook;
    const fresh = shuffleArray(primary.filter(p => !used.has(p.word.toLowerCase())));
    const fallback = shuffleArray(primary.filter(p => used.has(p.word.toLowerCase())));
    return [...fresh, ...fallback].slice(0, count).map(p => p.word);
  }

  function ensureMissionTargets() {
    if (speakingTargets.length > 0) return;
    shuffleTargets();
  }

  function shuffleTargets() {
    const prevSet = new Set(speakingTargets.map(w => w.toLowerCase()));
    let nextTargets = [];

    if (speakingTargetSource === 'easy') {
      nextTargets = drawFromSpokenBag(4, prevSet);
    } else if (speakingTargetSource === 'mix') {
      const pbPicks = pickFromPhrasebook(2, prevSet);
      const exclude = new Set([...prevSet, ...pbPicks.map(w => w.toLowerCase())]);
      const easyPicks = drawFromSpokenBag(4 - pbPicks.length, exclude);
      nextTargets = shuffleArray([...easyPicks, ...pbPicks]);
    } else {
      nextTargets = pickFromPhrasebook(4, prevSet);
      if (!nextTargets.length) {
        nextTargets = drawFromSpokenBag(4, prevSet);
      }
    }

    speakingTargets = nextTargets;
    speakingHits.clear();
  }

  function renderSpeakingTargets() {
    ensureMissionTargets();
    const bar = document.getElementById('speaking-target-bar');
    document.getElementById('speaking-hit-counter').textContent = `已用出 ${speakingHits.size} / ${speakingTargets.length}`;
    if (!speakingTargets.length) {
      bar.innerHTML = '<span class="card-sub">暂无目标词，点右上角「🎲 换一批」生成吧！</span>';
      return;
    }
    bar.innerHTML = speakingTargets.map(w => {
      const hit = speakingHits.has(w);
      const tip = getTargetZh(w);
      return `<button type="button" class="pill ${hit ? 'pill-success' : 'pill-primary'}" data-speak="${escapeHtml(w)}" title="${escapeHtml(tip || '点击朗读')}" style="cursor:pointer;">
        ${hit ? '✓ ' : ''}${escapeHtml(w)} ${tip ? `<span style="font-weight:400;opacity:0.8;">(${escapeHtml(tip.slice(0, 14))})</span>` : ''}
      </button>`;
    }).join('');

    const hasKey = Boolean(STORE.state.api.apiKey && STORE.state.api.apiKey.trim());
    document.getElementById('api-mode-badge').innerHTML = hasKey
      ? `当前模式：<strong style="color:var(--success);">已直连 AI API (${escapeHtml(STORE.state.api.model)})</strong> · 支持实时多轮英语对话与三档表达复盘`
      : `当前模式：<strong>零配置练习沙盒</strong>（自动检测目标词点亮徽章 + 引导追问；也可点「📋 一键复制专属 AI 教练 Prompt」发给 ChatGPT/Gemini 语音聊，或在「⚙️ 设置」中填入 API Key 直连）`;
  }

  function renderScenarios() {
    document.getElementById('scenario-list').innerHTML = DATA.SCENARIOS.map(sc => `
      <button type="button" class="scenario-card ${sc.id === activeScenario.id ? 'active' : ''}" data-sc="${sc.id}">
        <div class="scenario-title">${escapeHtml(sc.title)}</div>
        <div class="scenario-meta">${escapeHtml(sc.category)} · ${escapeHtml(sc.desc)}</div>
      </button>
    `).join('');
  }

  function selectScenario(id, topicLabel = '', extraSnippet = '') {
    const sc = DATA.SCENARIOS.find(s => s.id === id) || DATA.SCENARIOS[0];
    activeScenario = sc;
    extraContextTopic = extraSnippet || topicLabel || '';
    document.getElementById('active-scenario-title').textContent = topicLabel ? `${sc.title} · ${topicLabel}` : sc.title;
    document.getElementById('active-scenario-meta').textContent = `AI 角色：${sc.role}`;
    document.getElementById('upgrade-panel').classList.add('hidden');
    chatMessages = [{ role: 'ai', text: sc.opener }];
    renderScenarios();
    renderChat();
  }

  function renderChat() {
    const box = document.getElementById('chat-box');
    box.innerHTML = chatMessages.map((m, i) => `
      <div class="msg ${m.role === 'user' ? 'msg-user' : 'msg-ai'}">
        <div>${escapeHtml(m.text)}</div>
        ${m.role === 'ai' ? `<div class="msg-meta"><button type="button" class="btn btn-sm btn-surface" data-speak-msg="${i}">🔊 听发音</button></div>` : ''}
      </div>
    `).join('');
    box.scrollTop = box.scrollHeight;
  }

  function escapeRegExp(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function wordPattern(w) {
    const low = w.toLowerCase();
    if (PHRASE_VERB_FORMS[low]) {
      return `(?:${PHRASE_VERB_FORMS[low].map(escapeRegExp).join('|')})`;
    }
    if (low.length > 4 && low.endsWith('y') && !/[aeiou]y$/.test(low)) {
      return `${escapeRegExp(low.slice(0, -1))}(?:y|ies|ied)`;
    }
    const stem = low.length > 4 && low.endsWith('e') ? low.slice(0, -1) : low;
    return `${escapeRegExp(stem)}[a-z]{0,4}`;
  }

  function matchesTarget(lowText, target) {
    const tLow = target.toLowerCase().trim();
    if (!tLow) return false;
    if (lowText.includes(tLow)) return true;

    const parts = tLow.split(/\s+/);
    if (parts.length === 1) {
      const re = new RegExp(`\\b${wordPattern(parts[0])}\\b`, 'i');
      return re.test(lowText);
    }

    // Multi-word phrase: allow inflected first verb + optional 1-2 short words between verb and particle (e.g. "figure it out")
    const firstPat = wordPattern(parts[0]);
    const restPat = parts.slice(1).map(escapeRegExp).join('\\s+');
    const directRe = new RegExp(`\\b${firstPat}\\s+${restPat}\\b`, 'i');
    if (directRe.test(lowText)) return true;

    if (parts.length === 2) {
      const sepRe = new RegExp(`\\b${firstPat}(?:\\s+[a-z']+){1,2}\\s+${escapeRegExp(parts[1])}\\b`, 'i');
      if (sepRe.test(lowText)) return true;
    }
    return false;
  }

  function detectTargetsInText(text) {
    const low = text.toLowerCase();
    let newlyHit = [];
    for (const target of speakingTargets) {
      if (speakingHits.has(target)) continue;
      if (matchesTarget(low, target)) {
        speakingHits.add(target);
        newlyHit.push(target);
      }
    }
    return newlyHit;
  }

  function buildCoachPrompt() {
    ensureMissionTargets();
    const targetsStr = speakingTargets.map(w => {
      const zh = getTargetZh(w);
      return zh ? `- ${w} (${zh})` : `- ${w}`;
    }).join('\n');

    return `You are my friendly, natural native-English speaking coach playing the role of: ${activeScenario.role}.
Scenario: ${activeScenario.title} (${activeScenario.desc}).
${extraContextTopic ? `Context from my reading/podcast: ${extraContextTopic.slice(0, 450)}\n` : ''}
My Goal: Naturally use these target words/expressions during our conversation:
${targetsStr || '- (use natural B1/B2 everyday spoken vocabulary)'}

Rules:
1. Keep each reply concise (2–4 natural spoken sentences) and always end with an engaging follow-up question.
2. Do NOT interrupt the flow with long grammar lectures mid-conversation. Only gently acknowledge if I use one of my target words well.
3. When I say "Review please" (or after 6 turns), give me a structured "3-Level Native Upgrade" feedback table for 3–5 sentences I said:
   - What I said
   - Natural Native Version
   - More Vivid/Advanced Version
Start the conversation right now!`;
  }

  const LOCAL_FOLLOWUPS = [
    "That's a really interesting perspective! What made you feel that way, and can you give me a concrete example?",
    "I hear you. If you had to explain that to someone who totally disagrees, how would you frame your main point?",
    "Nice phrasing! Let's dig a bit deeper—what happened next, or how did that change your view?",
    "Good point! Try weaving one of your remaining target words into your next reply—what's your honest takeaway?"
  ];

  async function callOpenAiCompatible(messages) {
    const { baseUrl, model, apiKey } = STORE.state.api;
    const url = `${baseUrl.replace(/\/+$/, '')}/chat/completions`;
    const resp = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey.trim()}`
      },
      body: JSON.stringify({ model: model || 'gpt-4o-mini', messages, temperature: 0.7 })
    });
    if (!resp.ok) throw new Error(`API HTTP ${resp.status}`);
    const data = await resp.json();
    return data.choices?.[0]?.message?.content?.trim() || '';
  }

  async function handleChatSend(text) {
    const clean = text.trim();
    if (!clean) return;
    chatMessages.push({ role: 'user', text: clean });
    const newly = detectTargetsInText(clean);
    if (newly.length) showToast(`✨ 太棒了！成功用出目标词：${newly.join(', ')}`);

    const wasMarked = STORE.markPillar('speaking', true);
    if (wasMarked) {
      STORE.state.speakingMissionsDone = (STORE.state.speakingMissionsDone || 0) + 1;
      STORE.save();
    }
    renderSpeakingTargets();
    renderChat();

    const hasKey = Boolean(STORE.state.api.apiKey && STORE.state.api.apiKey.trim());
    if (hasKey) {
      chatMessages.push({ role: 'ai', text: '正在思考回复...' });
      renderChat();
      try {
        const apiMsgs = [
          { role: 'system', content: buildCoachPrompt() },
          ...chatMessages.slice(0, -1).map(m => ({ role: m.role === 'user' ? 'user' : 'assistant', content: m.text }))
        ];
        const reply = await callOpenAiCompatible(apiMsgs);
        chatMessages[chatMessages.length - 1].text = reply || 'Tell me more!';
        renderChat();
      } catch (err) {
        chatMessages[chatMessages.length - 1].text = `（API 调用失败：${err.message}，已切换本地引导）\n${LOCAL_FOLLOWUPS[chatMessages.length % LOCAL_FOLLOWUPS.length]}`;
        renderChat();
      }
    } else {
      const remaining = speakingTargets.filter(w => !speakingHits.has(w));
      const praise = newly.length ? `Awesome job slipping "${newly.join('", "')}" in naturally! ` : '';
      const nudge = remaining.length ? ` (Hint: try using "${remaining[0]}" next!)` : ' 🎉 You used ALL your target words!';
      const reply = praise + LOCAL_FOLLOWUPS[chatMessages.length % LOCAL_FOLLOWUPS.length] + nudge;
      setTimeout(() => {
        chatMessages.push({ role: 'ai', text: reply });
        renderChat();
      }, 280);
    }
  }

  document.getElementById('shuffle-targets-btn').addEventListener('click', () => {
    shuffleTargets();
    renderSpeakingTargets();
    renderDashboard();
  });

  document.getElementById('target-src-seg').addEventListener('click', e => {
    const btn = e.target.closest('button[data-target-src]');
    if (!btn) return;
    speakingTargetSource = btn.dataset.targetSrc;
    document.querySelectorAll('#target-src-seg button[data-target-src]').forEach(b => {
      b.classList.toggle('active', b === btn);
    });
    shuffleTargets();
    renderSpeakingTargets();
    renderDashboard();
  });

  document.getElementById('speaking-target-bar').addEventListener('click', e => {
    const b = e.target.closest('button[data-speak]');
    if (b) STORE.speak(b.dataset.speak);
  });

  document.getElementById('scenario-list').addEventListener('click', e => {
    const card = e.target.closest('[data-sc]');
    if (card) selectScenario(card.dataset.sc);
  });

  document.getElementById('random-scenario-btn').addEventListener('click', () => {
    const others = DATA.SCENARIOS.filter(s => s.id !== activeScenario.id);
    const pick = others[Math.floor(Math.random() * others.length)];
    selectScenario(pick.id);
    showToast(`抽中场景：${pick.title}`);
  });

  document.getElementById('copy-ai-prompt-btn').addEventListener('click', () => {
    copyText(buildCoachPrompt(), '已复制专属 AI 教练 Prompt！直接粘贴到 ChatGPT / Gemini 即可开聊');
  });

  document.getElementById('speaking-reset-btn').addEventListener('click', () => {
    selectScenario(activeScenario.id);
  });

  document.getElementById('speaking-upgrade-btn').addEventListener('click', async () => {
    const userTurns = chatMessages.filter(m => m.role === 'user').map(m => m.text);
    if (!userTurns.length) {
      showToast('先说几句英文，再生成表达升级复盘哦');
      return;
    }
    const panel = document.getElementById('upgrade-panel');
    const reviewPrompt = `请作为英语口语教练，帮我复盘刚才说的这几句英文，按「我的原句 → 更地道日常版 (Native) → 更精准高级版 (Advanced)」三档改写，并用中文点出最值得改进的 1 个表达点：\n\n` +
      userTurns.map((t, i) => `${i + 1}. ${t}`).join('\n');

    if (STORE.state.api.apiKey && STORE.state.api.apiKey.trim()) {
      panel.textContent = '正在生成「三档表达升级」复盘报告...';
      panel.classList.remove('hidden');
      try {
        const res = await callOpenAiCompatible([{ role: 'user', content: reviewPrompt }]);
        panel.textContent = res;
      } catch (err) {
        panel.textContent = `API 调用失败：${err.message}\n\n已为你准备好复盘提示词，可复制发给任意 AI：\n${reviewPrompt}`;
      }
    } else {
      copyText(reviewPrompt, '未配置 API Key，已自动复制「三档表达升级」复盘提示词！');
      panel.textContent = `📋 已复制以下复盘提示词（粘贴给任意 AI 即可获得三档改写）：\n\n${reviewPrompt}`;
      panel.classList.remove('hidden');
    }
  });

  const chatInput = document.getElementById('chat-input');
  document.getElementById('chat-form').addEventListener('submit', e => {
    e.preventDefault();
    const txt = chatInput.value;
    chatInput.value = '';
    handleChatSend(txt);
  });
  chatInput.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      document.getElementById('chat-form').requestSubmit();
    }
  });

  document.getElementById('chat-box').addEventListener('click', e => {
    const btn = e.target.closest('button[data-speak-msg]');
    if (!btn) return;
    const m = chatMessages[Number(btn.dataset.speakMsg)];
    if (m) STORE.speak(m.text);
  });

  // Browser SpeechRecognition voice-to-text
  const voiceBtn = document.getElementById('voice-input-btn');
  let recognizer = null;
  voiceBtn.addEventListener('click', () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      showToast('当前浏览器不支持语音识别（建议使用 Chrome / Edge）');
      return;
    }
    if (recognizer) {
      recognizer.stop();
      return;
    }
    recognizer = new SR();
    recognizer.lang = 'en-US';
    recognizer.interimResults = false;
    voiceBtn.textContent = '⏹ 聆听中...';
    recognizer.onresult = ev => {
      const transcript = ev.results[0][0].transcript;
      chatInput.value = (chatInput.value ? chatInput.value + ' ' : '') + transcript;
    };
    recognizer.onend = () => {
      recognizer = null;
      voiceBtn.textContent = '🎤 语音';
    };
    recognizer.onerror = () => {
      recognizer = null;
      voiceBtn.textContent = '🎤 语音';
      showToast('语音识别未捕获到声音');
    };
    recognizer.start();
  });

  // Stuck phrase capture
  document.getElementById('stuck-lookup-btn').addEventListener('click', async () => {
    const zh = document.getElementById('stuck-zh').value.trim();
    if (!zh) return;
    showToast('正在查找地道英文表达...');
    const res = await STORE.translateTextOnline(zh, 'zh-CN', 'en');
    if (res && res.text) {
      document.getElementById('stuck-en').value = res.text;
    } else {
      showToast('暂未联网获取到翻译，可手动填入英文');
    }
  });

  document.getElementById('stuck-form').addEventListener('submit', e => {
    e.preventDefault();
    const zh = document.getElementById('stuck-zh').value.trim();
    const en = document.getElementById('stuck-en').value.trim();
    if (!en) {
      showToast('请先填写或点击「自动翻译」获取英文表达');
      return;
    }
    STORE.addPhrase({ word: en, zh, source: 'speaking', context: `口语卡壳急救：想表达「${zh}」` });
    document.getElementById('stuck-zh').value = '';
    document.getElementById('stuck-en').value = '';
    showToast(`已收录口语急救表达：${en}`);
  });

  /* ==================== TAB 5: PHRASEBOOK & FLASHCARDS ==================== */
  let pbMode = 'list'; // 'list' | 'cards'
  let pbFilter = 'all';
  let fcDeck = [];
  let fcIdx = 0;
  let fcFlipped = false;
  let fcShowHint = false;

  const SOURCE_LABELS = { novel: '📖 小说', podcast: '🎧 播客', speaking: '🎙️ 口语卡壳', manual: '✏️ 手动' };

  function setPhrasebookMode(mode) {
    pbMode = mode;
    document.getElementById('pb-mode-list').classList.toggle('active', mode === 'list');
    document.getElementById('pb-mode-cards').classList.toggle('active', mode === 'cards');
    document.getElementById('pb-list-view').classList.toggle('hidden', mode !== 'list');
    document.getElementById('pb-cards-view').classList.toggle('hidden', mode !== 'cards');
    if (mode === 'cards') initFlashcardDeck();
    else renderPhrasebook();
  }

  function renderPhrasebook() {
    document.getElementById('nav-phrase-count').textContent = String(STORE.state.phrasebook.length);
    const q = document.getElementById('pb-search').value.trim().toLowerCase();
    const items = STORE.state.phrasebook.filter(p => {
      if (pbFilter === 'due' && (p.mastery || 0) >= 3) return false;
      if (pbFilter === 'mastered' && (p.mastery || 0) < 3) return false;
      if (['novel', 'podcast', 'speaking'].includes(pbFilter) && p.source !== pbFilter) return false;
      if (!q) return true;
      return p.word.toLowerCase().includes(q) || (p.zh || '').toLowerCase().includes(q) || (p.context || '').toLowerCase().includes(q);
    });

    const grid = document.getElementById('pb-grid');
    if (!items.length) {
      grid.innerHTML = '<div class="card" style="grid-column:1/-1;text-align:center;" class="card-sub">当前筛选条件下暂无词条。</div>';
      return;
    }

    grid.innerHTML = items.map(p => {
      const m = p.mastery || 0;
      const stars = '★'.repeat(m) + '☆'.repeat(3 - m);
      return `
        <div class="phrase-card">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
            <strong style="font-size:15px;">${escapeHtml(p.word)}</strong>
            <span class="pill" style="font-size:11px;">${SOURCE_LABELS[p.source] || '✏️ 词库'}</span>
          </div>
          <div style="font-size:13px;color:var(--primary);font-weight:600;">${escapeHtml(p.zh || '（暂无中文释义）')}</div>
          ${p.context ? `<div style="font-size:12px;color:var(--muted);line-height:1.5;">${highlightWord(p.context, p.word)}</div>` : ''}
          <div style="display:flex;align-items:center;justify-content:space-between;margin-top:auto;padding-top:6px;border-top:1px dashed var(--border);">
            <span style="color:var(--warning);font-size:12px;" title="熟练度 ${m}/3">${stars}</span>
            <div style="display:flex;gap:6px;">
              <button type="button" class="btn btn-sm btn-surface" data-pb-speak="${escapeHtml(p.word)}">🔊</button>
              <button type="button" class="btn btn-sm btn-surface" data-pb-master="${escapeHtml(p.word)}">${m >= 3 ? '重学' : '已掌握'}</button>
              <button type="button" class="btn btn-sm btn-danger" data-pb-del="${escapeHtml(p.word)}">删除</button>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  function initFlashcardDeck() {
    const due = STORE.state.phrasebook.filter(p => (p.mastery || 0) < 3);
    fcDeck = (due.length ? due : STORE.state.phrasebook).slice().sort(() => Math.random() - 0.5);
    fcIdx = 0;
    fcFlipped = false;
    fcShowHint = false;
    renderFlashcard();
  }

  function makeClozeHtml(context, word) {
    if (!context) return `<div style="font-size:20px;font-weight:700;text-align:center;">${escapeHtml(word)}</div>`;
    const safe = word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp(`\\b${safe}[a-z]*\\b`, 'ig');
    if (!re.test(context)) {
      return `<div>${escapeHtml(context)}</div><div style="margin-top:10px;text-align:center;"><span class="cloze-blank">?</span></div>`;
    }
    return escapeHtml(context).replace(new RegExp(`\\b${safe}[a-z]*\\b`, 'ig'), '<span class="cloze-blank">______</span>');
  }

  function renderFlashcard() {
    const prog = document.getElementById('fc-progress');
    const card = document.getElementById('fc-card');
    const actions = document.getElementById('fc-actions');

    if (!fcDeck.length) {
      prog.textContent = '0 / 0';
      actions.classList.add('hidden');
      card.innerHTML = '<div style="text-align:center;margin:auto;" class="card-sub">活词库还是空的，先去小说或播客收藏几个词再来刷闪卡吧！</div>';
      return;
    }

    if (fcIdx >= fcDeck.length) {
      prog.textContent = `已完成本轮 ${fcDeck.length} 张 🎉`;
      actions.classList.add('hidden');
      card.innerHTML = `
        <div style="text-align:center;margin:auto;">
          <div style="font-size:24px;margin-bottom:8px;">🎉</div>
          <div style="font-size:16px;font-weight:700;">太棒了！本轮语境闪卡全部复习完毕</div>
          <div class="card-sub" style="margin-top:6px;">可以点右上角「重新抽一轮」，或者带着这些词去「AI 口语」实战用出来！</div>
        </div>
      `;
      return;
    }

    const item = fcDeck[fcIdx];
    prog.textContent = `第 ${fcIdx + 1} / ${fcDeck.length} 张 · 熟练度 ${'★'.repeat(item.mastery || 0)}${'☆'.repeat(3 - (item.mastery || 0))}`;
    actions.classList.toggle('hidden', !fcFlipped);

    if (!fcFlipped) {
      card.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span class="pill">${SOURCE_LABELS[item.source] || '✏️ 词库'}</span>
          <button type="button" class="btn btn-sm btn-surface" id="fc-hint-btn">${fcShowHint ? '隐藏中文提示' : '💡 偷看中文提示'}</button>
        </div>
        <div style="font-size:17px;line-height:1.7;margin:14px 0;">
          ${makeClozeHtml(item.context, item.word)}
        </div>
        ${fcShowHint ? `<div style="font-size:14px;color:var(--primary);font-weight:600;">提示：${escapeHtml(item.zh || '暂无中文释义')}</div>` : ''}
        <div class="card-sub" style="text-align:center;">点击卡片任意处翻转查看答案</div>
      `;
    } else {
      card.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span class="pill">${SOURCE_LABELS[item.source] || '✏️ 词库'}</span>
          <button type="button" class="btn btn-sm btn-surface" id="fc-speak-btn">🔊 朗读单词</button>
        </div>
        <div style="text-align:center;margin:6px 0;">
          <div style="font-size:26px;font-weight:800;color:var(--primary);">${escapeHtml(item.word)}</div>
          <div style="font-size:15px;font-weight:600;margin-top:4px;">${escapeHtml(item.zh || '（暂无中文释义）')}</div>
        </div>
        ${item.context ? `<div style="font-size:14px;line-height:1.65;padding:10px 12px;border-radius:10px;background:var(--surface);">${highlightWord(item.context, item.word)}</div>` : ''}
      `;
    }
  }

  document.getElementById('pb-mode-list').addEventListener('click', () => setPhrasebookMode('list'));
  document.getElementById('pb-mode-cards').addEventListener('click', () => setPhrasebookMode('cards'));

  document.getElementById('pb-filter-bar').addEventListener('click', e => {
    const b = e.target.closest('button[data-pfilter]');
    if (!b) return;
    pbFilter = b.dataset.pfilter;
    document.querySelectorAll('#pb-filter-bar button').forEach(btn => {
      btn.className = btn === b ? 'btn btn-sm btn-primary' : 'btn btn-sm btn-surface';
    });
    renderPhrasebook();
  });
  document.getElementById('pb-search').addEventListener('input', renderPhrasebook);

  document.getElementById('pb-grid').addEventListener('click', e => {
    const spk = e.target.closest('button[data-pb-speak]');
    if (spk) { STORE.speak(spk.dataset.pbSpeak); return; }
    const mas = e.target.closest('button[data-pb-master]');
    if (mas) {
      const w = mas.dataset.pbMaster;
      const item = STORE.state.phrasebook.find(p => p.word === w);
      STORE.updatePhraseMastery(w, (item?.mastery || 0) >= 3 ? -3 : 3);
      return;
    }
    const del = e.target.closest('button[data-pb-del]');
    if (del) {
      STORE.removePhrase(del.dataset.pbDel);
      showToast(`已移除：${del.dataset.pbDel}`);
    }
  });

  document.getElementById('fc-card').addEventListener('click', e => {
    if (e.target.closest('#fc-hint-btn')) {
      e.stopPropagation();
      fcShowHint = !fcShowHint;
      renderFlashcard();
      return;
    }
    if (e.target.closest('#fc-speak-btn')) {
      e.stopPropagation();
      if (fcDeck[fcIdx]) STORE.speak(fcDeck[fcIdx].word);
      return;
    }
    if (fcIdx < fcDeck.length) {
      fcFlipped = !fcFlipped;
      renderFlashcard();
    }
  });

  document.getElementById('fc-again-btn').addEventListener('click', () => {
    const cur = fcDeck[fcIdx];
    if (cur) {
      STORE.updatePhraseMastery(cur.word, -1);
      fcDeck.push(cur);
    }
    fcIdx++;
    fcFlipped = false;
    fcShowHint = false;
    renderFlashcard();
  });

  document.getElementById('fc-good-btn').addEventListener('click', () => {
    const cur = fcDeck[fcIdx];
    if (cur) STORE.updatePhraseMastery(cur.word, 1);
    fcIdx++;
    fcFlipped = false;
    fcShowHint = false;
    renderFlashcard();
  });

  document.getElementById('fc-restart-btn').addEventListener('click', initFlashcardDeck);

  // Phrasebook exports
  document.getElementById('pb-export-md').addEventListener('click', () => {
    const lines = [
      '# English Studio 活词库',
      '',
      '| 单词/表达 | 中文释义 | 来源 | 原文语境 |',
      '|---|---|---|---|',
      ...STORE.state.phrasebook.map(p => `| **${p.word}** | ${(p.zh || '—').replace(/\|/g, '\\|')} | ${SOURCE_LABELS[p.source] || p.source} | ${(p.context || '—').replace(/\|/g, '\\|')} |`)
    ];
    copyText(lines.join('\n'), `已复制 ${STORE.state.phrasebook.length} 条活词库 Markdown`);
  });

  document.getElementById('pb-export-csv').addEventListener('click', () => {
    const esc = v => `"${String(v || '').replace(/"/g, '""')}"`;
    const rows = [
      'word,chinese,source,mastery,context',
      ...STORE.state.phrasebook.map(p => [esc(p.word), esc(p.zh), esc(p.source), p.mastery || 0, esc(p.context)].join(','))
    ];
    downloadFile('\uFEFF' + rows.join('\n'), 'english-studio-phrasebook.csv', 'text/csv;charset=utf-8');
    showToast('已导出 CSV');
  });

  document.getElementById('pb-export-anki').addEventListener('click', () => {
    const lines = STORE.state.phrasebook.map(p => `${p.word}\t<b>${escapeHtml(p.zh || '')}</b><br>${escapeHtml(p.context || '')}`);
    downloadFile(lines.join('\n'), 'english-studio-anki.tsv', 'text/tab-separated-values;charset=utf-8');
    showToast('已导出 Anki 卡片包 (.tsv)');
  });

  /* ==================== SETTINGS MODAL ==================== */
  const settingsModal = document.getElementById('settings-modal');
  function openSettingsModal() {
    const st = STORE.state;
    document.getElementById('set-nickname').value = st.nickname || '';
    document.getElementById('set-wife-notes').value = (st.wifeNotes || []).join('\n');
    document.getElementById('set-api-base').value = st.api.baseUrl || 'https://api.openai.com/v1';
    document.getElementById('set-api-model').value = st.api.model || 'gpt-4o-mini';
    document.getElementById('set-api-key').value = st.api.apiKey || '';
    settingsModal.classList.remove('hidden');
  }

  document.getElementById('settings-btn').addEventListener('click', openSettingsModal);
  document.getElementById('settings-close-btn').addEventListener('click', () => settingsModal.classList.add('hidden'));
  settingsModal.addEventListener('click', e => { if (e.target === settingsModal) settingsModal.classList.add('hidden'); });

  document.getElementById('settings-save-btn').addEventListener('click', () => {
    const st = STORE.state;
    st.nickname = document.getElementById('set-nickname').value.trim() || '老公';
    const notes = document.getElementById('set-wife-notes').value.split('\n').map(s => s.trim()).filter(Boolean);
    st.wifeNotes = notes.length ? notes : [...DATA.DEFAULT_WIFE_NOTES];
    st.api = {
      baseUrl: document.getElementById('set-api-base').value.trim() || 'https://api.openai.com/v1',
      model: document.getElementById('set-api-model').value.trim() || 'gpt-4o-mini',
      apiKey: document.getElementById('set-api-key').value.trim()
    };
    STORE.save();
    settingsModal.classList.add('hidden');
    renderSpeakingTargets();
    showToast('专属设置已保存 ✨');
  });

  document.getElementById('backup-export-btn').addEventListener('click', () => {
    downloadFile(STORE.exportBackupJson(), `english-studio-backup-${STORE.todayStr()}.json`, 'application/json');
    showToast('已导出学习数据备份');
  });

  document.getElementById('backup-import-input').addEventListener('change', async e => {
    const f = e.target.files[0];
    if (!f) return;
    try {
      STORE.importBackupJson(await f.text());
      settingsModal.classList.add('hidden');
      renderDashboard();
      renderPhrasebook();
      renderSpeakingTargets();
      showToast('已成功恢复学习备份数据！');
    } catch (err) {
      showToast(`恢复失败：${err.message}`);
    }
  });

  /* ==================== PASSWORD GATE ==================== */
  const AUTH_SALT = 'es-v1-salt::';
  const AUTH_HASH = '892c02b13fac13d290b2e5b953e5cdd6f5a484e79851c26eb476491f7ae29c76';
  const AUTH_STORAGE_KEY = 'english_studio_v1_unlocked';

  function sha256Fallback(ascii) {
    const rightRotate = (v, a) => (v >>> a) | (v << (32 - a));
    const maxWord = Math.pow(2, 32);
    let result = '';
    const words = [];
    const bitLen = ascii.length * 8;
    const hash = [], k = [];
    let primeCounter = 0;
    const isComposite = {};
    for (let c = 2; primeCounter < 64; c++) {
      if (!isComposite[c]) {
        for (let i = 0; i < 313; i += c) isComposite[i] = c;
        hash[primeCounter] = (Math.pow(c, 0.5) * maxWord) | 0;
        k[primeCounter++] = (Math.pow(c, 1 / 3) * maxWord) | 0;
      }
    }
    ascii += '\x80';
    while (ascii.length % 64 - 56) ascii += '\x00';
    for (let i = 0; i < ascii.length; i++) {
      const j = ascii.charCodeAt(i);
      words[i >> 2] |= j << (((3 - i) % 4) * 8);
    }
    words[words.length] = (bitLen / maxWord) | 0;
    words[words.length] = bitLen;
    for (let j = 0; j < words.length;) {
      const w = words.slice(j, (j += 16));
      const oldHash = hash.slice(0);
      for (let i = 0; i < 64; i++) {
        const w15 = w[i - 15], w2 = w[i - 2];
        const a = hash[0], e = hash[4];
        const t1 = hash[7] +
          (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25)) +
          ((e & hash[5]) ^ (~e & hash[6])) + k[i] +
          (w[i] = i < 16 ? w[i] : (
            w[i - 16] +
            (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3)) +
            w[i - 7] +
            (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))
          ) | 0);
        const t2 = (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22)) +
          ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
        hash.unshift((t1 + t2) | 0);
        hash[4] = (hash[4] + t1) | 0;
      }
      for (let i = 0; i < 8; i++) hash[i] = (hash[i] + oldHash[i]) | 0;
    }
    for (let i = 0; i < 8; i++) {
      for (let j = 3; j + 1; j--) {
        const b = (hash[i] >> (j * 8)) & 255;
        result += (b < 16 ? '0' : '') + b.toString(16);
      }
    }
    return result;
  }

  async function computeSaltedHash(pin) {
    const payload = AUTH_SALT + pin;
    if (window.crypto && window.crypto.subtle) {
      try {
        const buf = await window.crypto.subtle.digest('SHA-256', new TextEncoder().encode(payload));
        return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
      } catch (_) {}
    }
    return sha256Fallback(payload);
  }

  const authGate = document.getElementById('auth-gate');
  const authForm = document.getElementById('auth-form');
  const authInput = document.getElementById('auth-input');
  const authRemember = document.getElementById('auth-remember');
  const authError = document.getElementById('auth-error');

  function unlockApp(remember) {
    document.body.classList.remove('locked');
    authGate.classList.add('hidden');
    authError.textContent = '';
    authInput.value = '';
    try {
      if (remember) localStorage.setItem(AUTH_STORAGE_KEY, AUTH_HASH);
      else sessionStorage.setItem(AUTH_STORAGE_KEY, AUTH_HASH);
    } catch (_) {}
  }

  function lockApp() {
    try {
      localStorage.removeItem(AUTH_STORAGE_KEY);
      sessionStorage.removeItem(AUTH_STORAGE_KEY);
    } catch (_) {}
    document.body.classList.add('locked');
    authGate.classList.remove('hidden');
    authError.textContent = '';
    authInput.value = '';
    authInput.focus();
  }

  function initAuthGate() {
    let saved = null;
    try {
      saved = localStorage.getItem(AUTH_STORAGE_KEY) || sessionStorage.getItem(AUTH_STORAGE_KEY);
    } catch (_) {}
    if (saved === AUTH_HASH) {
      document.body.classList.remove('locked');
      authGate.classList.add('hidden');
    } else {
      document.body.classList.add('locked');
      authGate.classList.remove('hidden');
    }
  }

  authForm.addEventListener('submit', async e => {
    e.preventDefault();
    const pin = authInput.value.trim();
    const digest = await computeSaltedHash(pin);
    if (digest === AUTH_HASH) {
      unlockApp(authRemember.checked);
      showToast('欢迎回来，开始今天的学习吧 ✨');
    } else {
      authError.textContent = '密码不对哦，再试一次吧';
      authForm.classList.remove('auth-shake');
      void authForm.offsetWidth;
      authForm.classList.add('auth-shake');
      authInput.select();
    }
  });

  document.getElementById('lock-btn').addEventListener('click', lockApp);

  /* ==================== INIT ==================== */
  STORE.subscribe(() => {
    document.getElementById('nav-phrase-count').textContent = String(STORE.state.phrasebook.length);
    if (activeTab === 'dashboard') renderDashboard();
    if (activeTab === 'phrasebook' && pbMode === 'list') renderPhrasebook();
  });

  initTheme();
  initAuthGate();
  selectScenario(DATA.SCENARIOS[0].id);
  renderSpeakingTargets();
  renderDashboard();
  renderPhrasebook();
})();
