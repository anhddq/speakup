/* ui.js — tiện ích giao diện, biểu tượng, bảng trượt, và KHỐI LUYỆN NÓI dùng chung */
(function () {
  const U = {};
  window.U = U;

  U.esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  U.N = (s) => String(s == null ? "" : s).replace(/\{name\}/g, (Store.get().settings.name || "Anh").split(" ").slice(-2).join(" "));
  U.el = (html) => { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  U.$ = (root, sel) => root.querySelector(sel);
  U.$$ = (root, sel) => Array.from(root.querySelectorAll(sel));
  U.shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  U.pick = (a, n) => U.shuffle(a).slice(0, n);
  U.sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  U.vibrate = (p) => { try { navigator.vibrate && navigator.vibrate(p); } catch (e) {} };

  /* Biểu tượng (SVG nét) */
  const P = {
    home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
    path: '<path d="M6 3v4M6 11v2M6 17v4M18 3v18"/><circle cx="6" cy="9" r="2"/><circle cx="6" cy="15" r="2"/>',
    wave: '<path d="M3 12h2M7 8v8M11 5v14M15 8v8M19 10v4M21 12h0"/>',
    cards: '<rect x="3" y="6" width="14" height="14" rx="2"/><path d="M7 3h12a2 2 0 0 1 2 2v12"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
    stop: '<rect x="7" y="7" width="10" height="10" rx="2"/>',
    play: '<path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>',
    slow: '<path d="M11 5 6 9H3v6h3l5 4z"/><path d="M16 12h5"/>',
    me: '<circle cx="12" cy="12" r="9"/><path d="M10 9v6l5-3z"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    check: '<path d="m5 12 5 5L20 7"/>',
    flame: '<path d="M12 3c1 4 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5.5 2 1.5 3 2.5 3C11 9 11 6 12 3z"/>',
    book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/>',
    chat: '<path d="M4 5h16v11H9l-5 4z"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    redo: '<path d="M4 12a8 8 0 1 0 2.3-5.7L4 8.6"/><path d="M4 4v4.6h4.6"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    pen: '<path d="M4 20h4L19 9l-4-4L4 16z"/>',
    bolt: '<path d="M13 3 5 14h6l-1 7 8-11h-6z"/>',
    test: '<path d="M9 3h6M10 3v6L5 19a1.5 1.5 0 0 0 1.3 2h11.4a1.5 1.5 0 0 0 1.3-2L14 9V3"/>',
    head: '<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="7" rx="1.5"/><rect x="17" y="14" width="4" height="7" rx="1.5"/>',
    bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>'
  };
  U.icon = (n, extra = "") => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" ${extra}>${P[n] || ""}</svg>`;

  U.toast = (msg, ms = 2200) => {
    const t = U.el(`<div class="toast" role="status">${U.esc(msg)}</div>`);
    document.body.appendChild(t);
    setTimeout(() => t.remove(), ms);
  };
  U.sheet = (inner, opts = {}) => {
    const bg = U.el(`<div class="sheet-bg"><div class="sheet" role="dialog"></div></div>`);
    const sh = U.$(bg, ".sheet");
    if (typeof inner === "string") sh.innerHTML = inner; else sh.appendChild(inner);
    const close = () => { bg.remove(); Speech.tts.stop(); opts.onClose && opts.onClose(); };
    bg.addEventListener("click", (e) => { if (e.target === bg) close(); });
    document.body.appendChild(bg);
    return { el: sh, close };
  };
  U.ring = (val, size = 64, color) => {
    const r = 26, c = 2 * Math.PI * r, v = Math.max(0, Math.min(100, val || 0));
    const col = color || (v >= 80 ? "var(--good)" : v >= 60 ? "var(--ok)" : "var(--bad)");
    return `<div class="ring" style="width:${size}px;height:${size}px"><svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="${r}" stroke="var(--surface-2)" stroke-width="6" fill="none"/><circle cx="30" cy="30" r="${r}" stroke="${col}" stroke-width="6" fill="none" stroke-linecap="round" stroke-dasharray="${(c * v) / 100} ${c}"/></svg><b>${val == null ? "–" : Math.round(v)}</b></div>`;
  };
  U.scoreClass = (v) => (v >= 80 ? "good" : v >= 60 ? "ok" : "bad");
  U.say = (text, opts) => Speech.tts.speak(U.N(text), opts);

  /* Âm thanh phản hồi đúng/sai (tự tổng hợp, không cần file) */
  U.chime = (good) => {
    try {
      const c = Speech.audioCtx();
      if (c.state === "suspended") c.resume();
      // Đúng: hai nốt kiểu marimba đi lên, sáng mà gọn. Sai: hai nốt trầm đi xuống, nhẹ nhàng (không còi báo lỗi)
      const notes = good ? [[784, 0], [1175, 0.09]] : [[392, 0], [311, 0.16]];
      notes.forEach(([f, d]) => {
        const t = c.currentTime + d, dur = good ? 0.45 : 0.5;
        [1, good ? 4 : 2].forEach((h, k) => {
          const o = c.createOscillator(), g = c.createGain(), lp = c.createBiquadFilter();
          o.type = good ? "sine" : "triangle"; o.frequency.value = f * h;
          lp.type = "lowpass"; lp.frequency.value = good ? 5000 : 900;
          const v = (good ? 0.2 : 0.16) * (k ? 0.18 : 1);
          g.gain.setValueAtTime(0.0001, t);
          g.gain.exponentialRampToValueAtTime(v, t + 0.012);
          g.gain.exponentialRampToValueAtTime(0.0001, t + dur * (k ? 0.4 : 1));
          o.connect(lp).connect(g).connect(c.destination); o.start(t); o.stop(t + dur + 0.05);
        });
      });
    } catch (e) {}
    U.vibrate(good ? 15 : [30, 40, 30]);
  };

  const MIC_HELP = {
    "mic:NotAllowedError": "Micro đang bị chặn. Vào Cài đặt iPhone > Safari > Micro > chọn Cho phép (hoặc bấm 'aA' trên thanh địa chỉ > Cài đặt trang web > Micro).",
    "stt:not-allowed": "Nhận diện giọng nói bị chặn. Bật Cài đặt > Siri > Nghe 'Hey Siri'/Siri, và Cài đặt > Cài đặt chung > Bàn phím > Bật Đọc chính tả.",
    "stt:service-not-allowed": "iPhone chưa bật Đọc chính tả. Vào Cài đặt > Cài đặt chung > Bàn phím > Bật Đọc chính tả, rồi thử lại.",
    "stt:network": "Nhận diện giọng nói cần mạng. Kiểm tra Wi-Fi/4G.",
    "stt:audio-capture": "Không lấy được tiếng từ micro. Thử tắt 'Ghi âm để nghe lại' trong Cài đặt app.",
    conflict: "iPhone không cho vừa ghi âm vừa nhận diện cùng lúc. App đã tự chuyển sang chế độ chỉ nhận diện — bấm micro nói lại nhé (nút 'Giọng mình' sẽ tạm ẩn).",
    unsupported: "Trình duyệt này không hỗ trợ micro. Hãy mở app bằng Safari trên iPhone."
  };
  U.micHelp = (err) => {
    const standalone = navigator.standalone || (window.matchMedia && matchMedia("(display-mode: standalone)").matches);
    const base = MIC_HELP[err] || (err ? "Lỗi micro (" + err + "). Thử lại hoặc vào Tôi › Cài đặt › Kiểm tra micro." : "");
    if (standalone && /^stt:/.test(err || "")) return "Ở chế độ mở từ Màn hình chính, iOS có thể chặn nhận diện giọng nói. Hãy mở app bằng Safari (tab thường), hoặc bật chấm Chuẩn · Azure trong Cài đặt (không phụ thuộc nhận diện của iPhone). " + base;
    return base;
  };

  /* Một lượt thu âm gắn vào nút mic */
  U.bindMic = function (zone, onCaptured, opts = {}) {
    const mic = U.$(zone, ".mic"), live = U.$(zone, ".live"), lvl = U.$(zone, ".lvl");
    let ctl = null, busy = false;
    const setIdle = (txt) => { mic.classList.remove("rec", "busy"); mic.innerHTML = '<span class="lvl"></span>' + U.icon("mic"); if (txt != null) live.textContent = txt; };
    mic.addEventListener("click", async () => {
      if (busy) return;
      if (ctl) { ctl.stop(); return; }
      Speech.tts.stop();
      try { Speech.audioCtx(); } catch (e) {} // mở khoá âm thanh ngay trong cú chạm (iOS)
      mic.classList.add("rec");
      mic.innerHTML = '<span class="lvl"></span>' + U.icon("stop");
      const l2 = U.$(mic, ".lvl");
      live.textContent = "Đang nghe… nói xong sẽ tự dừng";
      ctl = Speech.capture({
        onLevel: (v) => { l2.style.transform = "scale(" + (1 + v * 0.7) + ")"; },
        onPartial: (t) => { live.textContent = t; },
        maxMs: opts.maxMs || 15000, silenceSec: opts.silenceSec, autoStop: opts.autoStop
      });
      const cap = await ctl.done;
      ctl = null; busy = true;
      mic.classList.remove("rec"); mic.classList.add("busy");
      mic.innerHTML = '<span class="lvl"></span>' + U.icon("mic");
      live.textContent = "Đang chấm…";
      try { await onCaptured(cap); }
      catch (e) { live.textContent = "Lỗi: " + e.message; }
      busy = false;
      setIdle(live.textContent === "Đang chấm…" ? "Bấm micro để nói lại" : null);
    });
    return { reset: () => setIdle("") };
  };
  /* Tự bật mic sau khi máy nói xong (chế độ hội thoại). iOS có thể đòi chạm tay: khi đó vẫn bấm nút như thường */
  U.autoMic = (container) => {
    if (Store.get().settings.autoMic === false || !document.body.contains(container)) return;
    const m = U.$(container, ".mic");
    if (m && !m.disabled && !m.classList.contains("rec") && !m.classList.contains("busy")) setTimeout(() => m.click(), 250);
  };
  U.autoMicChip = () => {
    const on = Store.get().settings.autoMic !== false;
    const b = U.el(`<button class="chip ${on ? "on" : ""}">${U.icon("mic", 'width="16"')} Tự bật mic: ${on ? "Bật" : "Tắt"}</button>`);
    b.onclick = () => { const v = Store.get().settings.autoMic === false; Store.setSetting("autoMic", v); b.classList.toggle("on", v); b.lastChild.textContent = " Tự bật mic: " + (v ? "Bật" : "Tắt"); };
    return b;
  };
  U.micZone = (label) => `<div class="mic-zone"><button class="mic" aria-label="Bấm để nói"><span class="lvl"></span>${U.icon("mic")}</button><div class="live">${U.esc(label || "Bấm micro và nói")}</div></div>`;

  /* ---------------------------------------------------------------
     KHỐI NHẠI THEO & CHẤM PHÁT ÂM (kiểu ELSA)
     opts: { text, vn, passScore=60, onScore(res), autoplay, soundId, compact }
     --------------------------------------------------------------- */
  U.speakRepeat = function (opts) {
    const text = U.N(opts.text);
    const root = U.el(`<div class="speak">
      <div class="target">${text.split(/\s+/).map((w, i) => `<span class="w" data-i="${i}">${U.esc(w)}</span>`).join(" ")}</div>
      ${opts.vn ? `<div class="muted">${U.esc(U.N(opts.vn))}</div>` : ""}
      <div class="model-row">
        <button class="btn soft sm" data-a="play">${U.icon("play", 'width="18"')} Nghe mẫu</button>
        <button class="btn soft sm" data-a="slow">${U.icon("slow", 'width="18"')} Chậm</button>
        <button class="btn soft sm" data-a="mine" hidden>${U.icon("me", 'width="18"')} Giọng mình</button>
      </div>
      ${U.micZone("Nghe mẫu rồi bấm micro, đọc to câu trên")}
      <div class="result" hidden></div>
    </div>`);
    let lastCap = null, lastRes = null, tries = 0, myAudio = null;
    U.$(root, '[data-a="play"]').onclick = () => U.say(text);
    U.$(root, '[data-a="slow"]').onclick = () => U.say(text, { slow: true });
    U.$(root, '[data-a="mine"]').onclick = () => { if (lastCap && lastCap.url) { Speech.tts.stop(); myAudio && myAudio.pause(); myAudio = new Audio(lastCap.url); myAudio.play().catch(() => {}); } };
    const resultEl = U.$(root, ".result");
    U.bindMic(root, async (cap) => {
      lastCap = cap;
      const azureOn = Store.get().settings.engine === "azure" && Store.get().settings.azureKey && cap.blob;
      if (!(cap.alts && cap.alts.length) && !azureOn) {
        // Không có chữ nhận diện thì không chấm (tránh điểm ảo)
        if (cap.url) U.$(root, '[data-a="mine"]').hidden = false;
        resultEl.hidden = false;
        resultEl.innerHTML = `<div class="tip">${U.esc(U.micHelp(cap.error) || "Máy chưa nghe được chữ nào. Nói to, rõ, gần micro hơn rồi thử lại.")}</div>`;
        return;
      }
      const res = await Speech.assess(text, cap);
      tries++;
      lastRes = res;
      if (cap.url) U.$(root, '[data-a="mine"]').hidden = false;
      renderResult(res, cap);
      const soundIds = new Set(res.tips.map((t) => t.module).filter(Boolean));
      if (opts.soundId) soundIds.add(opts.soundId);
      Store.logSpeak(res.overall, Array.from(soundIds));
      res.tips.forEach((t) => Store.logSoundError(t.module));
      Store.addXP(2);
      if (res.overall < 60 && res.transcript) Store.addMistake(text, opts.vn, res.overall);
      if (res.overall >= 80) Store.removeMistake(text);
      opts.onScore && opts.onScore(res, tries);
    });
    function renderResult(res, cap) {
      U.$$(root, ".target .w").forEach((s, i) => {
        const tk = res.tokens[i];
        s.className = "w " + (tk ? tk.status : "");
        s.onclick = () => showWord(i, tk);
      });
      const noHear = !res.transcript && res.engine === "basic";
      resultEl.hidden = false;
      resultEl.innerHTML = `
        ${res.warn ? `<div class="tip">${U.esc(res.warn)}</div>` : ""}
        ${noHear ? `<div class="tip">${U.esc(U.micHelp(cap.error) || "Máy chưa nghe rõ. Nói to, rõ và gần micro hơn nhé.")}</div>` : ""}
        <div class="scores">${U.ring(res.overall, 72)}
          <div class="subs">
            <div><span>Chính xác</span><b>${res.accuracy ?? "–"}</b></div>
            <div><span>Trôi chảy</span><b>${res.fluency ?? "–"}</b></div>
            <div><span>Đầy đủ</span><b>${res.completeness ?? "–"}</b></div>
            <div><span>Ngữ điệu</span><b>${res.prosody ?? "–"}</b></div>
          </div></div>
        ${res.transcript ? `<div class="small muted">Máy nghe được: “${U.esc(res.transcript)}”</div>` : ""}
        <div class="word-slot"></div>
        <div class="tips">${res.tips.slice(0, 4).map((t) => `<div class="tip">${t.sound ? `<div><b>/${U.esc(t.sound)}/</b>${t.heard ? ` → máy nghe thành <b>/${U.esc(t.heard)}/</b>` : ""} ${t.word ? `<span class="muted">trong “${U.esc(t.word)}”</span>` : ""}</div>` : ""}<div>${U.esc(t.tip)}</div>${t.module && opts.onOpenSound !== false ? `<button data-mod="${t.module}">Luyện âm này →</button>` : ""}</div>`).join("")}</div>
        ${!res.tips.length && res.overall >= 80 ? `<div class="tip"><b>Rất tốt!</b> Phát âm rõ ràng. Thử nói nhanh và tự nhiên hơn như người bản xứ.</div>` : ""}
        <div class="engine-note">${res.engine === "azure" ? "Chấm chuẩn (Azure): phân tích trực tiếp sóng âm từng âm vị." : "Chấm cơ bản: nhận diện giọng nói + đối chiếu âm vị + đo nhịp nói từ bản ghi âm. Bấm vào từ màu để xem chi tiết. Bật chấm chuẩn trong Cài đặt để chính xác như ELSA."}</div>`;
      U.$$(resultEl, "[data-mod]").forEach((b) => (b.onclick = () => window.App && App.openSound(b.dataset.mod)));
    }
    function showWord(i, tk) {
      U.$$(root, ".target .w").forEach((s) => s.classList.toggle("sel", +s.dataset.i === i));
      const slot = U.$(resultEl, ".word-slot") || resultEl;
      const word = text.split(/\s+/)[i].replace(/[^A-Za-z']/g, "");
      const ph = Speech.phones(word.toLowerCase());
      const ipa = (tk && tk.ipa) || (ph ? Speech.toIPA(ph) : "");
      slot.innerHTML = `<div class="word-pop">
        <div class="row"><div class="grow"><b style="font-size:18px">${U.esc(word)}</b> <span class="ipa">${U.esc(ipa)}</span></div>
        <button class="icon-btn brand" data-w="n" aria-label="Nghe">${U.icon("play")}</button><button class="icon-btn brand" data-w="s" aria-label="Nghe chậm">${U.icon("slow")}</button></div>
        ${tk && tk.phones && tk.phones.length ? `<div class="phones">${tk.phones.map((p) => `<span class="pill ${U.scoreClass(p.score)}">${U.esc(p.p)}${p.heard ? "→" + U.esc(p.heard) : ""}</span>`).join("")}</div>` : ""}
        ${tk && tk.heard && tk.status !== "good" ? `<div class="small">Máy nghe thành: <b>${U.esc(tk.heard)}</b></div>` : ""}
        ${tk && tk.issues && tk.issues.length ? tk.issues.map((is) => `<div class="small">• ${U.esc(is.tip)}</div>`).join("") : (tk && tk.status === "good" ? `<div class="small" style="color:var(--good)">Từ này đọc tốt.</div>` : "")}
      </div>`;
      U.$(slot, '[data-w="n"]').onclick = () => U.say(word);
      U.$(slot, '[data-w="s"]').onclick = () => U.say(word, { slow: true });
    }
    if (opts.autoplay) setTimeout(() => U.say(text), 350);
    return { el: root, get result() { return lastRes; } };
  };

  /* ---------------------------------------------------------------
     KHỐI TRẢ LỜI BẰNG LỜI (đề tiếng Việt → nói tiếng Anh)
     opts: { accept, model, goalVn, context, onResult({ok, said}) }
     --------------------------------------------------------------- */
  U.speakRespond = function (opts) {
    const root = U.el(`<div class="speak">${U.micZone("Bấm micro và nói bằng tiếng Anh")}<div class="result" hidden></div></div>`);
    const resultEl = U.$(root, ".result");
    let attempts = 0;
    U.bindMic(root, async (cap) => {
      const texts = await Speech.transcribe(cap);
      if (!texts.length) {
        resultEl.hidden = false;
        resultEl.innerHTML = `<div class="tip">${U.esc(U.micHelp(cap.error) || "Máy chưa nghe được gì. Nói to, rõ hơn nhé.")}</div>`;
        return;
      }
      attempts++;
      let ok = Speech.matchGroups(texts, opts.accept || []);
      let ai = null;
      if (!ok && AI.enabled()) {
        try { ai = await AI.judge(U.N(opts.context || ""), opts.goalVn || "", texts[0], U.N(opts.model)); ok = !!ai.ok; } catch (e) {}
      }
      const model = U.N(opts.model);
      resultEl.hidden = false;
      resultEl.innerHTML = `
        <div class="small muted">Anh nói: “${U.esc(texts[0])}”</div>
        <div class="tip"><div class="row"><div class="grow"><div class="label">${ok ? "Cách nói hay" : "Câu gợi ý"}</div><b style="font-family:var(--f-body)">${U.esc((ai && ai.better) || model)}</b></div><button class="icon-btn brand" data-a="p">${U.icon("play")}</button></div>
        ${ai && ai.why_vn ? `<div class="small">${U.esc(ai.why_vn)}</div>` : ""}
        <button data-a="drill">Luyện phát âm câu này →</button></div>`;
      const sayIt = (ai && ai.better) || model;
      U.$(resultEl, '[data-a="p"]').onclick = () => U.say(sayIt);
      U.$(resultEl, '[data-a="drill"]').onclick = () => U.drillSheet(sayIt, "");
      opts.onResult && opts.onResult({ ok, said: texts[0], attempts });
    });
    return { el: root };
  };

  /* Bảng trượt luyện nhanh một câu */
  U.drillSheet = function (text, vn, soundId) {
    const box = U.speakRepeat({ text, vn, soundId, autoplay: true });
    const wrap = U.el(`<div class="col"><div class="row"><h2 class="grow">Luyện phát âm</h2><button class="icon-btn" data-x aria-label="Đóng">${U.icon("x")}</button></div></div>`);
    wrap.appendChild(box.el);
    const sh = U.sheet(wrap);
    U.$(wrap, "[data-x]").onclick = sh.close;
    return sh;
  };

  /* Chữ có thể chạm để tra nghĩa */
  U.tappable = function (text, vocab) {
    const vmap = new Map((vocab || []).map((v) => [v.w.toLowerCase(), v]));
    return U.N(text).split(/(\s+)/).map((tok) => {
      if (/^\s+$/.test(tok)) return tok;
      const clean = tok.toLowerCase().replace(/[^a-z']/g, "");
      const known = vmap.has(clean);
      return `<span class="w${known ? " known" : ""}" data-w="${U.esc(clean)}">${U.esc(tok)}</span>`;
    }).join("");
  };
  U.wordSheet = async function (word, sentence, vocab) {
    const v = (vocab || []).find((x) => x.w.toLowerCase() === word);
    await Speech.loadCMU();
    const ph = Speech.phones(word);
    const box = U.el(`<div class="col">
      <div class="row"><div class="grow"><div class="vword">${U.esc(word)}</div><div class="ipa">${U.esc((v && v.ipa) || (ph ? Speech.toIPA(ph) : ""))}</div></div>
      <button class="icon-btn brand" data-a="n">${U.icon("play")}</button><button class="icon-btn brand" data-a="s">${U.icon("slow")}</button></div>
      <div class="mean">${v ? `<b>${U.esc(v.vn)}</b><div class="small muted">${U.esc(v.ex)} — ${U.esc(v.exvn)}</div>` : (AI.enabled() ? '<span class="muted">Đang hỏi gia sư AI…</span>' : '<span class="muted small">Từ này không nằm trong danh sách từ vựng bài. Bật Gia sư AI trong Cài đặt để tra mọi từ.</span>')}</div>
    </div>`);
    U.$(box, '[data-a="n"]').onclick = () => U.say(word);
    U.$(box, '[data-a="s"]').onclick = () => U.say(word, { slow: true });
    U.sheet(box);
    U.say(word);
    if (!v && AI.enabled()) {
      try { const r = await AI.explain(word, sentence); U.$(box, ".mean").innerHTML = `<b>${U.esc(r.vn)}</b><div class="small muted">${U.esc(r.example)} — ${U.esc(r.example_vn)}</div>`; }
      catch (e) { U.$(box, ".mean").textContent = "Không tra được: " + e.message; }
    }
  };
})();
