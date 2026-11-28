/* music.js — nhạc nền lo-fi nhẹ tự tổng hợp (không cần file), tự nhỏ lại khi máy đọc / tắt khi ghi âm */
(function () {
  const Music = { on: false };
  window.Music = Music;
  let ctx = null, master = null, timer = 0, step = 0, nextT = 0, ducked = false, paused = false;
  const BPM = 72, BEAT = 60 / BPM, VOL = 0.07;
  // Vòng hợp âm jazz nhẹ: Fmaj7 – Em7 – Dm7 – Cmaj7 (mỗi hợp âm 4 phách)
  const CHORDS = [[53, 57, 60, 64], [52, 55, 59, 62], [50, 53, 57, 60], [48, 52, 55, 59]];
  const BASS = [41, 40, 38, 36];
  const MELO = [72, 0, 69, 0, 67, 0, 64, 0, 71, 0, 67, 0, 69, 0, 0, 0];
  const hz = (m) => 440 * Math.pow(2, (m - 69) / 12);
  const enabled = () => !window.Store || Store.get().settings.music !== false;

  function tone(f, t, dur, vol, type, cutoff) {
    const o = ctx.createOscillator(), g = ctx.createGain(), lp = ctx.createBiquadFilter();
    o.type = type || "sine"; o.frequency.value = f;
    lp.type = "lowpass"; lp.frequency.value = cutoff || 1400;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.03);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(lp).connect(g).connect(master);
    o.start(t); o.stop(t + dur + 0.05);
  }
  function hat(t, vol) {
    const len = 0.05, buf = ctx.createBuffer(1, ctx.sampleRate * len, ctx.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
    const s = ctx.createBufferSource(), hp = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = buf; hp.type = "highpass"; hp.frequency.value = 7000; g.gain.value = vol;
    s.connect(hp).connect(g).connect(master); s.start(t);
  }
  function kick(t) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.frequency.setValueAtTime(110, t); o.frequency.exponentialRampToValueAtTime(45, t + 0.18);
    g.gain.setValueAtTime(0.5, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.3);
    o.connect(g).connect(master); o.start(t); o.stop(t + 0.32);
  }
  function schedule() {
    while (nextT < ctx.currentTime + 0.4) {
      const half = step % 2 === 0, beat = Math.floor(step / 2), bar = Math.floor(beat / 4) % 4;
      const t = nextT + (half ? 0 : BEAT * 0.08); // chút swing
      if (half && beat % 4 === 0) CHORDS[bar].forEach((m) => tone(hz(m), t, BEAT * 3.8, 0.09, "triangle", 900));
      if (half && beat % 4 === 0) tone(hz(BASS[bar]), t, BEAT * 1.6, 0.22, "sine", 400);
      if (half && beat % 4 === 2) tone(hz(BASS[bar] + 7), t, BEAT * 1.2, 0.16, "sine", 400);
      if (half && (beat % 4 === 0 || beat % 4 === 2.5)) kick(t);
      if (half && beat % 4 === 2) hat(t, 0.05);
      hat(t, half ? 0.025 : 0.015);
      const m = MELO[step % 16];
      if (m && bar % 2 === 1) tone(hz(m), t, BEAT * 0.9, 0.05, "sine", 2200);
      nextT += BEAT / 2; step++;
    }
  }
  Music.start = function () {
    if (!enabled()) return;
    try {
      ctx = Speech.audioCtx();
      if (ctx.state === "suspended") ctx.resume();
      if (!master) { master = ctx.createGain(); master.gain.value = 0; master.connect(ctx.destination); }
      if (Music.on) return;
      Music.on = true; paused = false; ducked = false;
      nextT = ctx.currentTime + 0.1; step = 0;
      timer = setInterval(schedule, 100);
      fade();
    } catch (e) {}
  };
  Music.stop = function () {
    Music.on = false; clearInterval(timer);
    if (master && ctx) { master.gain.cancelScheduledValues(ctx.currentTime); master.gain.setTargetAtTime(0, ctx.currentTime, 0.15); }
  };
  function fade() {
    if (!master || !ctx) return;
    const v = !Music.on || paused ? 0 : ducked ? VOL * 0.3 : VOL;
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.setTargetAtTime(v, ctx.currentTime, 0.2);
  }
  Music.duck = (on) => { ducked = on; fade(); };      // nhỏ lại khi máy đọc
  Music.pause = (on) => { paused = on; if (master && ctx) { master.gain.cancelScheduledValues(ctx.currentTime); master.gain.setTargetAtTime(on ? 0 : (ducked ? VOL * 0.3 : VOL), ctx.currentTime, on ? 0.03 : 0.4); } }; // tắt hẳn khi ghi âm
})();
