/* lesson.js — bộ máy bài học (các dạng bài), dựng bài từ dữ liệu unit, và bài test đầu vào */
(function () {
  const { esc, el, $, $$, N, icon, shuffle, pick } = U;
  const Lesson = {};
  window.Lesson = Lesson;

  /* ============================ ENGINE ============================ */
  Lesson.run = function (cfg) {
    // cfg: { title, steps, onFinish(summary), neutral (không báo đúng/sai), onExit }
    const app = document.getElementById("app");
    app.innerHTML = "";
    const screen = el(`<div class="screen full"><div class="wrap">
      <div class="lesson-top"><button class="icon-btn" data-x aria-label="Thoát">${icon("x")}</button><div class="bar"><i style="width:0%"></i></div><span class="small muted" data-count></span></div>
      <div class="stage col" style="gap:18px"></div></div></div>`);
    const footer = el(`<div class="footer"><div class="inner"><div class="fb" hidden></div><button class="btn block" data-go>Tiếp tục</button></div></div>`);
    app.append(screen, footer);
    const stage = $(screen, ".stage"), bar = $(screen, ".bar>i"), btn = $(footer, "[data-go]"), fb = $(footer, ".fb");
    const t0 = Date.now();
    const scores = [];
    const log = [];
    let i = -1, cur = null, mode = "continue", checkFn = null, locked = false;
    const steps = cfg.steps;

    Music.start();
    const musicBtn = el(`<button class="icon-btn" aria-label="Nhạc nền" style="font-size:18px">${Store.get().settings.music !== false ? "♫" : "<s>♫</s>"}</button>`);
    $(screen, ".lesson-top").appendChild(musicBtn);
    musicBtn.onclick = () => {
      const on = Store.get().settings.music === false;
      Store.setSetting("music", on);
      musicBtn.innerHTML = on ? "♫" : "<s>♫</s>";
      on ? Music.start() : Music.stop();
    };
    $(screen, "[data-x]").onclick = () => {
      Speech.tts.stop();
      const sh = U.sheet(`<h2>Dừng bài học?</h2><p class="muted">Tiến độ của bài này sẽ không được lưu.</p><button class="btn block bad" data-q>Thoát bài</button><button class="btn block ghost" data-c>Học tiếp</button>`);
      $(sh.el, "[data-q]").onclick = () => { sh.close(); Speech.rec.release(); Music.stop(); cfg.onExit ? cfg.onExit() : App.go("path"); };
      $(sh.el, "[data-c]").onclick = sh.close;
    };

    const api = {
      setButton(label, enabled = true, m = "continue") { btn.textContent = label; btn.disabled = !enabled; mode = m; },
      enable(on) { if (!locked) btn.disabled = !on; },
      onCheck(fn) { checkFn = fn; },
      feedback(ok, title, detail, fo = {}) {
        if (cfg.neutral) { api.next(); return; }
        if (fo.retry && cur && !cur._retry) steps.push({ ...cur, _retry: true, kicker: "Làm lại câu sai" });
        if (fo.auto) { const at = i; setTimeout(() => { if (i === at && locked) go(); }, fo.auto); }
        footer.className = "footer " + (ok ? "good" : "bad");
        fb.hidden = false;
        fb.innerHTML = `<div style="color:${ok ? "var(--good)" : "var(--bad)"}">${icon(ok ? "check" : "x", 'width="30" height="30"')}</div><div class="grow"><h3>${esc(title || (ok ? "Chính xác!" : "Chưa đúng"))}</h3>${detail ? `<div class="small">${detail}</div>` : ""}</div>`;
        U.chime(ok);
        api.setButton("Tiếp tục", true, "continue");
        locked = true;
        btn.className = "btn block " + (ok ? "good" : "bad");
      },
      score(v, meta) { scores.push(v); log.push({ v, meta: meta || (cur && cur.meta) }); },
      next() { go(); },
      stage, log
    };
    btn.onclick = () => {
      if (mode === "check" && checkFn) { const f = checkFn; checkFn = null; f(); return; }
      go();
    };
    function go() {
      Speech.tts.stop();
      i++;
      while (i < steps.length && steps[i].skipIf && steps[i].skipIf(api.log)) { log.push({ v: 0, meta: steps[i].meta, skipped: true }); i++; }
      footer.className = "footer"; fb.hidden = true; btn.className = "btn block"; checkFn = null; locked = false;
      bar.style.width = Math.round((i / steps.length) * 100) + "%";
      if (i >= steps.length) return finish();
      cur = steps[i];
      stage.innerHTML = "";
      screen.scrollTop = 0;
      api.setButton("Tiếp tục", true, "continue");
      const r = STEPS[cur.type];
      if (!r) { go(); return; }
      r(cur, api);
    }
    function finish() {
      const min = Math.max(1, Math.round((Date.now() - t0) / 60000));
      Store.addMinutes(min);
      Speech.rec.release();
      Music.stop();
      const acc = scores.length ? Math.round((scores.reduce((a, b) => a + b, 0) / scores.length) * 100) : 100;
      cfg.onFinish && cfg.onFinish({ acc, min, log, scores });
    }
    go();
  };

  /* ============================ DẠNG BÀI ============================ */
  const STEPS = {};
  Lesson.STEPS = STEPS;

  STEPS.intro = (s, api) => {
    api.stage.innerHTML = `
      <div class="label">${esc(s.kicker || "")}</div>
      <h1>${esc(s.title)}</h1>
      ${s.vn ? `<div class="muted">${esc(s.vn)}</div>` : ""}
      ${s.scene ? `<div class="scene"><div class="label">Bối cảnh</div><div>${esc(N(s.intro_vn || ""))}</div><div class="small muted">${esc(s.scene)}</div></div>` : ""}
      ${s.body || ""}`;
    api.setButton(s.button || "Bắt đầu");
  };

  STEPS.dialogue = (s, api) => {
    const unit = s.unit;
    const lines = unit.story.lines;
    let shown = 0, showVN = Store.get().settings.showVN, hideEN = false, playingAll = false;
    api.stage.innerHTML = `
      <div class="row"><div class="grow"><div class="label">Câu chuyện</div><h2>${esc(unit.title)}</h2></div></div>
      <div class="row" style="flex-wrap:wrap;gap:8px">
        <button class="chip" data-a="all">${icon("play", 'width="16"')} Nghe cả đoạn</button>
        <button class="chip ${showVN ? "on" : ""}" data-a="vn">Tiếng Việt</button>
        <button class="chip" data-a="hide">${icon("head", 'width="16"')} Che chữ, luyện nghe</button>
      </div>
      <div class="bubbles"></div>
      <div class="small muted">Chạm vào câu để nghe lại · chạm vào từ để tra nghĩa · câu của anh có micro để nói theo.</div>`;
    const wrap = $(api.stage, ".bubbles");
    function bubble(ln, idx) {
      const me = ln.who === "You";
      const b = el(`<div class="bub ${me ? "me" : "them"}${hideEN ? " hidden-en" : ""}" data-i="${idx}">
        <div class="who">${esc(me ? "Anh" : ln.who)}</div>
        <div class="en">${U.tappable(ln.en, unit.vocab)}</div>
        <div class="vn" ${showVN ? "" : "hidden"}>${esc(N(ln.vn))}</div>
        ${me ? `<button class="small" style="align-self:flex-end;font-weight:700;color:inherit;display:flex;gap:4px;align-items:center" data-mic>${icon("mic", 'width="16"')} Nói câu này</button>` : ""}
      </div>`);
      b.addEventListener("click", (e) => {
        const w = e.target.closest(".w");
        if (e.target.closest("[data-mic]")) { U.drillSheet(ln.en, ln.vn); return; }
        if (w && !hideEN) { U.wordSheet(w.dataset.w, N(ln.en), unit.vocab); return; }
        playLine(idx);
      });
      return b;
    }
    async function playLine(idx) {
      $$(wrap, ".bub").forEach((x) => x.classList.toggle("playing", +x.dataset.i === idx));
      const ln = lines[idx];
      await U.say(ln.en, { who: ln.who === "You" ? null : ln.who });
      const bb = $(wrap, `.bub[data-i="${idx}"]`); bb && bb.classList.remove("playing");
    }
    async function reveal() {
      if (shown >= lines.length) return;
      const b = bubble(lines[shown], shown);
      wrap.appendChild(b);
      b.scrollIntoView({ behavior: "smooth", block: "nearest" });
      const idx = shown++;
      update();
      await playLine(idx);
    }
    function update() {
      if (shown < lines.length) api.setButton("Câu tiếp theo (" + shown + "/" + lines.length + ")", true, "check");
      else api.setButton("Tiếp tục", true, "continue");
      if (shown < lines.length) api.onCheck(() => { reveal(); });
    }
    $(api.stage, '[data-a="vn"]').onclick = (e) => { showVN = !showVN; e.currentTarget.classList.toggle("on", showVN); $$(wrap, ".vn").forEach((v) => (v.hidden = !showVN)); };
    $(api.stage, '[data-a="hide"]').onclick = (e) => { hideEN = !hideEN; e.currentTarget.classList.toggle("on", hideEN); $$(wrap, ".bub").forEach((v) => v.classList.toggle("hidden-en", hideEN)); };
    $(api.stage, '[data-a="all"]').onclick = async () => {
      if (playingAll) return; playingAll = true;
      const alive = () => document.body.contains(wrap);
      if (shown >= lines.length) { for (let k = 0; k < lines.length && alive(); k++) await playLine(k); }
      else while (shown < lines.length && alive()) await reveal();
      playingAll = false;
    };
    reveal();
  };

  // Trắc nghiệm: chạm là chấm ngay. Đúng → tự sang câu mới. Sai → hiện đáp án, câu này hỏi lại cuối bài.
  function mcq(s, api, html, correctIdx, opts = {}) {
    api.stage.innerHTML = html + `<div class="opts">${s.options.map((o, k) => `<button class="opt" data-k="${k}">${esc(N(o))}</button>`).join("")}</div>`;
    let done = false;
    api.setButton("Chạm vào một đáp án", false, "check");
    $$(api.stage, ".opt").forEach((b) => (b.onclick = () => {
      if (done) return; done = true;
      const sel = +b.dataset.k, ok = sel === correctIdx;
      api.score(ok ? 1 : 0, s.meta);
      $$(api.stage, ".opt").forEach((x) => { x.disabled = true; x.classList.toggle("sel", x === b); });
      if (opts.neutral) { setTimeout(() => api.next(), 280); return; } // bài test: không lộ đáp án, qua luôn
      $$(api.stage, ".opt").forEach((x, k) => { if (k === correctIdx) x.classList.add("right"); else if (k === sel) x.classList.add("wrong"); });
      if (opts.speakOption) U.say(s.options[correctIdx]);
      api.feedback(ok, ok ? pick(["Chính xác!", "Tuyệt vời!", "Đúng rồi!"], 1)[0] : "Chưa đúng — lát nữa làm lại câu này", ok ? (opts.okDetail || "") : "Đáp án: " + esc(N(s.options[correctIdx])) + (opts.badDetail ? "<br>" + opts.badDetail : ""), { auto: ok && !opts.speakOption ? 1100 : 0, retry: !ok });
    }));
  }

  STEPS.quiz = (s, api) => {
    mcq(s, api, `<div class="label">${esc(s.kicker || "Hiểu câu chuyện")}</div><div class="step-title">${esc(N(s.q))}</div>${s.vn ? `<div class="muted">${esc(N(s.vn))}</div>` : ""}`, s.answer, { neutral: s.neutral });
  };

  STEPS.read = (s, api) => {
    mcq(s, api, `<div class="label">Đọc hiểu</div><div class="card flat" style="line-height:1.65">${esc(s.text)}</div><div class="step-title" style="font-size:18px">${esc(s.q)}</div>`, s.answer, { neutral: s.neutral });
  };

  STEPS.listen = (s, api) => {
    mcq(s, api, `<div class="label">${esc(s.kicker || "Nghe và chọn")}</div><div class="step-title">${esc(s.q || "Bạn nghe thấy gì?")}</div>
      <button class="listen-big" data-p aria-label="Nghe">${icon("play")}</button>
      <div class="row" style="justify-content:center"><button class="chip" data-s>${icon("slow", 'width="16"')} Nghe chậm</button></div>`, s.answer, { neutral: s.neutral, okDetail: s.reveal ? "“" + esc(s.say) + "”" : "", badDetail: s.reveal ? "Câu gốc: “" + esc(s.say) + "”" : "" });
    $(api.stage, "[data-p]").onclick = () => U.say(s.say);
    $(api.stage, "[data-s]").onclick = () => U.say(s.say, { slow: true });
    setTimeout(() => U.say(s.say), 300);
  };

  STEPS.vocab = (s, api) => {
    const v = s.v;
    Store.addCard({ id: "w:" + v.w, en: v.w, vn: v.vn, ipa: v.ipa, ex: v.ex, type: "word" });
    api.stage.innerHTML = `<div class="label">Từ mới · ${esc(s.n)}</div>
      <div class="card vcard">
        <div class="row" style="width:100%"><div class="grow"><div class="vword">${esc(v.w)}</div><div class="ipa">${esc(v.ipa)} · ${esc(v.pos)}</div></div>
        <button class="icon-btn brand" data-p aria-label="Nghe">${icon("play")}</button><button class="icon-btn brand" data-s aria-label="Nghe chậm">${icon("slow")}</button></div>
        <div style="font-size:18px;font-weight:600">${esc(v.vn)}</div>
        <div class="sep" style="width:100%"></div>
        <div class="row" style="width:100%"><div class="grow"><div>${esc(v.ex)}</div><div class="small muted">${esc(v.exvn)}</div></div><button class="icon-btn" data-e aria-label="Nghe câu ví dụ">${icon("play")}</button></div>
      </div>
      <div class="label">Nói thử từ này</div>`;
    $(api.stage, "[data-p]").onclick = () => U.say(v.w);
    $(api.stage, "[data-s]").onclick = () => U.say(v.w, { slow: true });
    $(api.stage, "[data-e]").onclick = () => U.say(v.ex);
    const sp = U.speakRepeat({ text: v.w, soundId: s.sound, onScore: (r) => { api.setButton("Tiếp tục"); s._score = r.overall; } });
    $(sp.el, ".model-row").remove();
    api.stage.appendChild(sp.el);
    setTimeout(() => U.say(v.w), 300);
    api.setButton("Tiếp tục");
  };

  STEPS.match = (s, api) => {
    const items = s.items; // [{en, vn}]
    const L = shuffle(items.map((x, k) => ({ k, t: x.en }))), R = shuffle(items.map((x, k) => ({ k, t: x.vn })));
    api.stage.innerHTML = `<div class="label">Ghép cặp</div><div class="step-title">Chạm để ghép từ với nghĩa</div>
      <div class="match">${L.map((x, r) => `<button class="opt" data-side="L" data-k="${x.k}">${esc(x.t)}</button><button class="opt" data-side="R" data-k="${R[r].k}">${esc(R[r].t)}</button>`).join("")}</div>`;
    let selL = null, selR = null, left = items.length, mistakes = 0;
    api.setButton("Tiếp tục", false);
    $$(api.stage, ".opt").forEach((b) => (b.onclick = () => {
      if (b.dataset.side === "L") { selL = b; U.say(b.textContent); } else selR = b;
      $$(api.stage, ".opt").forEach((x) => x.classList.toggle("sel", x === selL || x === selR));
      if (selL && selR) {
        if (selL.dataset.k === selR.dataset.k) {
          [selL, selR].forEach((x) => { x.classList.remove("sel"); x.classList.add("right"); setTimeout(() => x.classList.add("gone"), 250); });
          U.vibrate(10); left--;
          if (!left) { api.score(Math.max(0, 1 - mistakes / items.length)); U.chime(true); api.setButton("Tiếp tục", true); }
        } else {
          mistakes++;
          const a = selL, c = selR;
          [a, c].forEach((x) => { x.classList.remove("sel"); x.classList.add("wrong"); setTimeout(() => x.classList.remove("wrong"), 450); });
          U.vibrate([20, 30, 20]);
        }
        selL = selR = null;
      }
    }));
  };

  STEPS.phrase = (s, api) => {
    const p = s.p;
    Store.addCard({ id: "p:" + p.en, en: N(p.en), vn: p.vn, type: "phrase" });
    api.stage.innerHTML = `<div class="label">Mẫu câu ${esc(s.n)}</div>
      ${p.note ? `<div class="tip">${icon("bulb", 'width="18"')} ${esc(p.note)}</div>` : ""}`;
    const sp = U.speakRepeat({ text: p.en, vn: p.vn, soundId: s.sound, autoplay: true, onScore: (r) => { s._last = r; api.setButton("Tiếp tục", true, "check"); } });
    api.stage.appendChild(sp.el);
    api.setButton("Bỏ qua", true, "check");
    api.onCheck(() => { if (s._last) api.score(s._last.overall / 100); api.next(); });
  };

  STEPS.speak = (s, api) => {
    api.stage.innerHTML = `<div class="label">${esc(s.kicker || "Đọc to")}</div>`;
    const sp = U.speakRepeat({ text: s.text, vn: s.vn, soundId: s.sound, autoplay: s.autoplay !== false, onScore: (r) => { s._last = r; api.setButton("Tiếp tục", true, "check"); } });
    api.stage.appendChild(sp.el);
    if (s.neutral) {
      api.setButton("Bỏ qua câu này", true, "check");
      api.onCheck(() => { api.score(s._last ? s._last.overall / 100 : 0, s.meta); api.next(); });
    } else {
      api.setButton("Bỏ qua", true, "check");
      api.onCheck(() => { if (s._last) api.score(s._last.overall / 100); api.next(); });
    }
  };

  STEPS.build = (s, api) => {
    const words = N(s.en).split(/\s+/);
    const extra = (s.distract || []).filter((w) => !words.includes(w)).slice(0, 2);
    const bank = shuffle(words.map((w, k) => ({ w, k })).concat(extra.map((w, k) => ({ w, k: 100 + k }))));
    api.stage.innerHTML = `<div class="label">Ghép câu</div><div class="prompt-vn">${esc(N(s.vn))}</div>
      <div class="tiles answer-line" data-ans></div><div class="tiles" data-bank>${bank.map((t, k) => `<button class="tile" data-k="${k}">${esc(t.w)}</button>`).join("")}</div>`;
    const ans = $(api.stage, "[data-ans]");
    const chosen = [];
    api.setButton("Kiểm tra", false, "check");
    $$(api.stage, "[data-bank] .tile").forEach((b) => (b.onclick = () => {
      const k = +b.dataset.k; chosen.push(k); b.classList.add("used");
      const t = el(`<button class="tile">${esc(bank[k].w)}</button>`);
      t.onclick = () => { chosen.splice(chosen.indexOf(k), 1); t.remove(); b.classList.remove("used"); api.enable(chosen.length > 0); };
      ans.appendChild(t); U.say(bank[k].w, { rate: 1 }); api.enable(true);
    }));
    api.onCheck(() => {
      const said = chosen.map((k) => bank[k].w).join(" ");
      const ok = Speech.norm(said).join(" ") === Speech.norm(N(s.en)).join(" ");
      api.score(ok ? 1 : 0);
      U.say(N(s.en));
      api.feedback(ok, ok ? "Chuẩn rồi!" : "Chưa đúng", esc(N(s.en)));
    });
  };

  STEPS.respond = (s, api) => {
    api.stage.innerHTML = `<div class="label">Nói bằng tiếng Anh</div><div class="prompt-vn">${esc(N(s.vn))}</div>
      <button class="chip" data-h style="align-self:flex-start">${icon("eye", 'width="16"')} Xem gợi ý</button><div class="tip" data-hint hidden></div>`;
    $(api.stage, "[data-h]").onclick = () => { const h = $(api.stage, "[data-hint]"); h.hidden = false; h.innerHTML = `<b style="font-family:var(--f-body)">${esc(N(s.model))}</b>`; U.say(s.model); s._hinted = true; };
    let first = true;
    const r = U.speakRespond({ accept: s.accept, model: s.model, goalVn: s.vn, onResult: ({ ok }) => {
      if (first) { api.score(ok ? (s._hinted ? 0.7 : 1) : 0); first = false; }
      api.feedback(ok, ok ? "Nói đúng ý rồi!" : "Chưa đủ ý", ok ? "" : "Có thể nói: " + esc(N(s.model)) + "<br>Bấm micro để thử lại, hoặc Tiếp tục.");
    } });
    api.stage.appendChild(r.el);
    api.setButton("Bỏ qua", true, "check");
    api.onCheck(() => { if (first) api.score(0); api.next(); });
  };

  STEPS.pair = (s, api) => {
    const p = s.pair;
    const target = Math.random() < 0.5 ? "a" : "b";
    api.stage.innerHTML = `<div class="label">Phân biệt âm · ${esc(s.title || "")}</div><div class="step-title">Bạn nghe thấy từ nào?</div>
      <button class="listen-big" data-p aria-label="Nghe">${icon("play")}</button>
      <div class="grid2"><button class="opt" data-k="a" style="text-align:center"><div>${esc(p.a)}</div><div class="ipa small">${esc(p.ipa_a || "")}</div></button>
      <button class="opt" data-k="b" style="text-align:center"><div>${esc(p.b)}</div><div class="ipa small">${esc(p.ipa_b || "")}</div></button></div>`;
    const say = () => U.say(p[target], { rate: 0.85 });
    $(api.stage, "[data-p]").onclick = say;
    setTimeout(say, 300);
    let sel = null;
    api.setButton("Kiểm tra", false, "check");
    $$(api.stage, ".opt").forEach((b) => (b.onclick = () => { sel = b.dataset.k; $$(api.stage, ".opt").forEach((x) => x.classList.toggle("sel", x === b)); api.enable(true); }));
    api.onCheck(() => {
      const ok = sel === target;
      api.score(ok ? 1 : 0);
      $$(api.stage, ".opt").forEach((x) => { x.disabled = true; if (x.dataset.k === target) x.classList.add("right"); else if (x.dataset.k === sel) x.classList.add("wrong"); });
      api.feedback(ok, ok ? "Tai thính đấy!" : "Chưa đúng", "Đó là “" + esc(p[target]) + "”. Bấm từng ô để nghe lại hai từ.");
      $$(api.stage, ".opt").forEach((x) => { x.disabled = false; x.onclick = () => U.say(p[x.dataset.k], { rate: 0.85 }); });
    });
  };

  STEPS.soundintro = (s, api) => {
    const m = s.m;
    api.stage.innerHTML = `<div class="label">Phát âm trọng tâm</div><h1>${esc(m.vn)} <span class="ipa" style="font-size:20px">${esc(m.ipa || "")}</span></h1>
      <div class="card flat col"><b>Vì sao người Việt hay sai?</b><div>${esc(m.why_vn)}</div></div>
      <div class="card flat col"><b>Cách đặt miệng</b>${m.how_vn.map((h, k) => `<div class="row" style="align-items:flex-start"><span class="pill brand">${k + 1}</span><div class="grow">${esc(h)}</div></div>`).join("")}</div>
      <div class="row" style="flex-wrap:wrap;gap:8px">${m.words.slice(0, 6).map((w) => `<button class="chip" data-w="${esc(w)}">${icon("play", 'width="14"')} ${esc(w)}</button>`).join("")}</div>`;
    $$(api.stage, "[data-w]").forEach((b) => (b.onclick = () => U.say(b.dataset.w)));
    api.setButton(s.button || "Luyện ngay");
  };

  STEPS.roleplay = (s, api) => {
    const rp = s.unit.roleplay;
    let t = -1, fails = 0, passed = 0, turnDone = -1;
    api.stage.innerHTML = `<div class="label">Nhiệm vụ nhập vai</div><h2>${esc(rp.title)}</h2>
      <div class="scene"><div class="label">Nhiệm vụ của anh</div><div>${esc(N(rp.goal_vn))}</div><div class="small muted">Nói chuyện với ${esc(rp.partner)} · ${rp.turns.length} lượt</div></div>
      <div data-am></div><div class="chat bubbles"></div><div class="turn-zone col"></div>`;
    const chat = $(api.stage, ".chat"), zone = $(api.stage, ".turn-zone");
    $(api.stage, "[data-am]").appendChild(U.autoMicChip());
    api.setButton("Hoàn thành nhiệm vụ để tiếp tục", false);
    function partnerSay(text, vn) {
      const b = el(`<div class="bub them"><div class="who">${esc(rp.partner)}</div><div class="en">${U.tappable(text, s.unit.vocab)}</div><div class="vn" hidden>${esc(N(vn || ""))}</div><button class="small muted" style="align-self:flex-start;font-weight:600" data-t>Dịch</button></div>`);
      $(b, "[data-t]").onclick = (e) => { e.stopPropagation(); const v = $(b, ".vn"); v.hidden = !v.hidden; };
      b.onclick = (e) => { const w = e.target.closest(".w"); if (w) U.wordSheet(w.dataset.w, N(text), s.unit.vocab); else U.say(text, { who: rp.partner }); };
      chat.appendChild(b);
      return U.say(text, { who: rp.partner });
    }
    function nextTurn() {
      t++; fails = 0;
      if (t >= rp.turns.length) return done();
      const turn = rp.turns[t];
      const spoken = partnerSay(turn.partner, turn.partner_vn);
      zone.innerHTML = `<div class="row" style="gap:8px;flex-wrap:wrap"><button class="chip" data-h>${icon("bulb", 'width="16"')} Gợi ý</button><button class="chip" data-m>${icon("eye", 'width="16"')} Xem câu mẫu</button></div><div class="tip" data-hint hidden></div>`;
      $(zone, "[data-h]").onclick = () => { const h = $(zone, "[data-hint]"); h.hidden = false; h.textContent = N(turn.hint_vn); };
      $(zone, "[data-m]").onclick = () => { const h = $(zone, "[data-hint]"); h.hidden = false; h.innerHTML = esc(N(turn.hint_vn)) + `<br><b style="font-family:var(--f-body)">${esc(N(turn.model))}</b>`; U.say(turn.model); fails = Math.max(fails, 1); };
      const r = U.speakRespond({ accept: turn.accept, model: turn.model, goalVn: turn.hint_vn, context: turn.partner, onResult: ({ ok, said }) => {
        if (ok) {
          if (turnDone === t) return; // tránh qua 2 lượt khi nói 2 lần liên tiếp
          turnDone = t;
          $$(zone, ".mic").forEach((m) => (m.disabled = true));
          const me = el(`<div class="bub me"><div class="who">Anh</div><div class="en">${esc(said)}</div></div>`);
          chat.appendChild(me);
          if (fails === 0) passed++; else passed += 0.5;
          U.chime(true);
          setTimeout(nextTurn, 900);
        } else {
          fails++;
          U.chime(false);
          const h = $(zone, "[data-hint]"); h.hidden = false;
          h.innerHTML = (fails === 1 ? "Chưa đúng ý. Gợi ý: " + esc(N(turn.hint_vn)) : esc(N(turn.hint_vn)) + `<br>Nói theo mẫu: <b style="font-family:var(--f-body)">${esc(N(turn.model))}</b>`) + (fails >= 3 ? `<br><button data-skip>Bỏ qua lượt này →</button>` : "");
          const sk = $(h, "[data-skip]"); if (sk) sk.onclick = () => { chat.appendChild(el(`<div class="bub me"><div class="who">Anh</div><div class="en">${esc(N(turn.model))}</div></div>`)); nextTurn(); };
        }
      } });
      zone.appendChild(r.el);
      zone.scrollIntoView({ behavior: "smooth", block: "end" });
      const myTurn = t;
      spoken.then(() => { if (t === myTurn) U.autoMic(zone); });
    }
    function done() {
      const sc = passed / rp.turns.length;
      api.score(sc);
      zone.innerHTML = `<div class="card col" style="align-items:center;text-align:center">${U.ring(Math.round(sc * 100), 80)}<h3>Hoàn thành nhiệm vụ!</h3><div class="small muted">${Math.round(passed)} / ${rp.turns.length} lượt nói đạt ngay lần đầu hoặc lần hai.</div>${AI.enabled() ? `<div class="small">Muốn nói tự do hơn? Thử mục <b>Nói với AI</b> ở trang chủ.</div>` : ""}</div>`;
      U.chime(true);
      api.setButton("Tiếp tục", true);
    }
    nextTurn();
  };

  STEPS.write = (s, api) => {
    const w = s.unit.writing;
    api.stage.innerHTML = `<div class="label">Viết</div><div class="prompt-vn">${esc(N(w.task_vn))}</div>
      <textarea id="w-${s.unit.id}" placeholder="Viết bằng tiếng Anh… (có thể bấm micro trên bàn phím iPhone để đọc)"></textarea>
      <div class="result col" hidden></div>`;
    const ta = $(api.stage, "textarea");
    api.setButton("Kiểm tra", false, "check");
    ta.oninput = () => api.enable(ta.value.trim().split(/\s+/).length >= 3);
    api.onCheck(async () => {
      const text = ta.value.trim();
      const n = Speech.norm(text);
      const hit = w.keywords.filter((k) => (" " + n.join(" ") + " ").includes(" " + Speech.norm(k).join(" ") + " "));
      let ok = hit.length >= 1 && n.length >= 6;
      const res = $(api.stage, ".result");
      res.hidden = false;
      let detail = "Bài mẫu: " + esc(N(w.model));
      if (AI.enabled()) {
        api.setButton("Đang chấm…", false);
        try {
          const r = await AI.write(N(w.task_vn), N(w.model), text);
          ok = r.score >= 60;
          res.innerHTML = `<div class="card col"><div class="row">${U.ring(r.score, 56)}<div class="grow"><div class="label">Bản đã sửa</div><div>${esc(r.corrected)}</div></div></div>
            ${(r.notes_vn || []).map((x) => `<div class="small">• ${esc(x)}</div>`).join("")}
            <div class="sep"></div><div class="label">Nâng cấp chuyên nghiệp hơn</div><div>${esc(r.upgrade)}</div></div>`;
          detail = "";
        } catch (e) { res.innerHTML = `<div class="tip">Gia sư AI lỗi: ${esc(e.message)}. Đã chấm theo từ khoá.</div>`; }
      } else {
        res.innerHTML = `<div class="tip">${hit.length ? "Có ý chính: " + hit.map(esc).join(", ") + "." : "Chưa thấy ý chính của đề."} Bật Gia sư AI trong Cài đặt để được sửa ngữ pháp từng câu.</div>`;
      }
      api.score(ok ? 1 : 0.4);
      api.feedback(ok, ok ? "Viết tốt!" : "Cần thêm ý", detail);
    });
  };

  /* ===================== DỰNG BÀI HỌC TỪ UNIT ===================== */
  const LESSON_NAMES = ["Câu chuyện", "Mẫu câu", "Nhiệm vụ"];
  Lesson.names = LESSON_NAMES;
  Lesson.build = function (unit, idx) {
    const steps = [];
    const epNo = window.UNITS.indexOf(unit) + 1;
    const allPhrases = unit.phrases;
    const vocab = unit.vocab;
    const vnOpts = (correct, pool) => { const opts = shuffle([correct, ...pick(pool.filter((x) => x !== correct), 3)]); return { options: opts, answer: opts.indexOf(correct) }; };
    if (idx === 0) {
      steps.push({ type: "intro", kicker: "Tập " + epNo + " · " + LESSON_NAMES[0], title: unit.title, vn: unit.vn, scene: unit.story.scene, intro_vn: unit.story.intro_vn, button: "Nghe câu chuyện" });
      steps.push({ type: "dialogue", unit });
      unit.story.quiz.forEach((q) => steps.push({ type: "quiz", ...q }));
      vocab.slice(0, 5).forEach((v, k) => steps.push({ type: "vocab", v, n: k + 1 + "/5", sound: unit.sound }));
      steps.push({ type: "match", items: vocab.slice(0, 5).map((v) => ({ en: v.w, vn: v.vn })) });
      pick(vocab.slice(0, 5), 2).forEach((v) => steps.push({ type: "listen", say: v.ex, q: "Câu này có nghĩa là gì?", reveal: true, ...vnOpts(v.exvn, vocab.map((x) => x.exvn)) }));
    } else if (idx === 1) {
      vocab.slice(5).forEach((v, k) => steps.push({ type: "vocab", v, n: k + 1 + "/5", sound: unit.sound }));
      steps.push({ type: "match", items: vocab.slice(5).map((v) => ({ en: v.w, vn: v.vn })) });
      allPhrases.forEach((p, k) => {
        steps.push({ type: "phrase", p, n: k + 1 + "/" + allPhrases.length, sound: unit.sound });
        if (k === 1 || k === 4) {
          const other = allPhrases.flatMap((x) => x.en.split(/\s+/));
          steps.push({ type: "build", en: p.en, vn: p.vn, distract: pick(other, 4) });
        }
      });
      steps.push({ type: "listen", ...(() => { const p = pick(allPhrases, 1)[0]; return { say: N(p.en), q: "Câu này nghĩa là gì?", reveal: true, ...vnOpts(p.vn, allPhrases.map((x) => x.vn)) }; })() });
      unit.respond.forEach((r) => steps.push({ type: "respond", ...r }));
    } else {
      const m = (window.PRON || []).find((x) => x.id === unit.sound);
      if (m) {
        steps.push({ type: "soundintro", m });
        pick(m.pairs, 3).forEach((pair) => steps.push({ type: "pair", pair, title: m.vn }));
        steps.push({ type: "speak", text: pick(m.sentences, 1)[0], kicker: "Đọc to · " + m.vn, sound: m.id });
      }
      steps.push({ type: "roleplay", unit });
      steps.push({ type: "write", unit });
    }
    return steps;
  };

  Lesson.start = function (unit, idx) {
    const id = unit.id + "-" + (idx + 1);
    Lesson.run({
      steps: Lesson.build(unit, idx),
      onFinish: ({ acc, min }) => {
        const xp = 15 + Math.round(acc / 10);
        Store.addXP(xp);
        Store.lessonDone(id, acc);
        App.celebrate({ title: "Hoàn thành " + LESSON_NAMES[idx].toLowerCase() + "!", sub: "Tập " + (window.UNITS.indexOf(unit) + 1) + ": " + unit.title, acc, xp, min, next: () => App.go("path") });
      }
    });
  };

  /* ===================== BÀI TEST ĐẦU VÀO ===================== */
  const BANDS = [
    { cefr: "Pre-A1", lo: 0, hi: 0.15, t: [10, 115], vn: "Mới bắt đầu", start: 0 },
    { cefr: "A1", lo: 0.15, hi: 0.33, t: [120, 220], vn: "Sơ cấp", start: 0 },
    { cefr: "A2", lo: 0.33, hi: 0.55, t: [225, 545], vn: "Sơ trung cấp", start: 0 },
    { cefr: "B1", lo: 0.55, hi: 0.75, t: [550, 780], vn: "Trung cấp", start: 6 },
    { cefr: "B2", lo: 0.75, hi: 1.01, t: [785, 945], vn: "Trung cao cấp", start: 6 }
  ];
  Lesson.placement = function (onDone) {
    const P = window.PLACEMENT;
    const steps = [];
    const ceiling = (sec, n) => (log) => {
      const items = log.filter((l) => l.meta && l.meta.sec === sec);
      if (items.length < n) return false;
      return items.slice(-n).every((l) => l.v === 0);
    };
    const sec = (key, title, vn, body) => steps.push({ type: "intro", kicker: "Bài kiểm tra đầu vào", title, vn, body, button: "Bắt đầu phần này" });
    sec("vocab", "Phần 1 · Từ vựng", "10 câu, dễ dần đến khó. Không biết thì chọn bừa, đừng lo.");
    P.vocab.slice().sort((a, b) => a.lv - b.lv).forEach((q) => steps.push({ type: "quiz", kicker: "Từ vựng", ...q, neutral: true, meta: { sec: "vocab", lv: q.lv }, skipIf: ceiling("vocab", 3) }));
    sec("grammar", "Phần 2 · Ngữ pháp", "Chọn từ đúng điền vào chỗ trống.");
    P.grammar.slice().sort((a, b) => a.lv - b.lv).forEach((q) => steps.push({ type: "quiz", kicker: "Ngữ pháp", ...q, neutral: true, meta: { sec: "grammar", lv: q.lv }, skipIf: ceiling("grammar", 3) }));
    sec("listening", "Phần 3 · Nghe", "Bật âm lượng. Được nghe lại nhiều lần.");
    P.listening.slice().sort((a, b) => a.lv - b.lv).forEach((q) => steps.push({ type: "listen", ...q, neutral: true, meta: { sec: "listening", lv: q.lv }, skipIf: ceiling("listening", 3) }));
    sec("reading", "Phần 4 · Đọc hiểu", "Đọc đoạn ngắn và trả lời.");
    P.reading.slice().sort((a, b) => a.lv - b.lv).forEach((q) => steps.push({ type: "read", ...q, neutral: true, meta: { sec: "reading", lv: q.lv }, skipIf: ceiling("reading", 2) }));
    sec("speaking", "Phần 5 · Nói", "Đọc to từng câu. Phần quan trọng nhất — máy sẽ chấm phát âm của anh.", `<div class="tip">Ngồi chỗ yên tĩnh, cầm máy cách miệng ~20cm. Lần đầu iPhone sẽ hỏi quyền dùng micro: chọn Cho phép.</div>`);
    P.speaking.forEach((q) => {
      if (q.mode === "read") steps.push({ type: "speak", text: q.text, kicker: "Đọc to câu sau", neutral: true, autoplay: false, meta: { sec: "speaking", lv: q.lv } });
      else steps.push({ type: "freetalk", ...q, meta: { sec: "speaking", lv: q.lv } });
    });
    Lesson.run({
      steps, neutral: true,
      onExit: () => App.go(Store.get().onboarded ? "home" : "home"),
      onFinish: ({ log }) => {
        const bank = { vocab: P.vocab, grammar: P.grammar, listening: P.listening, reading: P.reading, speaking: P.speaking };
        const W = { vocab: 0.2, grammar: 0.2, listening: 0.2, reading: 0.1, speaking: 0.3 };
        const secScore = {};
        Object.keys(bank).forEach((k) => {
          const total = bank[k].reduce((a, q) => a + q.lv, 0);
          const got = log.filter((l) => l.meta && l.meta.sec === k).reduce((a, l) => a + l.v * l.meta.lv, 0);
          secScore[k] = total ? got / total : 0;
        });
        const spoke = log.some((l) => l.meta && l.meta.sec === "speaking" && l.v > 0);
        let wsum = 0, s = 0;
        Object.keys(W).forEach((k) => { if (k === "speaking" && !spoke) return; wsum += W[k]; s += W[k] * secScore[k]; });
        const score = wsum ? s / wsum : 0;
        const band = BANDS.find((b) => score >= b.lo && score < b.hi) || BANDS[0];
        const toeic = Math.round((band.t[0] + ((score - band.lo) / (band.hi - band.lo)) * (band.t[1] - band.t[0])) / 5) * 5;
        const lvl = { cefr: band.cefr, vn: band.vn, toeic: Math.min(990, Math.max(10, toeic)), score: Math.round(score * 100), sections: Object.fromEntries(Object.entries(secScore).map(([k, v]) => [k, Math.round(v * 100)])), spoke, date: Date.now(), startUnit: band.start };
        Store.get().level = lvl; Store.save();
        Store.addXP(30);
        onDone ? onDone(lvl) : App.go("result");
      }
    });
  };

  STEPS.freetalk = (s, api) => {
    api.stage.innerHTML = `<div class="label">Nói tự do</div><div class="prompt-vn">${esc(s.prompt_vn)}</div><div class="muted">${esc(s.prompt_en || "")}</div>
      <div class="tip">Gợi ý: My name is… I'm the director of… My company… I live in… In my free time…</div>`;
    const zone = el(`<div>${U.micZone("Bấm micro, nói 20-30 giây, bấm lại để dừng")}<div class="result" hidden></div></div>`);
    api.stage.appendChild(zone);
    let got = null;
    U.bindMic(zone, async (cap) => {
      const texts = await Speech.transcribe(cap);
      const t = texts[0] || "";
      const n = Speech.norm(t).length;
      const flu = Speech.fluencyFromLevels(cap.levels, n);
      let v = n ? Math.min(1, n / 45) * 0.7 + (flu ? Math.min(1, flu.wpm / 110) * 0.3 : 0.15) : 0;
      if (Store.get().settings.engine === "azure" && Store.get().settings.azureKey && cap.blob) {
        try { const r = await Speech.scoreAzure("", cap); v = (v + r.overall / 100) / 2; } catch (e) {}
      }
      got = Math.max(0, Math.min(1, v));
      const res = $(zone, ".result"); res.hidden = false;
      res.innerHTML = t ? `<div class="small muted">Máy nghe được (${n} từ): “${esc(t)}”</div>` : `<div class="tip">${esc(U.micHelp(cap.error) || "Chưa nghe được. Thử lại nhé.")}</div>`;
      api.setButton("Xem kết quả", true, "check");
    }, { maxMs: 45000, silenceSec: 3, autoStop: true });
    api.setButton("Bỏ qua", true, "check");
    api.onCheck(() => { api.score(got || 0, s.meta); api.next(); });
    // onCheck được gọi một lần; gán lại sau mỗi lần nói
    const reArm = () => api.onCheck(() => { api.score(got || 0, s.meta); api.next(); });
    zone.addEventListener("click", () => setTimeout(reArm, 0));
  };
})();
