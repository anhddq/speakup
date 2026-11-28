/* store.js — lưu tiến độ trên máy (localStorage), lịch ôn tập ngắt quãng (SRS) */
(function () {
  const KEY = "speakup_v1";
  const DEFAULT = {
    v: 1,
    createdAt: Date.now(),
    onboarded: false,
    settings: {
      name: "", goal: "business", dailyMin: 15, rate: 0.92, voice: "",
      engine: "basic", azureKey: "", azureRegion: "southeastasia",
      claudeKey: "", claudeModel: "claude-haiku-5-5", record: true, showVN: true, music: true, autoMic: true
    },
    level: null,            // kết quả test: {cefr, toeic, score, sections, date, startUnit}
    xp: 0,
    streak: { count: 0, last: null, best: 0 },
    days: {},               // "2026-11-28": {xp, min, speak:[scores]}
    lessons: {},            // "u01-1": {done:true, best: 92, at}
    sounds: {},             // "th": {n, sum, last}
    cards: {},              // SRS: id -> {id, en, vn, ipa, type, due, ivl, ease, reps, lapses}
    mistakes: [],           // câu nói điểm thấp: {en, vn, score, at}
    talks: 0
  };
  let state;
  function deepMerge(a, b) {
    const o = Array.isArray(a) ? a.slice() : { ...a };
    for (const k in b) {
      if (b[k] && typeof b[k] === "object" && !Array.isArray(b[k]) && a[k] && typeof a[k] === "object" && !Array.isArray(a[k])) o[k] = deepMerge(a[k], b[k]);
      else o[k] = b[k];
    }
    return o;
  }
  function load() {
    try { const raw = localStorage.getItem(KEY); state = raw ? deepMerge(DEFAULT, JSON.parse(raw)) : JSON.parse(JSON.stringify(DEFAULT)); }
    catch (e) { state = JSON.parse(JSON.stringify(DEFAULT)); }
  }
  let saveT = 0;
  const flush = () => { clearTimeout(saveT); try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} };
  function save() {
    clearTimeout(saveT);
    saveT = setTimeout(flush, 150);
  }
  // iOS có thể đóng app bất cứ lúc nào: ghi ngay khi app bị ẩn
  window.addEventListener("pagehide", flush);
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") flush(); });
  const today = () => { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
  const dayDiff = (a, b) => Math.round((new Date(b) - new Date(a)) / 86400000);

  const Store = {
    get: () => state,
    save,
    today,
    reset() { state = JSON.parse(JSON.stringify(DEFAULT)); save(); },
    export() { return JSON.stringify(state); },
    import(json) { const o = JSON.parse(json); if (!o || !o.settings) throw new Error("Sai định dạng"); state = deepMerge(DEFAULT, o); save(); },
    setSetting(k, v) { state.settings[k] = v; save(); },
    day() { const t = today(); if (!state.days[t]) state.days[t] = { xp: 0, min: 0, speak: [] }; return state.days[t]; },
    addXP(n) {
      state.xp += n;
      Store.day().xp += n;
      Store.touchStreak();
      save();
    },
    touchStreak() {
      const t = today(), s = state.streak;
      if (s.last === t) return;
      if (s.last && dayDiff(s.last, t) === 1) s.count += 1; else s.count = 1;
      s.last = t; s.best = Math.max(s.best, s.count);
    },
    streakAlive() { const s = state.streak; if (!s.last) return 0; const d = dayDiff(s.last, today()); return d <= 1 ? s.count : 0; },
    addMinutes(m) { Store.day().min += m; save(); },
    logSpeak(score, soundIds) {
      Store.day().speak.push(Math.round(score));
      (soundIds || []).forEach((id) => {
        if (!id) return;
        const x = state.sounds[id] || (state.sounds[id] = { n: 0, sum: 0, errors: 0, last: 0 });
        x.n++; x.sum += score; x.last = Date.now();
      });
      save();
    },
    logSoundError(id) {
      if (!id) return;
      const x = state.sounds[id] || (state.sounds[id] = { n: 0, sum: 0, errors: 0, last: 0 });
      x.errors = (x.errors || 0) + 1; save();
    },
    lessonDone(id, score) {
      const l = state.lessons[id] || {};
      l.done = true; l.best = Math.max(l.best || 0, Math.round(score || 0)); l.at = Date.now();
      state.lessons[id] = l; save();
    },
    addMistake(en, vn, score) {
      state.mistakes = state.mistakes.filter((m) => m.en !== en);
      state.mistakes.unshift({ en, vn: vn || "", score: Math.round(score), at: Date.now() });
      state.mistakes = state.mistakes.slice(0, 60);
      Store.addCard({ id: "m:" + en, en, vn: vn || "", type: "sentence" });
      save();
    },
    removeMistake(en) { state.mistakes = state.mistakes.filter((m) => m.en !== en); save(); },
    /* ---------- SRS kiểu SM-2 rút gọn ---------- */
    addCard(c) {
      if (state.cards[c.id]) return;
      state.cards[c.id] = { ...c, due: Date.now(), ivl: 0, ease: 2.5, reps: 0, lapses: 0, added: Date.now() };
      save();
    },
    dueCards() { const now = Date.now(); return Object.values(state.cards).filter((c) => c.due <= now).sort((a, b) => a.due - b.due); },
    grade(id, q) { // q: 0 quên, 1 khó, 2 được, 3 dễ
      const c = state.cards[id]; if (!c) return;
      if (q === 0) { c.reps = 0; c.ivl = 0; c.lapses++; c.ease = Math.max(1.3, c.ease - 0.2); c.due = Date.now() + 10 * 60 * 1000; }
      else {
        c.reps++;
        if (c.reps === 1) c.ivl = q === 3 ? 3 : 1;
        else if (c.reps === 2) c.ivl = q === 1 ? 2 : q === 3 ? 7 : 4;
        else c.ivl = Math.max(c.ivl + 1, Math.round(c.ivl * (q === 1 ? 1.2 : q === 3 ? c.ease * 1.3 : c.ease)));
        c.ease = Math.max(1.3, c.ease + (q === 1 ? -0.15 : q === 3 ? 0.15 : 0));
        c.due = Date.now() + c.ivl * 86400000;
      }
      save();
    },
    soundScore(id) { const x = state.sounds[id]; return x && x.n ? Math.round(x.sum / x.n) : null; },
    weakestSound() {
      let best = null, bestV = 1e9;
      Object.entries(state.sounds).forEach(([id, x]) => {
        const v = (x.n ? x.sum / x.n : 70) - (x.errors || 0) * 2;
        if (v < bestV) { bestV = v; best = id; }
      });
      return best;
    }
  };
  load();
  window.Store = Store;
})();
