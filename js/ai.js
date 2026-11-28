/* ai.js — Gia sư AI (Claude). Tuỳ chọn: chỉ chạy khi anh dán API key trong Cài đặt.
   Key chỉ lưu trên điện thoại của anh, gửi thẳng tới api.anthropic.com. */
(function () {
  const AI = {};
  window.AI = AI;
  AI.enabled = () => !!(Store.get().settings.claudeKey || "").trim();

  AI.call = async function (system, messages, opts = {}) {
    const st = Store.get().settings;
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": st.claudeKey.trim(),
        "anthropic-version": "2023-06-01",
        "anthropic-dangerous-direct-browser-access": "true"
      },
      body: JSON.stringify({ model: st.claudeModel || "claude-haiku-5-5", max_tokens: opts.max || 600, system, messages })
    });
    if (!res.ok) {
      let msg = res.status + "";
      try { const j = await res.json(); msg = (j.error && j.error.message) || msg; } catch (e) {}
      if (res.status === 401) msg = "API key không đúng";
      throw new Error(msg);
    }
    const j = await res.json();
    return (j.content || []).map((c) => c.text || "").join("");
  };
  AI.json = async function (system, messages, opts) {
    const txt = await AI.call(system + "\nReturn ONLY one valid JSON object, no markdown fences.", messages, opts);
    const m = txt.match(/\{[\s\S]*\}/);
    if (!m) throw new Error("AI trả lời sai định dạng");
    return JSON.parse(m[0]);
  };

  const learner = () => {
    const s = Store.get();
    return `The learner is ${s.settings.name || "a Vietnamese professional"}, a Vietnamese company director, English level ${s.level ? s.level.cefr : "A2"} (about TOEIC ${s.level ? s.level.toeic : 300}). Goal: confident spoken English for business and daily life.`;
  };

  /* Hội thoại nhập vai tự do. history: [{role:'assistant'|'user', content}] */
  AI.talk = async function (scenario, history) {
    const sys = `You are a friendly English conversation partner inside a speaking app. ${learner()}
Scenario: ${scenario.en}. You play: ${scenario.role}. Stay in character.
Rules: reply in 1-2 short sentences of simple natural English (A2-B1), then ask ONE question to keep the learner talking. The learner's text comes from speech recognition, so ignore punctuation and small recognition errors; never correct capitalization.
Also coach: if the learner's last message has a real grammar/word-choice mistake or sounds unnatural, give a better version. If it is fine, set "better" to null.
JSON shape: {"reply": "...", "reply_vn": "Vietnamese translation of reply", "better": "improved version of the learner's sentence or null", "why_vn": "1 short Vietnamese explanation or empty", "score": 0-100 (how natural/correct the learner's message was)}`;
    return AI.json(sys, history, { max: 500 });
  };
  AI.opener = async function (scenario) {
    const sys = `You are an English conversation partner. ${learner()} Scenario: ${scenario.en}. You play: ${scenario.role}. Start the conversation with 1-2 short simple sentences and a question.
JSON: {"reply":"...","reply_vn":"Vietnamese translation"}`;
    return AI.json(sys, [{ role: "user", content: "Start." }], { max: 200 });
  };
  AI.summary = async function (scenario, history) {
    const sys = `You are an English speaking coach. ${learner()} Review this practice conversation (learner = "user"). Write feedback in Vietnamese.
JSON: {"score":0-100,"strengths_vn":["..."],"fix":[{"said":"what learner said","better":"natural version","why_vn":"..."}],"phrases":[{"en":"useful phrase for next time","vn":"..."}]} (max 3 items each)`;
    const transcript = history.map((m) => (m.role === "user" ? "Learner: " : "Partner: ") + m.content).join("\n");
    return AI.json(sys, [{ role: "user", content: "Scenario: " + scenario.en + "\n\n" + transcript }], { max: 900 });
  };

  /* Chấm câu trả lời nhập vai khi không khớp từ khoá */
  AI.judge = async function (context, goalVn, said, model) {
    const sys = `You grade a Vietnamese learner's spoken reply in an English roleplay. ${learner()} Be fair and encouraging: accept any reply that achieves the communicative goal with understandable English, even if imperfect. Text comes from speech recognition.
JSON: {"ok": true|false, "better": "a natural version of what they tried to say", "why_vn": "short Vietnamese feedback"}`;
    return AI.json(sys, [{ role: "user", content: `Partner said: "${context}"\nLearner's goal (Vietnamese): ${goalVn}\nExample good answer: "${model}"\nLearner said: "${said}"` }], { max: 300 });
  };

  /* Chấm bài viết */
  AI.write = async function (taskVn, model, text) {
    const sys = `You are an English writing coach for business English. ${learner()} Correct the learner's writing. Explain in Vietnamese, simply.
JSON: {"score":0-100,"corrected":"full corrected text","notes_vn":["max 3 short notes on the most important fixes"],"upgrade":"one more professional version"}`;
    return AI.json(sys, [{ role: "user", content: `Task: ${taskVn}\nSample answer: ${model}\nLearner wrote: ${text}` }], { max: 700 });
  };

  /* Giải thích từ */
  AI.explain = async function (word, sentence) {
    const sys = `Explain an English word for a Vietnamese A2 learner. JSON: {"vn":"nghĩa tiếng Việt trong ngữ cảnh","ipa":"/.../","example":"short business example","example_vn":"..."}`;
    return AI.json(sys, [{ role: "user", content: `Word: "${word}" in sentence: "${sentence}"` }], { max: 200 });
  };
})();
