/* Unified localStorage state, heatmap log, phrasebook CRUD, and translation lookup */
window.ENGLISH_STUDIO_STORE = (() => {
  const DATA = window.ENGLISH_STUDIO_DATA;
  const STORAGE_KEY = 'english_studio_v1_state';
  const THEME_KEY = 'english_studio_v1_theme';

  function todayStr(offsetDays = 0) {
    const d = new Date();
    d.setDate(d.getDate() + offsetDays);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function defaultState() {
    return {
      nickname: '老公',
      wifeNotes: [...DATA.DEFAULT_WIFE_NOTES],
      noteIndex: 0,
      // activity[YYYY-MM-DD] = { podcast: bool, novel: bool, speaking: bool }
      activity: {},
      speakingMissionsDone: 0,
      phrasebook: DATA.DEFAULT_PHRASEBOOK.map(x => ({ ...x })),
      podcastHistory: [],
      zhCache: {},
      bedtimeGames: {
        totalRounds: 0,
        totalStars: 0,
        nightStreak: 0,
        lastNight: '',
        todayRounds: 0
      },
      api: {
        baseUrl: 'https://api.openai.com/v1',
        model: 'gpt-4o-mini',
        apiKey: ''
      }
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      const base = defaultState();
      return {
        ...base,
        ...parsed,
        api: { ...base.api, ...(parsed.api || {}) },
        bedtimeGames: { ...base.bedtimeGames, ...(parsed.bedtimeGames || {}) },
        wifeNotes: Array.isArray(parsed.wifeNotes) && parsed.wifeNotes.length ? parsed.wifeNotes : base.wifeNotes,
        phrasebook: Array.isArray(parsed.phrasebook) ? parsed.phrasebook : base.phrasebook,
        podcastHistory: Array.isArray(parsed.podcastHistory) ? parsed.podcastHistory : [],
        activity: parsed.activity && typeof parsed.activity === 'object' ? parsed.activity : {},
        zhCache: parsed.zhCache && typeof parsed.zhCache === 'object' ? parsed.zhCache : {}
      };
    } catch (_) {
      return defaultState();
    }
  }

  let state = loadState();
  const listeners = new Set();

  function save() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) {}
    listeners.forEach(fn => { try { fn(state); } catch (_) {} });
  }

  function subscribe(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  }

  function getTodayActivity() {
    const key = todayStr();
    return state.activity[key] || { podcast: false, novel: false, speaking: false };
  }

  function markPillar(pillar, value = true) {
    const key = todayStr();
    const cur = { podcast: false, novel: false, speaking: false, ...(state.activity[key] || {}) };
    if (cur[pillar] === value) return false;
    cur[pillar] = value;
    state.activity[key] = cur;
    save();
    return true;
  }

  function togglePillar(pillar) {
    const cur = getTodayActivity();
    markPillar(pillar, !cur[pillar]);
  }

  function getStreak() {
    let streak = 0;
    for (let i = 0; i < 365; i++) {
      const a = state.activity[todayStr(-i)];
      const done = a && (a.podcast || a.novel || a.speaking);
      if (done) streak++;
      else if (i === 0) continue; // Today not completed yet doesn't break yesterday's streak
      else break;
    }
    return streak;
  }

  function addPhrase({ word, zh = '', source = 'manual', context = '' }) {
    const clean = word.trim();
    if (!clean) return false;
    const lower = clean.toLowerCase();
    const existing = state.phrasebook.find(p => p.word.toLowerCase() === lower);
    if (existing) {
      if (zh && !existing.zh) existing.zh = zh;
      if (context && !existing.context) existing.context = context;
      save();
      return false;
    }
    const autoZh = zh || (getZhInfo(lower)?.zh || '');
    state.phrasebook.unshift({
      word: clean,
      zh: autoZh,
      source,
      context: context.trim(),
      mastery: 0,
      createdAt: Date.now()
    });
    save();
    return true;
  }

  function hasPhrase(word) {
    const lower = word.trim().toLowerCase();
    return state.phrasebook.some(p => p.word.toLowerCase() === lower);
  }

  function removePhrase(word) {
    const lower = word.toLowerCase();
    state.phrasebook = state.phrasebook.filter(p => p.word.toLowerCase() !== lower);
    save();
  }

  function updatePhraseMastery(word, delta) {
    const item = state.phrasebook.find(p => p.word.toLowerCase() === word.toLowerCase());
    if (!item) return;
    item.mastery = Math.max(0, Math.min(3, (item.mastery || 0) + delta));
    save();
  }

  function updatePhraseZh(word, zh) {
    const item = state.phrasebook.find(p => p.word.toLowerCase() === word.toLowerCase());
    if (item) item.zh = zh.trim();
    const lower = word.toLowerCase();
    const prev = state.zhCache[lower] || {};
    state.zhCache[lower] = { ...prev, zh: zh.trim(), source: '自定义' };
    save();
  }

  function getZhInfo(word) {
    const lower = word.toLowerCase();
    if (state.zhCache[lower]) return state.zhCache[lower];
    if (DATA.BUILTIN_ZH_DICT[lower]) {
      return { zh: DATA.BUILTIN_ZH_DICT[lower], phonetic: '', en: '', source: '内置词典' };
    }
    return null;
  }

  const POS_ABBR = {
    noun: 'n.', verb: 'v.', adjective: 'adj.', adverb: 'adv.',
    preposition: 'prep.', conjunction: 'conj.', interjection: 'int.', pronoun: 'pron.'
  };

  async function fetchJsonWithTimeout(url, ms = 4000) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), ms);
    try {
      const resp = await fetch(url, { signal: ctrl.signal });
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      return await resp.json();
    } finally {
      clearTimeout(timer);
    }
  }

  async function translateTextOnline(text, from = 'en', to = 'zh-CN') {
    try {
      const data = await fetchJsonWithTimeout(
        `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${from}&tl=${to}&dt=t&dt=bd&q=${encodeURIComponent(text)}`,
        3800
      );
      if (Array.isArray(data)) {
        if (Array.isArray(data[1]) && data[1].length > 0 && !text.includes(' ')) {
          const parts = data[1].slice(0, 3).map(g => {
            const pos = POS_ABBR[g[0]] || (g[0] ? `${g[0]}.` : '');
            const terms = Array.isArray(g[1]) ? g[1].slice(0, 4).join('；') : '';
            return pos ? `${pos} ${terms}` : terms;
          }).filter(Boolean);
          if (parts.length > 0) return { text: parts.join(' | '), source: '在线词典' };
        }
        if (Array.isArray(data[0])) {
          const joined = data[0].map(s => (Array.isArray(s) ? s[0] : '')).join('').trim();
          if (joined && joined.toLowerCase() !== text.toLowerCase()) {
            return { text: joined, source: '在线翻译' };
          }
        }
      }
    } catch (_) {}

    try {
      const pair = from === 'zh-CN' ? 'zh-CN|en' : 'en|zh-CN';
      const mm = await fetchJsonWithTimeout(
        `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${pair}`,
        4800
      );
      const t = mm?.responseData?.translatedText?.trim() || '';
      if (t && t.toLowerCase() !== text.toLowerCase() && !t.includes('MYMEMORY WARNING')) {
        return { text: t, source: '在线翻译' };
      }
    } catch (_) {}

    return null;
  }

  async function fetchEnMeta(word) {
    try {
      const arr = await fetchJsonWithTimeout(
        `https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word)}`,
        3600
      );
      const entry = Array.isArray(arr) ? arr[0] : null;
      if (!entry) return null;
      const phonetic = entry.phonetic || (entry.phonetics || []).find(p => p.text)?.text || '';
      const audio = (entry.phonetics || []).find(p => p.audio)?.audio || '';
      let en = '';
      if (entry.meanings?.[0]?.definitions?.[0]?.definition) {
        const m = entry.meanings[0];
        en = `${POS_ABBR[m.partOfSpeech] || m.partOfSpeech || ''} ${m.definitions[0].definition}`.trim();
      }
      return { phonetic, audio, en };
    } catch (_) {
      return null;
    }
  }

  async function lookupWord(word, force = false) {
    const lower = word.toLowerCase();
    const cur = getZhInfo(lower);
    if (cur && !force) {
      if (!cur.phonetic && !state.zhCache[lower]) {
        fetchEnMeta(lower).then(meta => {
          if (meta && (meta.phonetic || meta.en)) {
            state.zhCache[lower] = { ...cur, ...meta };
            save();
          }
        });
      }
      return cur;
    }
    const [zhRes, enMeta] = await Promise.all([
      translateTextOnline(lower, 'en', 'zh-CN'),
      fetchEnMeta(lower)
    ]);
    if (zhRes) {
      state.zhCache[lower] = {
        zh: zhRes.text,
        source: zhRes.source,
        phonetic: enMeta?.phonetic || '',
        audio: enMeta?.audio || '',
        en: enMeta?.en || ''
      };
      save();
      return state.zhCache[lower];
    }
    return enMeta ? { zh: '', ...enMeta, source: '英英词典' } : null;
  }

  function speak(text, rate = 0.95) {
    if (!('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'en-US';
      u.rate = rate;
      window.speechSynthesis.speak(u);
    } catch (_) {}
  }

  function exportBackupJson() {
    return JSON.stringify(state, null, 2);
  }

  function importBackupJson(raw) {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') throw new Error('无效的备份文件');
    const base = defaultState();
    state = {
      ...base,
      ...parsed,
      api: { ...base.api, ...(parsed.api || {}) }
    };
    save();
  }

  function recordBedtimeRound(stars = 1) {
    const today = todayStr();
    const yesterday = todayStr(-1);
    const bg = state.bedtimeGames || { totalRounds: 0, totalStars: 0, nightStreak: 0, lastNight: '', todayRounds: 0 };
    if (bg.lastNight === today) {
      bg.todayRounds = (bg.todayRounds || 0) + 1;
    } else {
      bg.nightStreak = bg.lastNight === yesterday ? (bg.nightStreak || 0) + 1 : 1;
      bg.lastNight = today;
      bg.todayRounds = 1;
    }
    bg.totalRounds = (bg.totalRounds || 0) + 1;
    bg.totalStars = (bg.totalStars || 0) + Math.max(0, Number(stars) || 0);
    state.bedtimeGames = bg;
    save();
    return bg;
  }

  return {
    get state() { return state; },
    todayStr,
    save,
    subscribe,
    getTodayActivity,
    markPillar,
    togglePillar,
    getStreak,
    addPhrase,
    hasPhrase,
    removePhrase,
    updatePhraseMastery,
    updatePhraseZh,
    getZhInfo,
    lookupWord,
    translateTextOnline,
    speak,
    recordBedtimeRound,
    exportBackupJson,
    importBackupJson,
    THEME_KEY
  };
})();
