/* app.js — các màn hình chính, điều hướng, khởi động */
(function () {
  const { esc, el, $, $$, N, icon } = U;
  const App = {};
  window.App = App;
  const appEl = document.getElementById("app");
  const TABS = [
    { id: "home", label: "Hôm nay", icon: "home" },
    { id: "path", label: "Lộ trình", icon: "path" },
    { id: "lab", label: "Phát âm", icon: "wave" },
    { id: "review", label: "Ôn tập", icon: "cards" },
    { id: "me", label: "Tôi", icon: "user" }
  ];
  let current = "home";

  App.go = function (id, params) {
    Speech.tts.stop();
    current = id;
    appEl.innerHTML = "";
    const fn = SCREENS[id] || SCREENS.home;
    const screen = el(`<div class="screen"><div class="wrap"></div></div>`);
    appEl.appendChild(screen);
    fn($(screen, ".wrap"), params || {}, screen);
    if (TABS.some((t) => t.id === id)) appEl.appendChild(tabBar(id));
    else screen.style.paddingBottom = "calc(var(--sb) + 32px)";
    try { history.replaceState(history.state, "", "#" + id); } catch (e) {}
    if (id === "home") installBanner($(screen, ".wrap"));
  };
  const standalone = () => navigator.standalone || (window.matchMedia && matchMedia("(display-mode: standalone)").matches);
  // Gợi ý cài ra Màn hình chính: mở như app thật, không còn thanh Safari, không quẹt nhầm thoát
  function installBanner(wrap) {
    if (standalone() || Store.get().settings.hideInstall) return;
    const b = el(`<div class="card col" style="gap:6px;border:1.5px solid var(--brand)">
      <div class="row" style="justify-content:space-between"><b>Cài SpeakUp ra màn hình chính</b><button class="small muted" data-x>Ẩn</button></div>
      <div class="small">Trong Safari: bấm nút <b>Chia sẻ</b> (ô vuông có mũi tên lên) › <b>Thêm vào MH chính</b> › Thêm. Từ đó mở bằng icon SpeakUp: toàn màn hình như app thật, không còn quẹt nhầm là thoát.</div>
      <div class="small muted">Nếu mở từ icon mà micro không nhận giọng, mở lại bằng Safari và báo em.</div></div>`);
    $(b, "[data-x]").onclick = () => { Store.setSetting("hideInstall", true); b.remove(); };
    wrap.prepend(b);
  }
  // Chặn quẹt "Quay lại" của Safari làm thoát app: quẹt = quay lại trong app
  function guardBack() {
    try {
      history.replaceState({ root: 1 }, "", location.href);
      history.pushState({ g: 1 }, "", location.href);
      window.addEventListener("popstate", () => {
        history.pushState({ g: 1 }, "", location.href);
        const x = document.querySelector(".lesson-top [data-x]");
        if (document.querySelector(".sheet-bg, .sheet")) return;
        if (x) x.click();
        else if (current !== "home" && current !== "onboard") App.go("home");
      });
    } catch (e) {}
  }
  function tabBar(active) {
    const due = Store.dueCards().length;
    const t = el(`<nav class="tabs">${TABS.map((x) => `<button class="${x.id === active ? "on" : ""}" data-t="${x.id}" aria-label="${x.label}">${icon(x.icon)}${x.id === "review" && due ? `<span class="badge">${due > 99 ? "99+" : due}</span>` : ""}<span>${x.label}</span></button>`).join("")}</nav>`);
    $$(t, "button").forEach((b) => (b.onclick = () => App.go(b.dataset.t)));
    return t;
  }
  const backHeader = (title, to = "home", sub = "") => `<div class="row"><button class="icon-btn" data-back="${to}" aria-label="Quay lại">${icon("back")}</button><div class="grow"><h2>${esc(title)}</h2>${sub ? `<div class="small muted">${esc(sub)}</div>` : ""}</div></div>`;
  function bindBack(root) { $$(root, "[data-back]").forEach((b) => (b.onclick = () => App.go(b.dataset.back))); }

  const UNITS = () => window.UNITS || [];
  function nextLesson() {
    const s = Store.get();
    const start = s.level ? s.level.startUnit || 0 : 0;
    const list = UNITS();
    for (let pass = 0; pass < 2; pass++) {
      for (let u = pass ? 0 : start; u < list.length; u++) {
        for (let k = 0; k < 3; k++) if (!(s.lessons[list[u].id + "-" + (k + 1)] || {}).done) return { unit: list[u], idx: k, uIdx: u };
      }
    }
    return { unit: list[0], idx: 0, uIdx: 0, allDone: true };
  }
  const goalXP = () => Math.max(20, Store.get().settings.dailyMin * 2);

  /* =============================== MÀN HÌNH =============================== */
  const SCREENS = {};

  SCREENS.home = (w) => {
    const s = Store.get();
    if (!s.onboarded) return App.go("onboard");
    const name = s.settings.name || "";
    const nl = nextLesson();
    const day = Store.day();
    const due = Store.dueCards().length;
    const weak = Store.weakestSound() || (nl.unit && nl.unit.sound) || "final-consonants";
    const weakM = (window.PRON || []).find((m) => m.id === weak);
    const hr = new Date().getHours();
    const greet = hr < 11 ? "Chào buổi sáng" : hr < 18 ? "Chào buổi chiều" : "Chào buổi tối";
    w.innerHTML = `
      <div class="hello"><div><div class="muted small">${greet}</div><h1>${esc(name || "anh")}</h1></div>
        <div class="streak" title="Chuỗi ngày học">${icon("flame")}<span>${Store.streakAlive()}</span></div></div>
      <div class="card row">${U.ring(Math.min(100, (day.xp / goalXP()) * 100), 64, "var(--gold)")}
        <div class="grow"><b>Mục tiêu hôm nay</b><div class="small muted">${day.xp}/${goalXP()} XP · ${day.min} phút · ${day.speak.length} lượt nói</div></div></div>
      ${!s.level ? `<button class="card row" data-a="test" style="text-align:left;box-shadow:0 0 0 2px var(--gold),var(--shadow)"><div class="icon-btn" style="background:var(--gold-soft);color:var(--gold)">${icon("test")}</div><div class="grow"><b>Làm bài test đầu vào</b><div class="small muted">10-12 phút · biết trình độ thật và nên học từ đâu</div></div>${icon("arrow", 'width="20"')}</button>` : ""}
      <div class="hero-card">
        <svg class="wave" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">${'<path d="M3 12h2M7 8v8M11 5v14M15 8v8M19 10v4"/>'}</svg>
        <div class="label">${nl.allDone ? "Ôn lại" : "Học tiếp"} · Tập ${nl.uIdx + 1}</div>
        <div><h2>${esc(nl.unit.title)}</h2><div class="ep">${esc(nl.unit.vn)} · Bài ${nl.idx + 1}: ${Lesson.names[nl.idx]}</div></div>
        <div class="small" style="opacity:.9">${esc(nl.unit.goal_vn)}</div>
        <button class="btn block" data-a="cont">${icon("arrow", 'width="20"')} Bắt đầu</button>
      </div>
      <div class="quick">
        <button data-a="talk">${icon("chat")}<b>Nói với AI</b><span class="small muted">${AI.enabled() ? "Hội thoại tự do theo tình huống" : "Nhập vai theo kịch bản"}</span></button>
        <button data-a="sound">${icon("target")}<b>Luyện âm yếu</b><span class="small muted">${esc(weakM ? weakM.vn : "Phát âm")}</span></button>
        <button data-a="review">${icon("cards")}<b>Ôn từ & câu</b><span class="small muted">${due ? due + " thẻ đến hạn" : "Chưa có thẻ đến hạn"}</span></button>
        <button data-a="shadow">${icon("head")}<b>Nhại 3 phút</b><span class="small muted">Shadowing câu công sở</span></button>
      </div>
      ${s.level ? `<div class="card flat row"><div class="grow"><div class="label">Trình độ hiện tại</div><b>${esc(s.level.cefr)} · ${esc(s.level.vn)}</b><div class="small muted">TOEIC ước tính ~${s.level.toeic}</div></div><button class="btn ghost sm" data-a="me">Chi tiết</button></div>` : ""}`;
    const A = (k, fn) => { const b = $(w, `[data-a="${k}"]`); if (b) b.onclick = fn; };
    A("test", () => Lesson.placement());
    A("cont", () => Lesson.start(nl.unit, nl.idx));
    A("talk", () => App.go("talk"));
    A("sound", () => App.openSound(weak));
    A("review", () => App.go("review"));
    A("shadow", () => App.shadow());
    A("me", () => App.go("me"));
  };

  SCREENS.path = (w) => {
    const s = Store.get();
    const nl = nextLesson();
    const levels = [{ n: 1, t: "Cấp 1 · Khởi động", d: "A1–A2 · giao tiếp cơ bản nơi công sở" }, { n: 2, t: "Cấp 2 · Đi làm", d: "A2–B1 · họp, email, thuyết trình, đàm phán" }];
    w.innerHTML = `<div><h1>Lộ trình</h1><div class="muted">12 tập — một câu chuyện liền mạch: anh hợp tác với tập đoàn Northstar Global.</div></div>`;
    levels.forEach((L) => {
      w.appendChild(el(`<div class="level-head"><h3>${L.t}</h3><span class="small muted">${L.d}</span></div>`));
      UNITS().filter((u) => u.level === L.n).forEach((u) => {
        const ui = UNITS().indexOf(u);
        const done = [0, 1, 2].map((k) => (s.lessons[u.id + "-" + (k + 1)] || {}));
        const card = el(`<div class="unit ${nl.unit === u && !nl.allDone ? "rec" : ""}">
          <div class="row"><div class="grow"><div class="ep">Tập ${ui + 1}${nl.unit === u && !nl.allDone ? " · Đang học" : ""}</div><h3>${esc(u.title)}</h3><div class="small muted">${esc(u.vn)}</div></div>
          ${done.every((d) => d.done) ? `<span class="pill good">${icon("check", 'width="14"')} Xong</span>` : ""}</div>
          <div class="small">${esc(u.goal_vn)}</div>
          <div class="lessons3">${["book", "chat", "target"].map((ic, k) => `<button data-k="${k}" class="${done[k].done ? "done" : ""}">${icon(done[k].done ? "check" : ic)}<span>${Lesson.names[k]}</span>${done[k].best ? `<span class="small">${done[k].best}%</span>` : ""}</button>`).join("")}</div>
        </div>`);
        $$(card, ".lessons3 button").forEach((b) => (b.onclick = () => Lesson.start(u, +b.dataset.k)));
        w.appendChild(card);
      });
    });
    w.appendChild(el(`<div class="card flat small muted">Mỗi tập 3 bài: <b>Câu chuyện</b> (nghe hội thoại, từ mới) → <b>Mẫu câu</b> (nhại, ghép câu, tự nói) → <b>Nhiệm vụ</b> (phát âm trọng tâm, nhập vai, viết). Học theo thứ tự là tốt nhất, nhưng anh có thể mở bất kỳ bài nào.</div>`));
    setTimeout(() => { const r = $(w, ".unit.rec"); r && r.scrollIntoView({ block: "center" }); }, 50);
  };

  SCREENS.lab = (w) => {
    const PR = window.PRON || [];
    w.innerHTML = `<div><h1>Phát âm</h1><div class="muted">12 lỗi phát âm người Việt hay mắc nhất. Điểm của anh được cập nhật sau mỗi lượt nói.</div></div>
      <div class="col">${PR.map((m) => { const sc = Store.soundScore(m.id); return `<button class="card row" data-m="${m.id}" style="text-align:left">
        <div class="grow"><b>${esc(m.vn)}</b> <span class="ipa small">${esc(m.ipa || "")}</span><div class="small muted">${esc(m.title)}</div></div>
        ${sc == null ? `<span class="pill brand">Mới</span>` : `<span class="pill ${U.scoreClass(sc)}">${sc}</span>`}</button>`; }).join("")}</div>`;
    $$(w, "[data-m]").forEach((b) => (b.onclick = () => App.openSound(b.dataset.m)));
  };

  App.openSound = function (id) { App.go("sound", { id }); };
  SCREENS.sound = (w, p) => {
    const m = (window.PRON || []).find((x) => x.id === p.id) || window.PRON[0];
    const sc = Store.soundScore(m.id);
    w.innerHTML = `${backHeader(m.vn, "lab", m.title)}
      <div class="card col"><div class="row"><div class="grow"><div class="label">Âm mục tiêu</div><div style="font-size:26px;font-family:var(--f-ipa);font-weight:600">${esc(m.ipa || "Nhấn & ngữ điệu")}</div></div>${U.ring(sc, 60)}</div>
        <div>${esc(m.why_vn)}</div></div>
      <div class="card col"><b>Cách đặt miệng</b>${m.how_vn.map((h, k) => `<div class="row" style="align-items:flex-start"><span class="pill brand">${k + 1}</span><div class="grow">${esc(h)}</div></div>`).join("")}</div>
      <button class="btn block" data-a="drill">${icon("bolt", 'width="20"')} Bài luyện 5 phút</button>
      <div class="label">Cặp từ dễ nhầm — chạm để nghe</div>
      <div class="col">${m.pairs.map((pr) => `<div class="card flat row"><button class="grow row" data-say="${esc(pr.a)}" style="text-align:left"><b>${esc(pr.a)}</b><span class="ipa small">${esc(pr.ipa_a || "")}</span></button><span class="muted">vs</span><button class="grow row" data-say="${esc(pr.b)}" style="justify-content:flex-end"><b>${esc(pr.b)}</b><span class="ipa small">${esc(pr.ipa_b || "")}</span></button></div>`).join("")}</div>
      <div class="label">Từ & câu — chạm để luyện nói</div>
      <div class="col">${m.words.concat(m.sentences).map((t) => `<button class="card flat row" data-drill="${esc(t)}" style="text-align:left"><div class="grow">${esc(t)}</div>${icon("mic", 'width="20"')}</button>`).join("")}</div>`;
    bindBack(w);
    $$(w, "[data-say]").forEach((b) => (b.onclick = () => U.say(b.dataset.say, { rate: 0.85 })));
    $$(w, "[data-drill]").forEach((b) => (b.onclick = () => U.drillSheet(b.dataset.drill, "", m.id)));
    $(w, '[data-a="drill"]').onclick = () => App.soundDrill(m);
  };
  App.soundDrill = function (m) {
    const steps = [{ type: "soundintro", m, button: "Bắt đầu" }];
    U.pick(m.pairs, 4).forEach((pair) => steps.push({ type: "pair", pair, title: m.vn }));
    U.pick(m.words, 3).forEach((t) => steps.push({ type: "speak", text: t, kicker: "Đọc to · " + m.vn, sound: m.id }));
    U.pick(m.sentences, 2).forEach((t) => steps.push({ type: "speak", text: t, kicker: "Đọc to cả câu", sound: m.id }));
    Lesson.run({ steps, onExit: () => App.openSound(m.id), onFinish: ({ acc, min }) => { const xp = 10 + Math.round(acc / 10); Store.addXP(xp); App.celebrate({ title: "Xong bài luyện âm!", sub: m.vn, acc, xp, min, next: () => App.openSound(m.id) }); } });
  };

  /* Nhại theo (shadowing) — câu công sở từ mọi tập */
  App.shadow = function () {
    const all = UNITS().flatMap((u) => u.phrases.map((p) => ({ ...p, sound: u.sound })));
    const steps = [{ type: "intro", kicker: "Shadowing", title: "Nhại theo 3 phút", vn: "Nghe câu mẫu, nói NGAY theo đúng nhịp, lên xuống giọng như người bản xứ. Phương pháp các app như Cake, ELSA dùng để luyện nói trôi chảy.", button: "Bắt đầu" }];
    U.pick(all, 6).forEach((p) => steps.push({ type: "speak", text: p.en, vn: p.vn, kicker: "Nghe rồi nhại theo", sound: p.sound }));
    Lesson.run({ steps, onExit: () => App.go("home"), onFinish: ({ acc, min }) => { const xp = 8 + Math.round(acc / 10); Store.addXP(xp); App.celebrate({ title: "Nhại theo xong!", sub: "6 câu công sở", acc, xp, min, next: () => App.go("home") }); } });
  };

  SCREENS.review = (w) => {
    const due = Store.dueCards();
    const total = Object.keys(Store.get().cards).length;
    const mist = Store.get().mistakes;
    w.innerHTML = `<div><h1>Ôn tập</h1><div class="muted">Lặp lại ngắt quãng: thẻ nào nhớ chắc sẽ hiện thưa dần, thẻ hay quên hiện lại sớm.</div></div>
      <div class="card row"><div class="grow"><div class="stat"><b>${due.length}</b><span class="small muted">thẻ đến hạn hôm nay · tổng ${total} thẻ</span></div></div><button class="btn" data-a="go" ${due.length ? "" : "disabled"}>Ôn ngay</button></div>
      <h3>Câu nói chưa chuẩn <span class="muted small">(${mist.length})</span></h3>
      <div class="col">${mist.length ? mist.slice(0, 30).map((m, k) => `<button class="card flat row" data-k="${k}" style="text-align:left"><div class="grow"><div>${esc(m.en)}</div>${m.vn ? `<div class="small muted">${esc(m.vn)}</div>` : ""}</div><span class="pill ${U.scoreClass(m.score)}">${m.score}</span></button>`).join("") : `<div class="card flat small muted">Câu nào anh nói dưới 60 điểm sẽ tự vào đây để luyện lại. Đạt từ 80 điểm sẽ tự rời danh sách.</div>`}</div>`;
    $$(w, "[data-k]").forEach((b) => (b.onclick = () => { const m = mist[+b.dataset.k]; U.drillSheet(m.en, m.vn).el; }));
    const go = $(w, '[data-a="go"]'); if (go) go.onclick = () => App.reviewSession();
  };
  App.reviewSession = function () {
    const cards = Store.dueCards().slice(0, 20);
    const steps = cards.map((c) => ({ type: "card", c }));
    Lesson.run({ steps, onExit: () => App.go("review"), onFinish: ({ acc, min }) => { const xp = 5 + cards.length; Store.addXP(xp); App.celebrate({ title: "Ôn tập xong!", sub: cards.length + " thẻ", acc, xp, min, next: () => App.go("review") }); } });
  };
  Lesson.STEPS.card = (s, api) => {
    const c = s.c;
    api.stage.innerHTML = `<div class="label">${c.type === "word" ? "Từ vựng" : c.type === "phrase" ? "Mẫu câu" : "Câu cần luyện"}</div>
      <div class="card col" style="min-height:150px;justify-content:center"><div class="prompt-vn">${esc(c.vn || "(Nghe và nói lại)")}</div>
        <div data-ans hidden><div class="sep"></div><div class="row"><div class="grow"><div class="vword" style="font-size:${c.en.length > 20 ? 21 : 30}px">${esc(c.en)}</div>${c.ipa ? `<div class="ipa">${esc(c.ipa)}</div>` : ""}</div><button class="icon-btn brand" data-p>${icon("play")}</button></div></div></div>
      <div class="small muted" data-help>Nói câu tiếng Anh, hoặc bấm “Xem đáp án”.</div>
      ${U.micZone("Bấm micro và nói bằng tiếng Anh")}
      <div class="grid2" data-grades hidden>
        <button class="btn bad sm" data-g="0">Quên</button><button class="btn ghost sm" data-g="1">Khó</button>
        <button class="btn good sm" data-g="2">Nhớ</button><button class="btn soft sm" data-g="3">Dễ</button></div>`;
    if (!c.vn) setTimeout(() => U.say(c.en), 300);
    const reveal = (msg) => { $(api.stage, "[data-ans]").hidden = false; $(api.stage, "[data-grades]").hidden = false; if (msg) $(api.stage, "[data-help]").innerHTML = msg; U.say(c.en); api.setButton("Chọn mức độ nhớ ở trên", false); };
    $(api.stage, "[data-p]").onclick = () => U.say(c.en);
    api.setButton("Xem đáp án", true, "check");
    api.onCheck(() => reveal());
    U.bindMic(api.stage, async (cap) => {
      const t = (await Speech.transcribe(cap))[0] || "";
      const a = Speech.norm(t).join(" "), b = Speech.norm(c.en).join(" ");
      const sim = b ? Speech.phoneSim(a.replace(/ /g, ""), b.replace(/ /g, "")) : 0;
      const ok = a === b || sim >= 0.8 || (a.includes(b) && b.length > 2);
      U.chime(ok);
      reveal(t ? (ok ? `<span style="color:var(--good);font-weight:700">Đúng rồi!</span> Anh nói: “${esc(t)}”` : `Anh nói: “${esc(t)}” — chưa khớp.`) : esc(U.micHelp(cap.error) || "Chưa nghe rõ."));
    });
    $$(api.stage, "[data-g]").forEach((b) => (b.onclick = () => { Store.grade(c.id, +b.dataset.g); api.score(+b.dataset.g >= 2 ? 1 : +b.dataset.g === 1 ? 0.5 : 0); api.next(); }));
  };

  /* ---------------------------- NÓI VỚI AI ---------------------------- */
  const SCENARIOS = [
    { id: "intro", t: "Tự giới thiệu ở sự kiện networking", vn: "Gặp một doanh nhân nước ngoài tại sự kiện", en: "a networking event in Ho Chi Minh City; you meet the learner for the first time", role: "Sarah, an Australian business consultant" },
    { id: "client", t: "Giới thiệu công ty cho khách hàng", vn: "Khách hỏi về công ty và sản phẩm của anh", en: "a first meeting where a potential client asks about the learner's company and products", role: "Mark, a purchasing manager from the US" },
    { id: "nego", t: "Đàm phán giá", vn: "Nhà cung cấp chào giá cao, anh muốn giảm", en: "a price negotiation; you are a supplier, the learner wants a better price", role: "Linda, sales manager of a packaging supplier" },
    { id: "interview", t: "Phỏng vấn tuyển nhân sự", vn: "Anh phỏng vấn một ứng viên nước ngoài", en: "a job interview; the learner is the interviewer and director, you are the candidate", role: "Tom, a candidate for a marketing manager job" },
    { id: "small", t: "Chuyện phiếm giờ nghỉ", vn: "Cuối tuần, sở thích, gia đình, du lịch", en: "a relaxed coffee-break chat with a foreign colleague about weekends, hobbies and travel", role: "Jake, a friendly colleague from Canada" },
    { id: "complaint", t: "Khách phàn nàn", vn: "Đơn hàng giao trễ, khách không vui", en: "a phone call where you are an unhappy client because an order is late; the learner must apologize and offer a solution", role: "Mr. Brown, an unhappy client" },
    { id: "hotel", t: "Nhận phòng khách sạn", vn: "Đi công tác, check-in và yêu cầu dịch vụ", en: "a hotel front desk during a business trip", role: "Anna, a hotel receptionist" },
    { id: "restaurant", t: "Mời khách ăn tối", vn: "Giới thiệu món Việt, gọi món, thanh toán", en: "a business dinner at a Vietnamese restaurant; the learner hosts you", role: "Peter, a visiting partner from Germany" },
    { id: "present", t: "Thuyết trình ý tưởng", vn: "Trình bày kế hoạch, trả lời câu hỏi", en: "a short meeting where the learner pitches a new project idea and you ask questions", role: "Grace, an investor" },
    { id: "free", t: "Nói tự do về một ngày của anh", vn: "Kể chuyện công việc, cuộc sống", en: "a friendly chat about the learner's day, work and life", role: "Emily, a friendly English tutor" }
  ];
  SCREENS.talk = (w) => {
    const ai = AI.enabled();
    w.innerHTML = `${backHeader("Nói với AI", "home", ai ? "Gia sư AI nhập vai, sửa câu sau mỗi lượt" : "Nhập vai theo kịch bản 12 tập")}
      ${ai ? "" : `<div class="tip">Chưa bật Gia sư AI. Anh vẫn luyện nhập vai theo kịch bản bên dưới. Muốn nói <b>tự do bất kỳ chủ đề</b> như Praktika/Speak: vào <b>Tôi › Cài đặt</b> dán Claude API key.</div>`}
      ${ai ? `<div class="label">Chọn tình huống</div><div class="col">${SCENARIOS.map((s) => `<button class="card row" data-s="${s.id}" style="text-align:left"><div class="grow"><b>${esc(s.t)}</b><div class="small muted">${esc(s.vn)}</div></div>${icon("arrow", 'width="20"')}</button>`).join("")}
        <div class="card col"><b>Tình huống của riêng anh</b><input type="text" id="custom-scn" placeholder="VD: gọi điện mời đối tác Hàn Quốc dự khai trương"><button class="btn soft" data-a="custom">Bắt đầu</button></div></div>` : ""}
      <div class="label">Nhập vai theo kịch bản</div>
      <div class="col">${UNITS().map((u, k) => `<button class="card flat row" data-u="${k}" style="text-align:left"><div class="grow"><b>${esc(u.roleplay.title)}</b><div class="small muted">Tập ${k + 1} · với ${esc(u.roleplay.partner)}</div></div>${icon("mic", 'width="20"')}</button>`).join("")}</div>`;
    bindBack(w);
    $$(w, "[data-s]").forEach((b) => (b.onclick = () => App.go("talkrun", { scn: SCENARIOS.find((x) => x.id === b.dataset.s) })));
    const c = $(w, '[data-a="custom"]');
    if (c) c.onclick = () => { const v = $(w, "#custom-scn").value.trim(); if (!v) return U.toast("Nhập tình huống trước"); App.go("talkrun", { scn: { t: v, vn: "", en: "Learner's custom scenario (in Vietnamese or English): " + v, role: "the most suitable person for this scenario" } }); };
    $$(w, "[data-u]").forEach((b) => (b.onclick = () => {
      const u = UNITS()[+b.dataset.u];
      Lesson.run({ steps: [{ type: "roleplay", unit: u }], onExit: () => App.go("talk"), onFinish: ({ acc, min }) => { Store.addXP(10); App.celebrate({ title: "Xong nhập vai!", sub: u.roleplay.title, acc, xp: 10, min, next: () => App.go("talk") }); } });
    }));
  };
  SCREENS.talkrun = (w, p) => {
    const scn = p.scn;
    const hist = [];
    const t0 = Date.now();
    w.innerHTML = `${backHeader(scn.t, "talk", scn.role ? "AI vai: " + scn.role : "")}
      <div class="chat bubbles"></div><div class="typing" hidden>Đang trả lời…</div>
      <div class="card col" style="position:sticky;bottom:calc(var(--sb) + 8px)">${U.micZone("Bấm micro để trả lời")}
      <div class="row" style="justify-content:space-between"><button class="chip" data-a="type">${icon("pen", 'width="16"')} Gõ chữ</button><button class="chip" data-a="end">Kết thúc & nhận xét</button></div></div>`;
    bindBack(w);
    const chat = $(w, ".chat"), typing = $(w, ".typing");
    chat.before(U.autoMicChip());
    function addPartner(r) {
      const b = el(`<div class="bub them"><div class="who">${esc((scn.role || "AI").split(",")[0])}</div><div class="en">${esc(r.reply)}</div><div class="vn" hidden>${esc(r.reply_vn || "")}</div><div class="row" style="gap:12px"><button class="small muted" style="font-weight:600" data-t>Dịch</button><button class="small muted" style="font-weight:600" data-d>Luyện câu này</button></div></div>`);
      $(b, "[data-t]").onclick = (e) => { e.stopPropagation(); $(b, ".vn").hidden = !$(b, ".vn").hidden; };
      $(b, "[data-d]").onclick = (e) => { e.stopPropagation(); U.drillSheet(r.reply, r.reply_vn); };
      b.onclick = () => U.say(r.reply, { who: "David" });
      chat.appendChild(b);
      U.say(r.reply, { who: "David" }).then(() => U.autoMic(w));
      b.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
    async function send(text) {
      const me = el(`<div class="bub me"><div class="who">Anh</div><div class="en">${esc(text)}</div></div>`);
      chat.appendChild(me);
      hist.push({ role: "user", content: text });
      typing.hidden = false;
      try {
        const r = await AI.talk(scn, hist);
        typing.hidden = true;
        if (r.better && Speech.norm(r.better).join(" ") !== Speech.norm(text).join(" ")) {
          const fx = el(`<div class="bub-better"><b>Nói hay hơn:</b> ${esc(r.better)}${r.why_vn ? `<div class="small muted">${esc(r.why_vn)}</div>` : ""}<button class="small" style="font-weight:700;color:var(--brand)">Luyện câu này →</button></div>`);
          $(fx, "button").onclick = () => U.drillSheet(r.better, "");
          chat.appendChild(fx);
          Store.addCard({ id: "m:" + r.better, en: r.better, vn: r.why_vn || "", type: "sentence" });
        }
        hist.push({ role: "assistant", content: r.reply });
        addPartner(r);
        Store.addXP(3);
      } catch (e) { typing.hidden = true; U.toast("Lỗi AI: " + e.message, 3500); hist.pop(); }
    }
    U.bindMic(w, async (cap) => {
      const texts = await Speech.transcribe(cap);
      if (!texts.length) { U.toast(U.micHelp(cap.error) || "Chưa nghe rõ, nói lại nhé", 3000); return; }
      await send(texts[0]);
    }, { maxMs: 30000, silenceSec: 2 });
    $(w, '[data-a="type"]').onclick = () => {
      const sh = U.sheet(`<h3>Gõ câu trả lời</h3><textarea id="talk-type"></textarea><button class="btn block" data-ok>Gửi</button>`);
      $(sh.el, "[data-ok]").onclick = () => { const v = $(sh.el, "textarea").value.trim(); sh.close(); if (v) send(v); };
    };
    $(w, '[data-a="end"]').onclick = async () => {
      if (hist.filter((h) => h.role === "user").length < 2) return U.toast("Nói ít nhất 2 lượt để nhận xét");
      const sh = U.sheet(`<h2>Nhận xét buổi nói</h2><div class="muted">Đang phân tích…</div>`);
      try {
        const r = await AI.summary(scn, hist);
        Store.get().talks++; Store.addMinutes(Math.max(1, Math.round((Date.now() - t0) / 60000))); Store.addXP(15);
        sh.el.innerHTML = `<div class="row">${U.ring(r.score, 70)}<div class="grow"><h2>Nhận xét buổi nói</h2><div class="small muted">${hist.filter((h) => h.role === "user").length} lượt nói</div></div></div>
          ${(r.strengths_vn || []).length ? `<div class="card flat col"><b>Điểm tốt</b>${r.strengths_vn.map((x) => `<div class="small">• ${esc(x)}</div>`).join("")}</div>` : ""}
          ${(r.fix || []).length ? `<div class="card flat col"><b>Sửa cho tự nhiên hơn</b>${r.fix.map((f) => `<div class="small"><span class="muted">${esc(f.said)}</span><br>→ <b>${esc(f.better)}</b><br>${esc(f.why_vn)}</div>`).join('<div class="sep"></div>')}</div>` : ""}
          ${(r.phrases || []).length ? `<div class="card flat col"><b>Mẫu câu nên dùng lần sau</b>${r.phrases.map((x) => `<div class="small"><b>${esc(x.en)}</b> — ${esc(x.vn)}</div>`).join("")}</div>` : ""}
          <button class="btn block" data-ok>Xong</button>`;
        (r.phrases || []).forEach((x) => Store.addCard({ id: "p:" + x.en, en: x.en, vn: x.vn, type: "phrase" }));
        $(sh.el, "[data-ok]").onclick = () => { sh.close(); App.go("talk"); };
      } catch (e) { sh.el.innerHTML = `<h3>Lỗi</h3><div>${esc(e.message)}</div>`; }
    };
    if (AI.enabled()) {
      typing.hidden = false;
      AI.opener(scn).then((r) => { typing.hidden = true; hist.push({ role: "user", content: "(The learner joins the conversation.)" }); hist.push({ role: "assistant", content: r.reply }); addPartner(r); })
        .catch((e) => { typing.hidden = true; chat.appendChild(el(`<div class="tip">Không kết nối được Gia sư AI: ${esc(e.message)}. Kiểm tra API key trong Cài đặt.</div>`)); });
    }
  };

  /* -------------------------------- TÔI -------------------------------- */
  SCREENS.me = (w) => {
    const s = Store.get();
    const days = [];
    for (let k = 13; k >= 0; k--) { const d = new Date(Date.now() - k * 86400000); const key = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); const x = s.days[key]; days.push({ key, avg: x && x.speak.length ? x.speak.reduce((a, b) => a + b, 0) / x.speak.length : null, xp: x ? x.xp : 0 }); }
    const recent = days.slice(-7).filter((d) => d.avg != null);
    const avg7 = recent.length ? Math.round(recent.reduce((a, d) => a + d.avg, 0) / recent.length) : null;
    const words = Object.values(s.cards).filter((c) => c.type === "word").length;
    const lessonsDone = Object.values(s.lessons).filter((l) => l.done).length;
    // biểu đồ điểm nói 14 ngày
    const W = 320, H = 70, pts = days.map((d, k) => ({ x: 8 + (k * (W - 16)) / 13, y: d.avg == null ? null : H - 8 - ((d.avg) / 100) * (H - 16) }));
    const line = pts.filter((p) => p.y != null).map((p, k) => (k ? "L" : "M") + p.x.toFixed(1) + " " + p.y.toFixed(1)).join(" ");
    const L = s.level;
    w.innerHTML = `<div class="row"><div class="grow"><h1>${esc(s.settings.name || "Hồ sơ")}</h1><div class="muted small">Học từ ${new Date(s.createdAt).toLocaleDateString("vi-VN")}</div></div><button class="icon-btn" data-a="set" aria-label="Cài đặt">${icon("gear")}</button></div>
      <div class="card col">${L ? `<div class="row"><div class="grow"><div class="label">Trình độ (bài test)</div><div class="cefr">${esc(L.cefr)}</div><div class="small muted">${esc(L.vn)} · TOEIC ước tính ~${L.toeic}</div></div><button class="btn ghost sm" data-a="test">Test lại</button></div>
        <div class="col" style="gap:6px">${[["vocab", "Từ vựng"], ["grammar", "Ngữ pháp"], ["listening", "Nghe"], ["reading", "Đọc"], ["speaking", "Nói"]].map(([k, n]) => `<div class="sound-row"><span class="name small">${n}</span><div class="bar"><i style="width:${L.sections[k] || 0}%"></i></div><span class="small" style="width:34px;text-align:right">${L.sections[k] || 0}</span></div>`).join("")}</div>` : `<div class="row"><div class="grow"><b>Chưa làm bài test</b><div class="small muted">Biết trình độ để học đúng chỗ</div></div><button class="btn sm" data-a="test">Làm test</button></div>`}</div>
      <div class="grid2">
        <div class="card stat"><b>${Store.streakAlive()}</b><span class="small muted">ngày liên tiếp (kỷ lục ${s.streak.best})</span></div>
        <div class="card stat"><b>${s.xp}</b><span class="small muted">tổng XP</span></div>
        <div class="card stat"><b>${words}</b><span class="small muted">từ vựng đã học</span></div>
        <div class="card stat"><b>${lessonsDone}/36</b><span class="small muted">bài đã xong</span></div>
      </div>
      <div class="card col"><div class="row"><div class="grow"><b>Điểm nói 14 ngày</b><div class="small muted">Trung bình 7 ngày: ${avg7 == null ? "chưa có" : avg7}</div></div></div>
        <svg class="spark" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><line x1="8" x2="${W - 8}" y1="${H - 8 - 0.8 * (H - 16)}" y2="${H - 8 - 0.8 * (H - 16)}" stroke="var(--line)" stroke-dasharray="4 4"/>${line ? `<path d="${line}" fill="none" stroke="var(--brand)" stroke-width="2.5" stroke-linejoin="round"/>` : ""}${pts.filter((p) => p.y != null).map((p) => `<circle cx="${p.x}" cy="${p.y}" r="3" fill="var(--brand)"/>`).join("")}</svg>
        <div class="small muted">Đường nét đứt = mốc 80 điểm (phát âm tốt).</div></div>
      <div class="card col"><b>Kỹ năng phát âm</b>${(window.PRON || []).map((m) => { const v = Store.soundScore(m.id); return `<button class="sound-row" data-m="${m.id}"><span class="name" style="text-align:left">${esc(m.vn)}</span><div class="bar"><i style="width:${v || 0}%;background:${v == null ? "var(--line)" : v >= 80 ? "var(--good)" : v >= 60 ? "var(--ok)" : "var(--bad)"}"></i></div><span class="small" style="width:30px;text-align:right">${v == null ? "–" : v}</span></button>`; }).join("")}</div>`;
    $(w, '[data-a="set"]').onclick = () => App.go("settings");
    $(w, '[data-a="test"]').onclick = () => Lesson.placement();
    $$(w, "[data-m]").forEach((b) => (b.onclick = () => App.openSound(b.dataset.m)));
  };

  SCREENS.result = (w) => {
    const L = Store.get().level;
    if (!L) return App.go("home");
    const start = UNITS()[L.startUnit || 0];
    w.innerHTML = `<div class="col" style="align-items:center;text-align:center;gap:10px;margin-top:20px">
        <div class="label">Kết quả bài test</div><div class="cefr" style="font-size:64px">${esc(L.cefr)}</div><h2>${esc(L.vn)}</h2>
        <div class="pill gold" style="font-size:14px">TOEIC ước tính ~${L.toeic}</div></div>
      <div class="card col">${[["vocab", "Từ vựng"], ["grammar", "Ngữ pháp"], ["listening", "Nghe"], ["reading", "Đọc"], ["speaking", "Nói & phát âm"]].map(([k, n]) => `<div class="sound-row"><span class="name">${n}</span><div class="bar"><i style="width:${L.sections[k] || 0}%"></i></div><b class="small" style="width:34px;text-align:right">${L.sections[k] || 0}</b></div>`).join("")}</div>
      <div class="card flat col small"><b>Đọc kết quả thế nào?</b>
        <div>CEFR là thang trình độ quốc tế (A1 thấp → C2 cao). Điểm TOEIC chỉ là quy đổi gần đúng theo bảng của ETS, không thay thế bài thi thật.</div>
        ${L.spoke ? "" : "<div>Phần nói chưa được chấm (micro chưa hoạt động), nên kết quả chủ yếu dựa trên nghe/đọc/từ vựng/ngữ pháp.</div>"}
        <div><b>Gợi ý:</b> bắt đầu từ <b>Tập ${(L.startUnit || 0) + 1}: ${esc(start.title)}</b>${L.startUnit ? " (bỏ qua cấp 1 vì anh đã vững cơ bản — vẫn mở lại được bất cứ lúc nào)" : ". Mỗi ngày 15 phút, ưu tiên phần nói."}</div></div>
      <button class="btn block" data-a="go">Bắt đầu học</button>`;
    $(w, '[data-a="go"]').onclick = () => { Store.get().onboarded = true; Store.save(); App.go("home"); };
  };

  /* ------------------------------ CÀI ĐẶT ------------------------------ */
  SCREENS.settings = (w) => {
    const st = Store.get().settings;
    const voices = Speech.tts.english();
    w.innerHTML = `${backHeader("Cài đặt", "me")}
      <div class="card col">
        <div class="field"><label for="s-name">Tên của anh</label><input type="text" id="s-name" value="${esc(st.name)}"></div>
        <div class="field"><label>Mục tiêu mỗi ngày</label><div class="row" style="flex-wrap:wrap;gap:8px">${[5, 10, 15, 20, 30].map((m) => `<button class="chip ${st.dailyMin === m ? "on" : ""}" data-min="${m}">${m} phút</button>`).join("")}</div></div>
      </div>
      <div class="card col"><h3>Giọng đọc mẫu</h3>
        <div class="field"><label for="s-voice">Giọng</label><select id="s-voice"><option value="">Tự chọn giọng tốt nhất</option>${voices.map((v) => `<option value="${esc(v.name)}" ${st.voice === v.name ? "selected" : ""}>${esc(v.name)} (${esc(v.lang)})</option>`).join("")}</select></div>
        <div class="field"><label for="s-rate">Tốc độ: <span data-rv>${st.rate.toFixed(2)}</span></label><input type="range" id="s-rate" min="0.6" max="1.2" step="0.02" value="${st.rate}"></div>
        <button class="btn soft sm" data-a="tv">${icon("play", 'width="18"')} Nghe thử</button>
        <div class="small muted">Giọng hay hơn: Cài đặt iPhone › Trợ năng › Nội dung được đọc › Giọng nói › Tiếng Anh › tải giọng có chữ “Nâng cao” hoặc “Cao cấp” (VD: Ava, Zoe, Evan), rồi chọn ở đây.</div>
      </div>
      <div class="card col"><h3>Trải nghiệm</h3>
        <label class="row small"><input type="checkbox" id="s-music" ${st.music !== false ? "checked" : ""}> Nhạc nền nhẹ khi làm bài (tự nhỏ lại khi máy đọc, tắt khi anh nói)</label>
        <label class="row small"><input type="checkbox" id="s-automic" ${st.autoMic !== false ? "checked" : ""}> Hội thoại: máy nói xong tự bật mic cho anh trả lời</label>
      </div>
      <div class="card col"><h3>Chấm phát âm</h3>
        <div class="row" style="gap:8px"><button class="chip ${st.engine !== "azure" ? "on" : ""}" data-eng="basic">Cơ bản (miễn phí)</button><button class="chip ${st.engine === "azure" ? "on" : ""}" data-eng="azure">Chuẩn · Azure</button></div>
        <div class="small muted">Cơ bản: nhận diện giọng của iPhone + đối chiếu âm vị + đo nhịp nói từ bản ghi âm. Chuẩn: Microsoft Azure chấm trực tiếp từng âm vị trên sóng âm (công nghệ cùng loại các app lớn dùng). Gói miễn phí F0 = 5 giờ ghi âm/tháng, đủ cho ~2.000 lượt nói.</div>
        <div class="col" data-az ${st.engine === "azure" ? "" : "hidden"}>
          <div class="field"><label for="s-azk">Azure Speech key</label><input type="password" id="s-azk" value="${esc(st.azureKey)}" autocomplete="off" placeholder="Dán key 1 vào đây"></div>
          <div class="field"><label for="s-azr">Vùng (region)</label><input type="text" id="s-azr" value="${esc(st.azureRegion)}" placeholder="southeastasia"></div>
          <button class="btn soft sm" data-a="aztest">Kiểm tra key</button>
          <details class="small"><summary><b>Cách lấy key Azure (5 phút, miễn phí)</b></summary><ol style="padding-left:18px;margin:8px 0;display:flex;flex-direction:column;gap:4px">
            <li>Vào portal.azure.com, đăng nhập tài khoản Microsoft (cần thẻ để xác minh, gói F0 không bị trừ tiền).</li>
            <li>Tìm “Speech services” › Create.</li><li>Region: <b>Southeast Asia</b>, Pricing tier: <b>Free F0</b> › Create.</li>
            <li>Mở tài nguyên › “Keys and Endpoint” › copy <b>KEY 1</b> dán vào ô trên, region ghi <b>southeastasia</b>.</li></ol></details>
        </div>
        <label class="row small"><input type="checkbox" id="s-rec" ${st.record !== false ? "checked" : ""}> Ghi âm để nghe lại giọng mình & đo độ trôi chảy</label>
        <button class="btn ghost sm" data-a="mictest">${icon("mic", 'width="18"')} Kiểm tra micro & nhận diện</button>
      </div>
      <div class="card col"><h3>Gia sư AI (tuỳ chọn)</h3>
        <div class="small muted">Mở khoá: nói chuyện tự do mọi tình huống, sửa câu sau mỗi lượt, chấm bài viết, tra mọi từ, chấm nhập vai linh hoạt. Dùng Claude của Anthropic, chi phí rất thấp (vài trăm đồng mỗi buổi nói với Haiku).</div>
        <div class="field"><label for="s-ck">Claude API key</label><input type="password" id="s-ck" value="${esc(st.claudeKey)}" autocomplete="off" placeholder="sk-ant-..."></div>
        <div class="field"><label for="s-cm">Model</label><select id="s-cm">${["claude-haiku-5-5", "claude-sonnet-5-5"].map((m) => `<option ${st.claudeModel === m ? "selected" : ""}>${m}</option>`).join("")}</select></div>
        <button class="btn soft sm" data-a="aitest">Kiểm tra key</button>
        <details class="small"><summary><b>Cách lấy key</b></summary><div style="margin-top:6px">Vào console.anthropic.com › đăng nhập › Billing nạp ít tiền (VD 5 USD) › API Keys › Create Key › copy dán vào ô trên. Key chỉ lưu trên điện thoại này.</div></details>
      </div>
      <div class="card col"><h3>Dữ liệu</h3>
        <div class="small muted">Tiến độ lưu ngay trên iPhone. Sao lưu để chuyển máy hoặc phòng khi xoá dữ liệu Safari.</div>
        <div class="row" style="gap:8px;flex-wrap:wrap"><button class="btn ghost sm" data-a="exp">Sao chép bản sao lưu</button><button class="btn ghost sm" data-a="imp">Khôi phục</button><button class="btn ghost sm" data-a="reset" style="color:var(--bad)">Xoá hết, học lại</button></div>
      </div>
      <div class="small muted" style="text-align:center">SpeakUp v1.0 · nội dung 12 tập, 36 bài, 12 bài phát âm</div>`;
    bindBack(w);
    const save = (k, v) => Store.setSetting(k, v);
    $(w, "#s-name").onchange = (e) => save("name", e.target.value.trim());
    $$(w, "[data-min]").forEach((b) => (b.onclick = () => { save("dailyMin", +b.dataset.min); $$(w, "[data-min]").forEach((x) => x.classList.toggle("on", x === b)); }));
    $(w, "#s-music").onchange = (e) => save("music", e.target.checked);
    $(w, "#s-automic").onchange = (e) => save("autoMic", e.target.checked);
    $(w, "#s-voice").onchange = (e) => save("voice", e.target.value);
    $(w, "#s-rate").oninput = (e) => { save("rate", +e.target.value); $(w, "[data-rv]").textContent = (+e.target.value).toFixed(2); };
    $(w, '[data-a="tv"]').onclick = () => Speech.tts.speak("Hi, I'm your English coach. Nice to meet you!");
    $$(w, "[data-eng]").forEach((b) => (b.onclick = () => { save("engine", b.dataset.eng); $$(w, "[data-eng]").forEach((x) => x.classList.toggle("on", x === b)); $(w, "[data-az]").hidden = b.dataset.eng !== "azure"; }));
    $(w, "#s-azk").onchange = (e) => save("azureKey", e.target.value.trim());
    $(w, "#s-azr").onchange = (e) => save("azureRegion", e.target.value.trim().toLowerCase());
    $(w, "#s-rec").onchange = (e) => save("record", e.target.checked);
    $(w, "#s-ck").onchange = (e) => save("claudeKey", e.target.value.trim());
    $(w, "#s-cm").onchange = (e) => save("claudeModel", e.target.value);
    $(w, '[data-a="aztest"]').onclick = async () => {
      save("azureKey", $(w, "#s-azk").value.trim()); save("azureRegion", $(w, "#s-azr").value.trim().toLowerCase() || "southeastasia");
      try {
        const r = await fetch(`https://${Store.get().settings.azureRegion}.api.cognitive.microsoft.com/sts/v1.0/issueToken`, { method: "POST", headers: { "Ocp-Apim-Subscription-Key": Store.get().settings.azureKey } });
        U.toast(r.ok ? "Key Azure hoạt động!" : "Key/region sai (mã " + r.status + ")", 3000);
      } catch (e) { U.toast("Đã lưu. Không kiểm tra được qua mạng — hãy thử nói một câu để kiểm tra.", 3500); }
    };
    $(w, '[data-a="aitest"]').onclick = async () => {
      save("claudeKey", $(w, "#s-ck").value.trim());
      try { await AI.call("Reply with OK.", [{ role: "user", content: "ping" }], { max: 5 }); U.toast("Gia sư AI đã sẵn sàng!"); } catch (e) { U.toast("Lỗi: " + e.message, 3500); }
    };
    $(w, '[data-a="mictest"]').onclick = () => App.micTest();
    $(w, '[data-a="exp"]').onclick = async () => {
      const data = Store.export();
      try { await navigator.clipboard.writeText(data); U.toast("Đã sao chép. Dán vào Ghi chú để giữ."); }
      catch (e) { const sh = U.sheet(`<h3>Sao chép thủ công</h3><textarea readonly>${esc(data)}</textarea>`); $(sh.el, "textarea").select(); }
    };
    $(w, '[data-a="imp"]').onclick = () => {
      const sh = U.sheet(`<h3>Dán bản sao lưu</h3><textarea id="imp-ta"></textarea><button class="btn block" data-ok>Khôi phục</button>`);
      $(sh.el, "[data-ok]").onclick = () => { try { Store.import($(sh.el, "textarea").value.trim()); sh.close(); U.toast("Đã khôi phục"); App.go("me"); } catch (e) { U.toast("Bản sao lưu không hợp lệ"); } };
    };
    $(w, '[data-a="reset"]').onclick = () => {
      const sh = U.sheet(`<h3>Xoá toàn bộ tiến độ?</h3><p class="muted">Không thể hoàn tác. Nên sao lưu trước.</p><button class="btn block bad" data-ok>Xoá hết</button><button class="btn block ghost" data-c>Huỷ</button>`);
      $(sh.el, "[data-ok]").onclick = () => { Store.reset(); sh.close(); App.go("home"); };
      $(sh.el, "[data-c]").onclick = sh.close;
    };
  };

  App.micTest = function () {
    const box = el(`<div class="col"><h2>Kiểm tra micro</h2>
      <div class="small muted">Bấm micro và nói: <b>“Good morning, nice to meet you.”</b></div>
      ${U.micZone("Bấm để nói")}<div class="col small" data-out></div></div>`);
    U.sheet(box);
    U.bindMic(box, async (cap) => {
      const out = $(box, "[data-out]");
      const lines = [];
      lines.push((cap.blob ? "✓" : "✗") + " Ghi âm: " + (cap.blob ? Math.round(cap.blob.size / 1024) + " KB" : "không có"));
      lines.push((cap.alts && cap.alts.length ? "✓" : "✗") + " Nhận diện giọng nói của máy: " + (cap.alts && cap.alts.length ? "“" + cap.alts[0].t + "”" : Speech.sttSupported ? "không trả kết quả" : "máy không hỗ trợ"));
      if (cap.error) lines.push("Lỗi: " + cap.error + " — " + U.micHelp(cap.error));
      out.innerHTML = lines.map((l) => `<div>${esc(l)}</div>`).join("") + (cap.url ? `<button class="btn soft sm" data-pl>${icon("me", 'width="18"')} Nghe lại bản ghi</button>` : "");
      const pl = $(out, "[data-pl]"); if (pl) pl.onclick = () => new Audio(cap.url).play();
      if (cap.alts && cap.alts.length) { const r = await Speech.assess("Good morning, nice to meet you.", cap); out.insertAdjacentHTML("beforeend", `<div class="row">${U.ring(r.overall, 56)}<div class="grow">Điểm phát âm câu thử (${r.engine === "azure" ? "Azure" : "cơ bản"})</div></div>`); }
      else if (cap.blob && Store.get().settings.engine === "azure") { try { const r = await Speech.scoreAzure("Good morning, nice to meet you.", cap); out.insertAdjacentHTML("beforeend", `<div class="row">${U.ring(r.overall, 56)}<div class="grow">Azure hoạt động</div></div>`); } catch (e) { out.insertAdjacentHTML("beforeend", `<div>Azure: ${esc(e.message)}</div>`); } }
    });
  };

  /* ---------------------------- ONBOARDING ---------------------------- */
  SCREENS.onboard = (w, p) => {
    const st = Store.get().settings;
    const step = p.step || 0;
    const frame = (inner) => { w.innerHTML = `<div class="ob">${inner}</div>`; };
    if (step === 0) {
      frame(`<div class="logo"><img src="icons/icon-192.png" alt="">SpeakUp</div>
        <h1 style="font-size:32px">Nói tiếng Anh công sở, tự tin như ở nhà.</h1>
        <div class="col muted">
          <div class="row">${icon("chat", 'width="22"')}<span>12 tập truyện tình huống thật: gặp đối tác, họp, email, đàm phán.</span></div>
          <div class="row">${icon("wave", 'width="22"')}<span>Chấm phát âm từng âm, chỉ rõ sai ở đâu và sửa thế nào.</span></div>
          <div class="row">${icon("cards", 'width="22"')}<span>Ôn từ vựng đúng lúc sắp quên.</span></div></div>
        <button class="btn block" data-n>Bắt đầu</button>`);
    } else if (step === 1) {
      frame(`<h1>Anh tên gì?</h1><div class="muted">Nhân vật trong truyện sẽ gọi tên anh.</div>
        <input type="text" id="ob-name" value="${esc(st.name)}" placeholder="VD: Quyền Anh" autocomplete="given-name">
        <button class="btn block" data-n>Tiếp tục</button>`);
    } else if (step === 2) {
      frame(`<h1>Mỗi ngày dành bao lâu?</h1><div class="muted">Đều đặn quan trọng hơn học nhiều. 15 phút/ngày là đủ tiến bộ rõ sau 1 tháng.</div>
        <div class="choices">${[[5, "Nhẹ nhàng"], [10, "Vừa phải"], [15, "Nghiêm túc"], [20, "Tăng tốc"]].map(([m, t]) => `<button class="opt ${st.dailyMin === m ? "sel" : ""}" data-min="${m}">${m} phút/ngày · ${t}</button>`).join("")}</div>
        <button class="btn block" data-n>Tiếp tục</button>`);
    } else if (step === 3) {
      frame(`<h1>Thử loa & micro</h1><div class="muted">Bấm nghe giọng mẫu, rồi bấm micro và nói “Hello”. Khi iPhone hỏi quyền micro / nhận diện giọng nói, chọn <b>Cho phép</b>.</div>
        <button class="btn soft" data-a="tts">${icon("play", 'width="20"')} Nghe giọng mẫu</button>
        ${U.micZone("Bấm và nói: Hello, nice to meet you")}<div class="small" data-out></div>
        <button class="btn block" data-n>Tiếp tục</button>`);
      $(w, '[data-a="tts"]').onclick = () => Speech.tts.speak("Hello! Nice to meet you.");
      U.bindMic(w, async (cap) => {
        const t = (cap.alts[0] || {}).t;
        $(w, "[data-out]").innerHTML = t ? `<span style="color:var(--good);font-weight:700">Máy nghe được: “${esc(t)}”. Micro hoạt động tốt!</span>` : esc(U.micHelp(cap.error) || (cap.blob ? "Ghi âm được nhưng chưa nhận diện được chữ. Kiểm tra Đọc chính tả trong Cài đặt iPhone." : "Chưa nghe được."));
      });
    } else {
      frame(`<h1>Làm bài test đầu vào?</h1><div class="muted">10-12 phút: từ vựng, ngữ pháp, nghe, đọc và nói. App sẽ xếp trình độ (CEFR + TOEIC ước tính) và chọn tập học phù hợp.</div>
        <button class="btn block" data-a="test">${icon("test", 'width="20"')} Làm bài test</button>
        <button class="btn block ghost" data-a="skip">Bỏ qua, học từ Tập 1</button>`);
      $(w, '[data-a="test"]').onclick = () => { Store.get().onboarded = true; Store.save(); Lesson.placement(); };
      $(w, '[data-a="skip"]').onclick = () => { Store.get().onboarded = true; Store.save(); App.go("home"); };
    }
    const n = $(w, "[data-n]");
    if (n) n.onclick = () => {
      if (step === 1) { const v = $(w, "#ob-name").value.trim(); if (!v) return U.toast("Nhập tên của anh"); Store.setSetting("name", v); }
      App.go("onboard", { step: step + 1 });
    };
    $$(w, "[data-min]").forEach((b) => (b.onclick = () => { Store.setSetting("dailyMin", +b.dataset.min); $$(w, "[data-min]").forEach((x) => x.classList.toggle("sel", x === b)); }));
  };

  /* ---------------------------- HOÀN THÀNH ---------------------------- */
  App.celebrate = function ({ title, sub, acc, xp, min, next }) {
    appEl.innerHTML = "";
    const s = el(`<div class="screen full"><div class="wrap" style="min-height:100%;justify-content:center;text-align:center;align-items:center">
      <div style="color:var(--gold)">${icon("star", 'width="72" height="72"')}</div>
      <h1>${esc(title)}</h1><div class="muted">${esc(sub || "")}</div>
      <div class="grid2" style="width:100%">
        <div class="card stat"><b style="color:var(--gold)">+${xp}</b><span class="small muted">XP</span></div>
        <div class="card stat"><b style="color:${acc >= 80 ? "var(--good)" : acc >= 60 ? "var(--ok)" : "var(--bad)"}">${acc}%</b><span class="small muted">chính xác</span></div>
        <div class="card stat"><b>${min}</b><span class="small muted">phút</span></div>
        <div class="card stat"><b>${Store.streakAlive()}</b><span class="small muted">ngày liên tiếp</span></div>
      </div></div></div>`);
    const f = el(`<div class="footer"><div class="inner"><button class="btn block">Tiếp tục</button></div></div>`);
    $(f, "button").onclick = next;
    appEl.append(s, f);
    U.chime(true);
  };

  /* ------------------------------ KHỞI ĐỘNG ------------------------------ */
  function boot() {
    Speech.loadCMU();
    guardBack();
    const h = (location.hash || "").slice(1);
    const allowed = ["home", "path", "lab", "review", "me", "settings", "talk"];
    App.go(Store.get().onboarded ? (allowed.includes(h) ? h : "home") : "onboard");
  }
  boot();
})();
