/* =========================================================================
   speech.js — Giọng đọc mẫu (TTS), ghi âm, nhận diện giọng nói, CHẤM PHÁT ÂM
   Hai chế độ chấm:
   1) "Cơ bản" (miễn phí, không cần cài gì): ghi âm thật + nhận diện từ +
      đối chiếu ÂM VỊ (từ điển phát âm CMU 125.000 từ) để chỉ ra âm nào sai
      (nuốt âm cuối, th→t, sh→s, r→z...), đo độ trôi chảy từ chính file ghi âm
      (tốc độ nói, số lần ngắt quãng).
   2) "Chuẩn" (Azure Pronunciation Assessment — cùng loại công nghệ app lớn dùng):
      chấm từng âm vị trên chính sóng âm, điểm Accuracy/Fluency/Prosody.
   ========================================================================= */
(function () {
  const S = {};
  window.Speech = S;

  /* ---------------------------- Tiện ích chữ ---------------------------- */
  const CONTRACTIONS = {
    "i'm": "i am", "you're": "you are", "we're": "we are", "they're": "they are", "he's": "he is", "she's": "she is",
    "it's": "it is", "that's": "that is", "there's": "there is", "what's": "what is", "where's": "where is", "how's": "how is",
    "who's": "who is", "let's": "let us", "i've": "i have", "we've": "we have", "you've": "you have", "they've": "they have",
    "i'll": "i will", "we'll": "we will", "you'll": "you will", "they'll": "they will", "he'll": "he will", "she'll": "she will", "it'll": "it will",
    "i'd": "i would", "we'd": "we would", "you'd": "you would", "they'd": "they would", "he'd": "he would", "she'd": "she would",
    "don't": "do not", "doesn't": "does not", "didn't": "did not", "can't": "can not", "cannot": "can not", "won't": "will not",
    "isn't": "is not", "aren't": "are not", "wasn't": "was not", "weren't": "were not", "haven't": "have not", "hasn't": "has not",
    "hadn't": "had not", "wouldn't": "would not", "shouldn't": "should not", "couldn't": "could not", "mustn't": "must not",
    "ok": "okay", "o.k.": "okay", "mr": "mister", "mrs": "missus", "ms": "miss", "%": "percent"
  };
  const ONES = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
  const TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
  function numToWords(n) {
    n = Math.floor(n);
    if (n < 20) return ONES[n];
    if (n < 100) return TENS[Math.floor(n / 10)] + (n % 10 ? " " + ONES[n % 10] : "");
    if (n < 1000) return ONES[Math.floor(n / 100)] + " hundred" + (n % 100 ? " " + numToWords(n % 100) : "");
    if (n < 1e6) return numToWords(Math.floor(n / 1000)) + " thousand" + (n % 1000 ? " " + numToWords(n % 1000) : "");
    return String(n);
  }
  // Chuẩn hoá thành mảng từ để so sánh
  function norm(text) {
    let t = (text || "").toLowerCase().replace(/[’‘`]/g, "'");
    t = t.replace(/(\d+):(\d\d)/g, (m, h, mm) => numToWords(+h) + (mm === "00" ? "" : " " + numToWords(+mm)));
    t = t.replace(/(\d+),(\d{3})/g, "$1$2");
    t = t.replace(/(\d+)%/g, "$1 percent");
    t = t.replace(/\$(\d+)/g, "$1 dollars");
    t = t.replace(/\d+/g, (m) => " " + numToWords(+m) + " ");
    t = t.replace(/[^a-z0-9'\s-]/g, " ").replace(/-/g, " ");
    const out = [];
    t.split(/\s+/).filter(Boolean).forEach((w) => {
      w = w.replace(/^'+|'+$/g, "");
      if (!w) return;
      const e = CONTRACTIONS[w];
      if (e) e.split(" ").forEach((x) => out.push(x));
      else out.push(w);
    });
    return out;
  }
  S.norm = norm;
  S.numToWords = numToWords;

  // Tách câu hiển thị thành token (giữ dấu câu) + bản chuẩn hoá tương ứng
  function displayTokens(text) {
    return (text || "").split(/\s+/).filter(Boolean).map((raw) => ({ raw, n: norm(raw) }));
  }

  /* ------------------------ Từ điển phát âm CMU ------------------------ */
  let CMU = null, cmuLoading = null;
  S.loadCMU = function () {
    if (CMU) return Promise.resolve(CMU);
    if (cmuLoading) return cmuLoading;
    cmuLoading = fetch("data/cmudict.txt").then((r) => r.text()).then((txt) => {
      const m = new Map();
      txt.split("\n").forEach((line) => {
        const i = line.indexOf(" ");
        if (i > 0) m.set(line.slice(0, i), line.slice(i + 1));
      });
      CMU = m;
      return m;
    }).catch(() => { cmuLoading = null; return null; });
    return cmuLoading;
  };
  function phones(word) {
    if (!CMU) return null;
    const p = CMU.get(word);
    return p ? p.split(" ") : null;
  }
  S.phones = phones;
  const stripStress = (p) => p.replace(/\d/g, "");
  const ARPA_IPA = {
    AA: "ɑ", AE: "æ", AH: "ʌ", AO: "ɔ", AW: "aʊ", AY: "aɪ", B: "b", CH: "tʃ", D: "d", DH: "ð", EH: "e", ER: "ɝ", EY: "eɪ",
    F: "f", G: "ɡ", HH: "h", IH: "ɪ", IY: "iː", JH: "dʒ", K: "k", L: "l", M: "m", N: "n", NG: "ŋ", OW: "oʊ", OY: "ɔɪ",
    P: "p", R: "r", S: "s", SH: "ʃ", T: "t", TH: "θ", UH: "ʊ", UW: "uː", V: "v", W: "w", Y: "j", Z: "z", ZH: "ʒ"
  };
  S.toIPA = function (arr) {
    return "/" + arr.map((p) => {
      const base = stripStress(p);
      let ipa = ARPA_IPA[base] || base.toLowerCase();
      if (base === "AH" && p.endsWith("0")) ipa = "ə";
      if (base === "ER" && p.endsWith("0")) ipa = "ɚ";
      return (/1$/.test(p) ? "ˈ" : "") + ipa;
    }).join("") + "/";
  };
  const VOWELS = new Set(["AA", "AE", "AH", "AO", "AW", "AY", "EH", "ER", "EY", "IH", "IY", "OW", "OY", "UH", "UW"]);

  // Căn hai dãy âm vị, trả về danh sách thao tác
  function alignSeq(a, b, eq) {
    const n = a.length, m = b.length;
    const d = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
    for (let i = 0; i <= n; i++) d[i][0] = i;
    for (let j = 0; j <= m; j++) d[0][j] = j;
    for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (eq(a[i - 1], b[j - 1]) ? 0 : 1));
    }
    const ops = [];
    let i = n, j = m;
    while (i > 0 || j > 0) {
      if (i > 0 && j > 0 && d[i][j] === d[i - 1][j - 1] + (eq(a[i - 1], b[j - 1]) ? 0 : 1)) {
        ops.unshift({ op: eq(a[i - 1], b[j - 1]) ? "eq" : "sub", a: a[i - 1], b: b[j - 1], ai: i - 1 }); i--; j--;
      } else if (i > 0 && d[i][j] === d[i - 1][j] + 1) {
        ops.unshift({ op: "del", a: a[i - 1], ai: i - 1 }); i--;
      } else {
        ops.unshift({ op: "ins", b: b[j - 1] }); j--;
      }
    }
    return { ops, dist: d[n][m] };
  }

  /* --------------- Mẹo sửa lỗi cho người Việt (theo cặp âm) --------------- */
  // key: âm đúng (ARPAbet không dấu nhấn) ; trả về {sound, tip, module}
  const FINAL_TIP = {
    T: "Bật nhẹ /t/ cuối: đầu lưỡi chạm lợi trên rồi thả hơi ngắn — như 'what' chứ không phải 'oa'.",
    D: "Giữ /d/ cuối: lưỡi chạm lợi trên, rung dây thanh nhẹ — 'good' kết thúc bằng tiếng 'd' khẽ.",
    K: "Bật /k/ cuối: cuống lưỡi chặn hơi rồi thả — 'work' khác 'were'.",
    S: "Đừng quên /s/ cuối: xì hơi qua kẽ răng — 'thanks', 'works'.",
    Z: "Âm /z/ cuối: như /s/ nhưng có rung cổ họng — 'is', 'was', 'plans'.",
    P: "Bật /p/ cuối: mím môi rồi mở nhẹ — 'help', 'shop'.",
    B: "Giữ /b/ cuối: mím môi, rung nhẹ — 'job'.",
    G: "Giữ /ɡ/ cuối: cuống lưỡi chặn, rung nhẹ — 'big'.",
    V: "Âm /v/ cuối: răng trên chạm môi dưới, rung — 'have', 'five'.",
    F: "Âm /f/ cuối: răng trên chạm môi dưới, thổi hơi — 'staff'.",
    CH: "Âm /tʃ/ cuối: như 'ch' bật mạnh — 'lunch', 'much'.",
    JH: "Âm /dʒ/ cuối: 'manager', 'page' — kết thúc bằng tiếng 'dʒ' rung.",
    SH: "Âm /ʃ/ cuối: chu môi, xì hơi rộng — 'English', 'cash'.",
    L: "Âm /l/ cuối: đầu lưỡi chạm lợi trên và GIỮ — 'email', 'call' (không đọc thành 'cô', 'meo').",
    N: "Âm /n/ cuối: lưỡi chạm lợi trên, hơi ra mũi — 'plan'.",
    M: "Âm /m/ cuối: mím môi ngân — 'team'.",
    NG: "Âm /ŋ/ cuối: cuống lưỡi chạm vòm mềm — 'meeting'.",
    TH: "Âm /θ/ cuối: đặt lưỡi giữa hai răng thổi hơi — 'month', 'with'.",
    R: "Âm /r/ cuối (giọng Mỹ): cong lưỡi lên, không chạm vòm — 'manager', 'director'.",
    K_S: "Cụm 'ks' cuối: bật /k/ rồi xì /s/ — 'thanks', 'works'.",
    T_S: "Cụm 'ts' cuối: 'meets', 'reports'."
  };
  const SUB_TIPS = [
    { a: "TH", b: ["T", "S", "F", "D"], module: "th", tip: "Âm /θ/ (th vô thanh): đặt đầu lưỡi giữa hai hàm răng, thổi hơi ra — không đọc thành 't' hay 's'. 'think' ≠ 'sink'." },
    { a: "DH", b: ["D", "Z", "T", "V"], module: "th", tip: "Âm /ð/ (th hữu thanh): lưỡi giữa hai răng và RUNG cổ họng — 'this', 'the', 'they'. Không đọc thành 'đ'." },
    { a: "SH", b: ["S", "CH"], module: "s-sh", tip: "Âm /ʃ/: chu môi tròn ra trước, lưỡi lùi vào, xì hơi rộng như 'suỵt' — 'she', 'share'. Khác /s/ xì hơi hẹp." },
    { a: "S", b: ["SH"], module: "s-sh", tip: "Âm /s/: môi dẹt, đầu lưỡi gần lợi trên, xì hơi hẹp — 'see', 'sale'. Đừng chu môi thành 'sh'." },
    { a: "R", b: ["Z", "L", "W", "D", "ZH"], module: "r-l", tip: "Âm /r/: cong đầu lưỡi lên nhưng KHÔNG chạm vòm miệng, môi hơi tròn — 'right', 'report'. Không đọc thành 'z' hay 'l'." },
    { a: "L", b: ["N", "R"], module: "r-l", tip: "Âm /l/: đầu lưỡi chạm chắc vào lợi sau răng trên — 'light', 'lunch'. Chú ý không lẫn với /n/." },
    { a: "N", b: ["L"], module: "r-l", tip: "Âm /n/: lưỡi chạm lợi trên, hơi thoát qua MŨI — 'night', 'new'. Không lẫn với /l/." },
    { a: "IY", b: ["IH"], module: "i-ee", tip: "Âm /iː/ dài: kéo dài, môi kéo sang hai bên như cười — 'meet', 'team', 'leave'." },
    { a: "IH", b: ["IY"], module: "i-ee", tip: "Âm /ɪ/ ngắn: đọc nhanh, thả lỏng miệng — 'it', 'sit', 'live'. 'live' ≠ 'leave'." },
    { a: "AE", b: ["EH", "AH", "AA"], module: "ae-e", tip: "Âm /æ/: mở miệng rộng, hạ hàm, giữa 'a' và 'e' — 'bad', 'plan', 'manager'. 'bad' ≠ 'bed'." },
    { a: "EH", b: ["AE", "IH"], module: "ae-e", tip: "Âm /e/: miệng mở vừa, như 'e' tiếng Việt — 'bed', 'send', 'check'." },
    { a: "Z", b: ["S"], module: "s-endings", tip: "Âm /z/: như /s/ nhưng rung cổ họng (đặt tay lên cổ sẽ thấy rung) — 'is', 'business', 'plans'." },
    { a: "V", b: ["B", "W", "F"], module: "final-consonants", tip: "Âm /v/: răng trên chạm nhẹ môi dưới, rung — 'very', 'have', 'give'." },
    { a: "W", b: ["V"], module: "final-consonants", tip: "Âm /w/: tròn môi như 'qu' rồi mở ra, răng không chạm môi — 'work', 'week'." },
    { a: "JH", b: ["Z", "CH", "Y"], module: "s-sh", tip: "Âm /dʒ/: như 'ch' nhưng rung cổ — 'job', 'manager', 'June'." },
    { a: "CH", b: ["SH", "T", "JH"], module: "s-sh", tip: "Âm /tʃ/: chặn hơi rồi bật mạnh, môi chu — 'check', 'lunch', 'chair'." },
    { a: "T", b: ["D", "CH"], module: "final-consonants", tip: "Âm /t/: bật hơi rõ, không rung cổ — 'ten', 'time'." },
    { a: "P", b: ["B"], module: "final-consonants", tip: "Âm /p/: bật hơi mạnh (đặt tờ giấy trước miệng sẽ rung) — 'price', 'plan'." },
    { a: "ER", b: ["AH", "EH", "AO", "AA"], module: "r-l", tip: "Âm /ɝ/: cong lưỡi kiểu /r/ trong nguyên âm — 'work', 'first', 'person'." },
    { a: "OW", b: ["AO", "AH", "UW"], module: "linking", tip: "Âm /oʊ/: bắt đầu 'ô' rồi trượt sang 'u' — 'no', 'go', 'phone'." },
    { a: "EY", b: ["EH", "AE", "IY"], module: "ae-e", tip: "Âm /eɪ/: 'ê' trượt sang 'i' — 'sale', 'day', 'make'." }
  ];
  const MODULE_OF_FINAL = "final-consonants";

  // So âm vị từ đúng và từ máy nghe được → danh sách lỗi cụ thể
  function diagnoseWord(target, heard) {
    const pt = phones(target);
    if (!pt) return [];
    const ph = heard ? phones(heard) : [];
    if (heard && !ph) return [];
    const A = pt.map(stripStress), B = (ph || []).map(stripStress);
    const { ops } = alignSeq(A, B, (x, y) => x === y);
    const issues = [];
    const lastIdx = A.length - 1;
    ops.forEach((o) => {
      if (o.op === "sub") {
        const rule = SUB_TIPS.find((r) => r.a === o.a && r.b.includes(o.b));
        if (rule) issues.push({ sound: ARPA_IPA[o.a], heard: ARPA_IPA[o.b], tip: rule.tip, module: rule.module });
        else if (!VOWELS.has(o.a) && o.ai === lastIdx && FINAL_TIP[o.a]) issues.push({ sound: ARPA_IPA[o.a], heard: VOWELS.has(o.b) ? "∅" : ARPA_IPA[o.b], tip: FINAL_TIP[o.a], module: MODULE_OF_FINAL });
      } else if (o.op === "del") {
        if (!VOWELS.has(o.a) && (o.ai >= lastIdx - 1)) {
          let mod = MODULE_OF_FINAL;
          if ((o.a === "S" || o.a === "Z") && /s$/.test(target)) mod = "s-endings";
          if ((o.a === "T" || o.a === "D") && /ed$/.test(target)) mod = "ed-endings";
          issues.push({ sound: ARPA_IPA[o.a], heard: "∅", tip: (FINAL_TIP[o.a] || "Đừng bỏ âm cuối /" + ARPA_IPA[o.a] + "/."), module: mod, final: true });
        } else if (!VOWELS.has(o.a)) {
          issues.push({ sound: ARPA_IPA[o.a], heard: "∅", tip: "Bị mất âm /" + ARPA_IPA[o.a] + "/ giữa từ — đọc chậm lại, rõ từng âm.", module: MODULE_OF_FINAL });
        }
      }
    });
    // gộp trùng
    const seen = new Set();
    return issues.filter((x) => { const k = x.sound + x.heard; if (seen.has(k)) return false; seen.add(k); return true; });
  }
  S.diagnoseWord = diagnoseWord;

  // Độ giống nhau về âm giữa 2 từ (0..1)
  function phoneSim(a, b) {
    if (a === b) return 1;
    const pa = phones(a), pb = phones(b);
    if (pa && pb) {
      const A = pa.map(stripStress), B = pb.map(stripStress);
      const { dist } = alignSeq(A, B, (x, y) => x === y);
      return 1 - dist / Math.max(A.length, B.length);
    }
    const { dist } = alignSeq(a.split(""), b.split(""), (x, y) => x === y);
    return 1 - dist / Math.max(a.length, b.length);
  }
  S.phoneSim = phoneSim;

  /* ------------------------------ TTS ------------------------------ */
  const TTS = { voices: [], ready: false };
  S.tts = TTS;
  function loadVoices() {
    if (!window.speechSynthesis) return;
    const v = speechSynthesis.getVoices();
    if (v.length) { TTS.voices = v; TTS.ready = true; }
  }
  if (window.speechSynthesis) {
    loadVoices();
    speechSynthesis.onvoiceschanged = loadVoices;
    setTimeout(loadVoices, 500); setTimeout(loadVoices, 1500);
  }
  const QUALITY = (v) => (/premium/i.test(v.name) ? 3 : /enhanced|natural|neural/i.test(v.name) ? 2 : 0) + (v.localService ? 0.5 : 0);
  const FEMALE = /samantha|ava|allison|susan|zoe|nicky|karen|serena|kate|moira|tessa|victoria|fiona|martha|catherine|stephanie|joelle|jenny|aria|libby|female|evelyn|sandy|shelley|flo|grandma/i;
  const MALE = /daniel|alex|aaron|fred|tom|evan|nathan|oliver|arthur|gordon|rishi|lee|reed|rocko|eddy|male|guy|ryan|tony|james/i;
  // Bỏ các giọng "vui" robot của iOS (Eloquence/novelty)
  const NOVELTY = /eloquence|rocko|eddy|flo\b|grandma|grandpa|sandy|shelley|reed|bahh|albert|bells|boing|bubbles|cellos|wobble|good news|bad news|jester|organ|superstar|trinoids|whisper|zarvox|junior|ralph|kathy|fred/i;
  TTS.english = function () { return TTS.voices.filter((v) => /^en[-_]/i.test(v.lang) && !NOVELTY.test(v.name)); };
  TTS.pick = function (opts = {}) {
    const st = window.Store ? Store.get().settings : {};
    const en = TTS.english();
    if (!en.length) return null;
    if (!opts.gender && st.voice) {
      const v = en.find((x) => x.name === st.voice);
      if (v) return v;
    }
    let pool = en.filter((v) => /en[-_]US/i.test(v.lang));
    if (opts.accent === "GB") { const gb = en.filter((v) => /en[-_]GB/i.test(v.lang)); if (gb.length) pool = gb; }
    if (!pool.length) pool = en;
    if (opts.gender === "f") { const f = pool.filter((v) => FEMALE.test(v.name)); if (f.length) pool = f; }
    if (opts.gender === "m") { const m = pool.filter((v) => MALE.test(v.name)); if (m.length) pool = m; }
    return pool.slice().sort((a, b) => QUALITY(b) - QUALITY(a))[0];
  };
  // Giọng cho từng nhân vật để hội thoại sinh động
  const CHAR_VOICE = { Emma: { gender: "f", accent: "GB" }, David: { gender: "m" }, Mai: { gender: "f" }, Ken: { gender: "m" }, Sofia: { gender: "f" } };
  /* Giọng thu sẵn (file audio/*.m4a): ưu tiên dùng vì giọng máy iPhone để tiếng Việt
     hay đọc nhầm câu tiếng Anh bằng giọng Việt. Câu không có sẵn (AI, câu có tên) mới dùng giọng máy. */
  const AUDIO = new Set(String(window.AUDIO_IDS || "").split(",").filter(Boolean));
  const fnv = (s) => { let x = 0x811c9dc5; for (let i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 0x01000193) >>> 0; } return x.toString(16).padStart(8, "0"); };
  const player = new Audio(); player.preload = "auto";
  let playerFin = null;
  // iOS chỉ cho phát âm thanh sau khi người dùng chạm: "mở khoá" trình phát ở lần chạm đầu
  const unlock = () => {
    document.removeEventListener("touchend", unlock, true); document.removeEventListener("click", unlock, true);
    if (player.src) return;
    player.src = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=";
    player.play().catch(() => {});
  };
  document.addEventListener("touchend", unlock, true); document.addEventListener("click", unlock, true);
  function playRecorded(text, voice, rate) {
    let t = String(text).trim();
    if (/^\S+$/.test(t)) { t = t.toLowerCase().replace(/[’]/g, "'").replace(/^[^a-z0-9]+|[^a-z0-9]+$/g, ""); voice = "Samantha"; } // từ đơn: thu chung một giọng
    const id = fnv(voice + "|" + t);
    if (!AUDIO.has(id)) return null;
    return new Promise((resolve) => {
      if (playerFin) playerFin();
      let done = false;
      const fin = () => { if (done) return; done = true; playerFin = null; player.onended = player.onerror = null; resolve(true); };
      playerFin = fin;
      player.onended = fin; player.onerror = fin;
      player.src = "audio/" + id + ".m4a";
      player.playbackRate = rate; player.defaultPlaybackRate = rate;
      try { player.preservesPitch = true; } catch (e) {}
      player.play().then(() => { player.playbackRate = rate; }).catch(fin);
    });
  }
  const MALE_CHAR = { David: 1, Ken: 1 };
  // Chờ danh sách giọng (iOS nạp chậm, nhất là khi mở từ màn hình chính)
  function waitVoices(ms) {
    if (TTS.english().length || !window.speechSynthesis) return Promise.resolve();
    return new Promise((r) => { const t0 = Date.now(); const tick = () => { loadVoices(); if (TTS.english().length || Date.now() - t0 > ms) r(); else setTimeout(tick, 100); }; tick(); });
  }
  TTS.speak = function (text, opts = {}) {
    if (window.Music) Music.duck(true);
    const pr = speakInner(text, opts);
    pr.then(() => { if (window.Music) Music.duck(false); });
    return pr;
  };
  function speakInner(text, opts) {
    const st = window.Store ? Store.get().settings : {};
    const rate = (opts.rate || st.rate || 0.92) * (opts.slow ? 0.7 : 1);
    TTS.stop();
    const voice = opts.who && MALE_CHAR[opts.who] ? "Daniel" : "Samantha";
    const rec = playRecorded(text, voice, rate);
    if (rec) return rec;
    // Câu có tên người học: phần tiếng Anh phát file thu sẵn, tên đọc bằng giọng Việt của máy
    const nm = window.U && U.N ? U.N("{name}") : "";
    if (nm && String(text).includes(nm)) {
      const parts = String(text).split(nm).map((p) => p.trim());
      const id = (p) => fnv(voice + "|" + p);
      if (parts.every((p) => !/[a-z]/i.test(p) || AUDIO.has(id(p)))) {
        const token = (TTS._seq = (TTS._seq || 0) + 1);
        return (async () => {
          for (let i = 0; i < parts.length; i++) {
            if (TTS._seq !== token) return true;
            if (/[a-z]/i.test(parts[i])) await playRecorded(parts[i], voice, rate);
            if (TTS._seq !== token) return true;
            if (i < parts.length - 1) await TTS.live(nm, { lang: "vi-VN", rate: 1 });
          }
          return true;
        })();
      }
    }
    if (/[ăâđêôơưàáạảãèéẹẻẽìíịỉĩòóọỏõùúụủũỳýỵỷỹ]/i.test(text) && /^\S+(\s\S+)?$/.test(String(text).trim())) return TTS.live(text, { lang: "vi-VN", rate: 1 });
    return waitVoices(1200).then(() => TTS.live(text, opts));
  }
  TTS.live = function (text, opts = {}) {
    return new Promise((resolve) => {
      if (!window.speechSynthesis) return resolve(false);
      try { speechSynthesis.cancel(); } catch (e) {}
      const u = new SpeechSynthesisUtterance(text);
      const st = window.Store ? Store.get().settings : {};
      const who = opts.who && CHAR_VOICE[opts.who];
      if (opts.lang) { // đọc tên tiếng Việt
        u.lang = opts.lang;
        const vv = TTS.voices.find((x) => x.lang && x.lang.replace("_", "-").toLowerCase() === opts.lang.toLowerCase());
        if (vv) u.voice = vv;
      } else {
        const v = TTS.pick(who || {});
        u.lang = "en-US";
        if (v) { u.voice = v; u.lang = v.lang; }
      }
      u.rate = (opts.rate || st.rate || 0.92) * (opts.slow ? 0.7 : 1);
      u.pitch = 1;
      let done = false;
      const fin = () => { if (!done) { done = true; resolve(true); } };
      u.onend = fin; u.onerror = fin;
      // iOS đôi khi không gọi onend: hẹn giờ dự phòng
      // iOS bỏ qua speak() gọi ngay sau cancel(): chờ một nhịp ngắn
      setTimeout(() => {
        speechSynthesis.speak(u);
        setTimeout(fin, 1500 + (text.length * 110) / (u.rate || 1));
      }, 70);
    });
  };
  TTS.stop = function () {
    TTS._seq = (TTS._seq || 0) + 1;
    try { player.pause(); } catch (e) {}
    if (playerFin) playerFin();
    try { speechSynthesis.cancel(); } catch (e) {}
  };

  /* ---------------------------- Ghi âm ---------------------------- */
  const Rec = { stream: null };
  S.rec = Rec;
  Rec.supported = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
  Rec.ensure = async function () {
    if (Rec.stream && Rec.stream.getTracks().some((t) => t.readyState === "live")) return Rec.stream;
    Rec.stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
    return Rec.stream;
  };
  Rec.release = function () {
    if (Rec.stream) { Rec.stream.getTracks().forEach((t) => t.stop()); Rec.stream = null; }
  };
  function pickMime() {
    const c = ["audio/mp4", "audio/webm;codecs=opus", "audio/webm", "audio/ogg"];
    for (const m of c) if (window.MediaRecorder && MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(m)) return m;
    return "";
  }
  let sharedCtx = null;
  function ctx() {
    if (!sharedCtx) sharedCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (sharedCtx.state === "suspended") sharedCtx.resume();
    return sharedCtx;
  }
  S.audioCtx = ctx;

  /* ---------------------- Nhận diện giọng nói ---------------------- */
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  S.sttSupported = !!SR;

  /* ---------------------------------------------------------------
     S.capture(opts) — một lượt nói: ghi âm + (tuỳ chế độ) nhận diện
     opts.onLevel(0..1), opts.onPartial(text), opts.maxMs, opts.autoStop
     Trả về controller { stop(), done: Promise<capture> }
     capture = { blob, url, levels:[{t,v}], duration, alts:[{t,c}], error }
     --------------------------------------------------------------- */
  const IOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  S.capture = function (opts = {}) {
    if (window.Music) Music.pause(true);
    const st = window.Store ? Store.get().settings : {};
    const wantStt = opts.stt !== false && S.sttSupported && !(st.engine === "azure" && st.azureKey && !opts.forceStt);
    // Nếu lần trước ghi âm + nhận diện tranh micro (iOS), lần này chỉ nhận diện (trừ khi chấm Azure cần bản ghi)
    const azureOn = st.engine === "azure" && st.azureKey;
    if (st.micConflict || IOS) S.micConflict = true; // iOS: ghi âm + nhận diện cùng lúc hay giành micro → chỉ nhận diện
    const wantRec = Rec.supported && st.record !== false && (!S.micConflict || azureOn || opts.stt === false);
    let stopped = false, mr = null, chunks = [], levels = [], t0 = 0, raf = 0, analyser = null, srcNode = null;
    let rec = null, finals = [], interim = "", altsBest = [];
    let resolveDone;
    const done = new Promise((r) => (resolveDone = r));
    let pending = 0;
    const result = { blob: null, url: null, levels, duration: 0, alts: [], error: null, speechStart: null, speechEnd: null };
    const finish = () => {
      if (--pending > 0) return;
      result.alts = buildAlts();
      // Có tiếng nói trong bản ghi nhưng nhận diện trả về rỗng/lỗi micro → nghi tranh micro
      if (wantRec && wantStt && !result.alts.length && heardVoice && !S.micConflict) {
        S.micConflict = true;
        try { Store.setSetting("micConflict", true); } catch (e) {}
        result.error = "conflict";
      }
      // Trả micro ngay sau mỗi lượt: tránh tranh chấp với nhận diện và để loa phát to bình thường
      Rec.release();
      if (window.Music) Music.pause(false);
      resolveDone(result);
    };
    function buildAlts() {
      const base = finals.map((f) => f[0].t).join(" ").trim();
      const alts = [];
      if (base) alts.push({ t: base, c: avg(finals.map((f) => f[0].c)) });
      // các phương án khác: thay từng đoạn bằng phương án thứ 2..n
      finals.forEach((f, idx) => f.slice(1).forEach((alt) => {
        const t = finals.map((g, j) => (j === idx ? alt.t : g[0].t)).join(" ").trim();
        if (t && !alts.find((a) => a.t === t)) alts.push({ t, c: alt.c });
      }));
      if (!alts.length && interim) alts.push({ t: interim, c: 0 });
      return alts;
    }
    const avg = (a) => (a.length ? a.reduce((x, y) => x + (y || 0), 0) / a.length : 0);

    let silenceSince = 0, heardVoice = false;
    async function startRec() {
      pending++;
      try {
        const stream = await Rec.ensure();
        const mime = pickMime();
        mr = new MediaRecorder(stream, mime ? { mimeType: mime } : undefined);
        mr.ondataavailable = (e) => { if (e.data && e.data.size) chunks.push(e.data); };
        mr.onstop = () => {
          result.blob = new Blob(chunks, { type: mr.mimeType || mime || "audio/mp4" });
          result.url = URL.createObjectURL(result.blob);
          result.duration = (performance.now() - t0) / 1000;
          finish();
        };
        mr.start(100);
        t0 = performance.now();
        try {
          const c = ctx();
          srcNode = c.createMediaStreamSource(stream);
          analyser = c.createAnalyser(); analyser.fftSize = 1024;
          srcNode.connect(analyser);
          const buf = new Float32Array(analyser.fftSize);
          const tick = () => {
            if (stopped) return;
            analyser.getFloatTimeDomainData(buf);
            let s = 0; for (let i = 0; i < buf.length; i++) s += buf[i] * buf[i];
            const rms = Math.sqrt(s / buf.length);
            const t = (performance.now() - t0) / 1000;
            levels.push({ t, v: rms });
            opts.onLevel && opts.onLevel(Math.min(1, rms * 12));
            // tự dừng khi im lặng sau khi đã nói
            const thr = noiseFloor() * 3 + 0.008;
            if (rms > thr) { heardVoice = true; silenceSince = 0; }
            if (opts.autoStop !== false) {
              if (rms > thr) { /* đang nói */ }
              else if (heardVoice) { if (!silenceSince) silenceSince = t; else if (t - silenceSince > (opts.silenceSec || 1.6)) ctl.stop(); }
            }
            raf = requestAnimationFrame(tick);
          };
          raf = requestAnimationFrame(tick);
        } catch (e) { /* không có analyser vẫn ghi được */ }
      } catch (e) {
        result.error = result.error || ("mic:" + (e.name || e.message));
        finish();
      }
    }
    function noiseFloor() {
      const first = levels.slice(0, 8).map((l) => l.v);
      if (!first.length) return 0.005;
      return Math.min(...first);
    }
    function startStt() {
      pending++;
      try {
        rec = new SR();
        rec.lang = "en-US";
        rec.interimResults = true;
        rec.maxAlternatives = 5;
        rec.continuous = true;
        rec.onresult = (ev) => {
          interim = "";
          for (let i = ev.resultIndex; i < ev.results.length; i++) {
            const r = ev.results[i];
            if (r.isFinal) {
              const arr = [];
              for (let k = 0; k < r.length; k++) arr.push({ t: r[k].transcript.trim(), c: r[k].confidence });
              finals[i] = arr;
            } else interim += r[0].transcript;
          }
          finals = finals.filter(Boolean);
          if (!result.speechStart) result.speechStart = performance.now();
          result.speechEnd = performance.now();
          const live = finals.map((f) => f[0].t).join(" ") + " " + interim;
          opts.onPartial && opts.onPartial(live.trim());
          if (!wantRec && opts.autoStop !== false) { clearTimeout(rec._sil); rec._sil = setTimeout(() => ctl.stop(), (opts.silenceSec || 1.6) * 1000 + 400); }
        };
        rec.onerror = (e) => {
          if (e.error !== "no-speech" && e.error !== "aborted") result.error = result.error || ("stt:" + e.error);
        };
        rec.onend = () => { finish(); };
        rec.start();
      } catch (e) {
        result.error = result.error || ("stt:" + e.message);
        finish();
      }
    }
    const ctl = {
      stop() {
        if (stopped) return;
        stopped = true;
        cancelAnimationFrame(raf);
        try { srcNode && srcNode.disconnect(); } catch (e) {}
        try { mr && mr.state !== "inactive" && mr.stop(); } catch (e) {}
        try { rec && rec.stop(); } catch (e) {}
        // bảo hiểm: nếu nhận diện không trả kết quả trong 2.5s
        setTimeout(() => { if (pending > 0) { pending = 1; finish(); } }, 2500);
      },
      done
    };
    if (wantRec) startRec();
    if (wantStt) startStt();
    if (!wantRec && !wantStt) { result.error = "unsupported"; pending = 1; finish(); }
    if (opts.maxMs) setTimeout(() => ctl.stop(), opts.maxMs);
    return ctl;
  };

  /* ------------- Phân tích độ trôi chảy từ file ghi âm ------------- */
  function fluencyFromLevels(levels, nWords) {
    if (!levels || levels.length < 10) return null;
    const vals = levels.map((l) => l.v).sort((a, b) => a - b);
    const floor = vals[Math.floor(vals.length * 0.1)] || 0.003;
    const peak = vals[Math.floor(vals.length * 0.95)] || 0.05;
    const thr = floor + (peak - floor) * 0.18;
    const voiced = levels.filter((l) => l.v > thr);
    if (!voiced.length) return null;
    const start = voiced[0].t, end = voiced[voiced.length - 1].t;
    const speechDur = Math.max(0.3, end - start);
    // tìm các khoảng lặng > 0.45s bên trong lời nói
    let pauses = 0, longPauses = 0, lastVoiced = start;
    levels.forEach((l) => {
      if (l.t < start || l.t > end) return;
      if (l.v > thr) {
        const gap = l.t - lastVoiced;
        if (gap > 0.45) pauses++;
        if (gap > 1.0) longPauses++;
        lastVoiced = l.t;
      }
    });
    const wpm = nWords / (speechDur / 60);
    return { speechDur, pauses, longPauses, wpm, start, end };
  }
  S.fluencyFromLevels = fluencyFromLevels;

  /* ------------------------- CHẤM CƠ BẢN ------------------------- */
  // Căn từ: câu mẫu vs câu máy nghe được
  function alignWords(target, heard) {
    const { ops } = alignSeq(target, heard, (x, y) => x === y || (x.length > 3 && phoneSim(x, y) >= 0.85));
    return ops;
  }
  S.scoreBasic = async function (refText, cap) {
    await S.loadCMU();
    const toks = displayTokens(refText);
    const tWords = []; // từng từ chuẩn hoá, kèm index token hiển thị
    toks.forEach((tk, ti) => tk.n.forEach((w) => tWords.push({ w, ti })));
    const alts = (cap.alts || []).map((a) => ({ ...a, words: norm(a.t) }));
    const best = alts[0] ? alts[0].words : [];
    const altSets = alts.slice(1).map((a) => new Set(a.words));
    const ops = alignWords(tWords.map((x) => x.w), best);
    const wordRes = tWords.map((x) => ({ w: x.w, ti: x.ti, status: "miss", heard: null, issues: [] }));
    ops.forEach((o) => {
      if (o.ai === undefined) return;
      const wr = wordRes[o.ai];
      if (o.op === "eq") { wr.status = o.a === o.b ? "good" : "ok"; wr.heard = o.b; if (o.a !== o.b) wr.issues = diagnoseWord(o.a, o.b); }
      else if (o.op === "sub") { wr.heard = o.b; wr.status = "bad"; }
      else wr.status = "miss";
    });
    // Từ máy nghe sai: luôn chỉ ra lỗi âm (dựa trên phương án nghe được nhiều nhất).
    // Nếu phương án nhận diện phụ có đúng từ đó → coi là "tạm được" (vàng), không phải "tốt".
    wordRes.forEach((wr) => {
      if (wr.status === "bad") {
        wr.issues = diagnoseWord(wr.w, wr.heard);
        if (altSets.some((s) => s.has(wr.w)) || phoneSim(wr.w, wr.heard || "") >= 0.85) wr.status = "ok";
      } else if (wr.status === "miss" && altSets.some((s) => s.has(wr.w))) wr.status = "ok";
      if ((wr.status === "bad" || wr.status === "ok") && wr.heard && wr.heard !== wr.w && !wr.issues.length)
        wr.issues = [{ sound: "", heard: "", tip: "Từ “" + wr.w + "” máy nghe thành “" + wr.heard + "”. Nghe mẫu chậm, đọc đủ từng âm tiết và âm cuối.", module: MODULE_OF_FINAL }];
      if (wr.status === "miss") wr.issues = wr.w.length > 2 ? [{ sound: "", heard: "", tip: "Từ “" + wr.w + "” máy không nghe thấy — có thể anh đọc quá nhỏ, quá nhanh hoặc nuốt mất từ.", module: "linking" }] : [];
    });
    // Từ nội dung (danh, động, tính từ) quan trọng hơn từ chức năng
    const FUNC = new Set(["a", "an", "the", "to", "of", "for", "at", "in", "on", "it", "i", "is", "am", "are", "and", "will", "this", "that", "you", "we", "my", "your", "be", "do", "can", "with", "me", "us", "our", "by", "as", "or", "so", "but", "not", "have", "has"]);
    // Tên riêng của người học (tiếng Việt) máy không nhận diện được → không chấm
    const IGN = new Set(norm(Store.get().settings.name || ""));
    wordRes.forEach((wr) => { if (IGN.has(wr.w)) { wr.status = "good"; wr.issues = []; } });
    const wgt = (w) => (IGN.has(w) ? 0 : FUNC.has(w) ? 0.5 : 1.5);
    const VAL = { good: 1, ok: 0.45, bad: 0.12, miss: 0 };
    const totalW = wordRes.reduce((a, w) => a + wgt(w.w), 0) || 1;
    const gotW = wordRes.reduce((a, w) => a + wgt(w.w) * VAL[w.status], 0);
    const heardCount = wordRes.filter((w) => w.status !== "miss" && !IGN.has(w.w)).length;
    const n = wordRes.filter((w) => !IGN.has(w.w)).length || 1;
    // phạt nhẹ cho từ thừa
    const extra = Math.max(0, best.length - heardCount);
    let accuracy = Math.round((gotW / totalW) * 100 - Math.min(10, extra * 3));
    const completeness = Math.round((heardCount / n) * 100);
    const flu = fluencyFromLevels(cap.levels, best.length || n);
    let fluency = null;
    if (flu) {
      let f = 100;
      if (flu.wpm < 60) f -= Math.min(35, (60 - flu.wpm) * 0.8);
      if (flu.wpm > 190) f -= Math.min(20, (flu.wpm - 190) * 0.4);
      f -= flu.pauses * 6 + flu.longPauses * 8;
      fluency = Math.max(20, Math.round(f));
    }
    if (!best.length) { accuracy = 0; }
    accuracy = Math.max(0, Math.min(100, accuracy));
    let overall = Math.round(fluency == null ? accuracy * 0.9 + completeness * 0.1 : accuracy * 0.7 + completeness * 0.1 + fluency * 0.2);
    if (wordRes.some((w) => (w.status === "bad" || w.status === "miss") && !FUNC.has(w.w) && !IGN.has(w.w))) overall = Math.min(overall, 79);
    // tổng hợp mẹo
    const tips = [];
    const seen = new Set();
    wordRes.forEach((w) => w.issues.forEach((is) => { const k = is.tip; if (!seen.has(k)) { seen.add(k); tips.push({ ...is, word: w.w }); } }));
    if (flu && flu.wpm < 60) tips.push({ tip: "Tốc độ " + Math.round(flu.wpm) + " từ/phút — hơi chậm. Mục tiêu 90-130 từ/phút: đọc theo cụm ý, đừng tách từng từ.", module: "linking" });
    if (flu && flu.pauses >= 2) tips.push({ tip: "Có " + flu.pauses + " lần ngắt quãng giữa câu. Nghe mẫu và nhại theo cả cụm (shadowing) để nói liền mạch hơn.", module: "linking" });
    return {
      engine: "basic", overall, accuracy, completeness, fluency, prosody: null,
      transcript: alts[0] ? alts[0].t : "", alts: alts.map((a) => a.t),
      tokens: toks.map((tk, ti) => {
        const ws = wordRes.filter((w) => w.ti === ti);
        let status = "good";
        if (!ws.length) status = "good";
        else if (ws.some((w) => w.status === "miss")) status = ws.every((w) => w.status === "miss") ? "miss" : "bad";
        else if (ws.some((w) => w.status === "bad")) status = "bad";
        else if (ws.some((w) => w.status === "ok")) status = "ok";
        const ph = ws.length === 1 ? phones(ws[0].w) : null;
        return { raw: tk.raw, status, heard: ws.map((w) => w.heard).filter(Boolean).join(" "), issues: ws.flatMap((w) => w.issues), ipa: ph ? S.toIPA(ph) : "" };
      }),
      tips, flu, error: cap.error
    };
  };

  /* ------------------------- AZURE (chuẩn) ------------------------- */
  let azureLoading = null;
  function loadAzure() {
    if (window.SpeechSDK) return Promise.resolve(window.SpeechSDK);
    if (azureLoading) return azureLoading;
    azureLoading = new Promise((res, rej) => {
      const s = document.createElement("script");
      s.src = "https://cdn.jsdelivr.net/npm/microsoft-cognitiveservices-speech-sdk@1.40.0/distrib/browser/microsoft.cognitiveservices.speech.sdk.bundle-min.js";
      s.onload = () => res(window.SpeechSDK);
      s.onerror = () => { azureLoading = null; rej(new Error("Không tải được Azure SDK (kiểm tra mạng)")); };
      document.head.appendChild(s);
    });
    return azureLoading;
  }
  // Chuyển file ghi âm (mp4/webm) → WAV 16kHz mono PCM16
  async function toWav16k(blob) {
    const buf = await blob.arrayBuffer();
    const c = ctx();
    const audio = await new Promise((res, rej) => c.decodeAudioData(buf.slice(0), res, rej));
    const len = Math.ceil(audio.duration * 16000);
    const off = new (window.OfflineAudioContext || window.webkitOfflineAudioContext)(1, len, 16000);
    const src = off.createBufferSource(); src.buffer = audio; src.connect(off.destination); src.start(0);
    const rendered = await off.startRendering();
    const data = rendered.getChannelData(0);
    const out = new DataView(new ArrayBuffer(44 + data.length * 2));
    const wr = (o, s) => { for (let i = 0; i < s.length; i++) out.setUint8(o + i, s.charCodeAt(i)); };
    wr(0, "RIFF"); out.setUint32(4, 36 + data.length * 2, true); wr(8, "WAVE"); wr(12, "fmt ");
    out.setUint32(16, 16, true); out.setUint16(20, 1, true); out.setUint16(22, 1, true);
    out.setUint32(24, 16000, true); out.setUint32(28, 32000, true); out.setUint16(32, 2, true); out.setUint16(34, 16, true);
    wr(36, "data"); out.setUint32(40, data.length * 2, true);
    for (let i = 0; i < data.length; i++) { const v = Math.max(-1, Math.min(1, data[i])); out.setInt16(44 + i * 2, v < 0 ? v * 0x8000 : v * 0x7fff, true); }
    return new Blob([out], { type: "audio/wav" });
  }
  S.toWav16k = toWav16k;

  const IPA_TIP = {
    "θ": "TH", "ð": "DH", "ʃ": "SH", "s": "S", "r": "R", "ɹ": "R", "l": "L", "n": "N", "i": "IY", "iː": "IY", "ɪ": "IH",
    "æ": "AE", "ɛ": "EH", "e": "EH", "z": "Z", "v": "V", "w": "W", "dʒ": "JH", "tʃ": "CH", "t": "T", "p": "P", "ɝ": "ER", "ɚ": "ER", "oʊ": "OW", "eɪ": "EY",
    "d": "D", "k": "K", "b": "B", "ɡ": "G", "g": "G", "f": "F", "m": "M", "ŋ": "NG"
  };
  function azureTip(expectIpa, heardIpa, isFinal) {
    const a = IPA_TIP[expectIpa], b = IPA_TIP[heardIpa];
    if (a && b) { const r = SUB_TIPS.find((x) => x.a === a && x.b.includes(b)); if (r) return { tip: r.tip, module: r.module }; }
    if (a) { const r = SUB_TIPS.find((x) => x.a === a); if (isFinal && FINAL_TIP[a]) return { tip: FINAL_TIP[a], module: MODULE_OF_FINAL }; if (r) return { tip: r.tip, module: r.module }; }
    if (isFinal && a && FINAL_TIP[a]) return { tip: FINAL_TIP[a], module: MODULE_OF_FINAL };
    return { tip: "Âm /" + expectIpa + "/ chưa chuẩn — bấm nghe mẫu chậm và nhại lại.", module: null };
  }

  S.scoreAzure = async function (refText, cap) {
    const st = Store.get().settings;
    if (!cap.blob) throw new Error("Không có bản ghi âm");
    const [SDK, wav] = await Promise.all([loadAzure(), toWav16k(cap.blob)]);
    const sc = SDK.SpeechConfig.fromSubscription(st.azureKey.trim(), (st.azureRegion || "southeastasia").trim());
    sc.speechRecognitionLanguage = "en-US";
    const ac = SDK.AudioConfig.fromWavFileInput(new File([wav], "a.wav", { type: "audio/wav" }));
    const pa = new SDK.PronunciationAssessmentConfig(refText || "", SDK.PronunciationAssessmentGradingSystem.HundredMark, SDK.PronunciationAssessmentGranularity.Phoneme, !!refText);
    try { pa.phonemeAlphabet = "IPA"; pa.nbestPhonemeCount = 5; pa.enableProsodyAssessment = true; } catch (e) {}
    const r = new SDK.SpeechRecognizer(sc, ac);
    pa.applyTo(r);
    const res = await new Promise((ok, bad) => r.recognizeOnceAsync(ok, bad));
    try { r.close(); } catch (e) {}
    if (res.reason === SDK.ResultReason.Canceled) {
      const cd = SDK.CancellationDetails.fromResult(res);
      throw new Error("Azure từ chối: " + (cd.errorDetails || cd.reason));
    }
    const json = JSON.parse(res.properties.getProperty(SDK.PropertyId.SpeechServiceResponse_JsonResult) || "{}");
    const nb = (json.NBest || [])[0];
    if (!nb) return { engine: "azure", overall: 0, accuracy: 0, completeness: 0, fluency: 0, prosody: null, transcript: "", tokens: displayTokens(refText).map((t) => ({ raw: t.raw, status: "miss", issues: [] })), tips: [{ tip: "Máy không nghe thấy gì. Nói to và gần micro hơn." }] };
    const PA = nb.PronunciationAssessment || {};
    const words = (nb.Words || []).filter((w) => (w.PronunciationAssessment || {}).ErrorType !== "Insertion");
    const toks = displayTokens(refText);
    let wi = 0;
    const tips = [], seen = new Set();
    const oneToOne = words.length === toks.length;
    const tokens = toks.map((tk, ti) => {
      const ws = [];
      if (oneToOne) { if (words[ti]) ws.push(words[ti]); }
      else tk.n.forEach(() => { if (words[wi]) ws.push(words[wi]); wi++; });
      let issues = [], minScore = 100, status = "good", phonesOut = [];
      ws.forEach((w) => {
        const wpa = w.PronunciationAssessment || {};
        const et = wpa.ErrorType || "None";
        minScore = Math.min(minScore, wpa.AccuracyScore == null ? 100 : wpa.AccuracyScore);
        if (et === "Omission") status = "miss";
        (w.Phonemes || []).forEach((p, pi, arr) => {
          const ppa = p.PronunciationAssessment || {};
          const sc2 = ppa.AccuracyScore == null ? 100 : ppa.AccuracyScore;
          const nbp = (ppa.NBestPhonemes || [])[0];
          const heardAs = nbp && nbp.Phoneme !== p.Phoneme ? nbp.Phoneme : null;
          phonesOut.push({ p: p.Phoneme, score: Math.round(sc2), heard: heardAs });
          if (sc2 < 60) {
            const t = azureTip(p.Phoneme, heardAs, pi === arr.length - 1);
            issues.push({ sound: p.Phoneme, heard: heardAs || "?", tip: t.tip, module: t.module });
          }
        });
        if (et === "UnexpectedBreak") issues.push({ tip: "Ngắt quãng bất thường trước từ này — nói liền mạch hơn.", module: "linking" });
        if (et === "MissingBreak") issues.push({ tip: "Nên ngắt nghỉ nhẹ ở đây (dấu phẩy/hết ý).", module: "intonation" });
        if (et === "Monotone") issues.push({ tip: "Giọng đều đều — nhấn mạnh từ khoá, lên xuống giọng tự nhiên hơn.", module: "intonation" });
      });
      if (status !== "miss") status = minScore >= 80 ? "good" : minScore >= 60 ? "ok" : "bad";
      issues.forEach((is) => { if (!seen.has(is.tip)) { seen.add(is.tip); tips.push({ ...is, word: tk.raw }); } });
      return { raw: tk.raw, status, score: Math.round(minScore), issues, phones: phonesOut };
    });
    return {
      engine: "azure",
      overall: Math.round(PA.PronScore != null ? PA.PronScore : PA.AccuracyScore || 0),
      accuracy: Math.round(PA.AccuracyScore || 0),
      fluency: PA.FluencyScore != null ? Math.round(PA.FluencyScore) : null,
      completeness: PA.CompletenessScore != null ? Math.round(PA.CompletenessScore) : 100,
      prosody: PA.ProsodyScore != null ? Math.round(PA.ProsodyScore) : null,
      transcript: nb.Display || json.DisplayText || "",
      tokens, tips
    };
  };

  /* -------- Điểm chấm thống nhất: tự chọn Azure nếu đã cài, không thì cơ bản -------- */
  S.assess = async function (refText, cap) {
    const st = Store.get().settings;
    if (st.engine === "azure" && st.azureKey && cap.blob) {
      try { return await S.scoreAzure(refText, cap); }
      catch (e) {
        const r = await S.scoreBasic(refText, cap);
        r.warn = "Azure lỗi (" + e.message + "). Đang dùng chấm cơ bản.";
        if (!cap.alts.length) r.warn += " Chấm cơ bản cần nhận diện giọng nói, nên lượt này không có điểm.";
        return r;
      }
    }
    return S.scoreBasic(refText, cap);
  };

  // Chỉ cần lời nói thành chữ (cho nhập vai/hội thoại AI). Azure: nhận diện tự do.
  S.transcribe = async function (cap) {
    if (cap.alts && cap.alts.length) return cap.alts.map((a) => a.t);
    const st = Store.get().settings;
    if (st.azureKey && cap.blob) {
      try {
        const [SDK, wav] = await Promise.all([loadAzure(), toWav16k(cap.blob)]);
        const sc = SDK.SpeechConfig.fromSubscription(st.azureKey.trim(), (st.azureRegion || "southeastasia").trim());
        sc.speechRecognitionLanguage = "en-US";
        const r = new SDK.SpeechRecognizer(sc, SDK.AudioConfig.fromWavFileInput(new File([wav], "a.wav")));
        const res = await new Promise((ok, bad) => r.recognizeOnceAsync(ok, bad));
        try { r.close(); } catch (e) {}
        return res.text ? [res.text] : [];
      } catch (e) { return []; }
    }
    return [];
  };

  // Kiểm tra câu trả lời theo nhóm từ khoá
  S.matchGroups = function (texts, groups) {
    for (const t of texts) {
      const s = " " + norm(t).join(" ") + " ";
      const compact = s.replace(/ /g, "");
      // so cả bản bỏ dấu cách: "sun rise" = "sunrise", "ha noi" = "hanoi", "d a n g" = "dang"
      const ok = groups.every((g) => g.some((alt) => { const a = norm(alt).join(" "); return s.includes(" " + a + " ") || (a.length >= 4 && compact.includes(a.replace(/ /g, ""))); }));
      if (ok) return true;
    }
    return false;
  };
})();
