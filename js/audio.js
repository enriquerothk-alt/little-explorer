/* Soft synthesized sounds and the browser's own voices. Nothing is downloaded. */
(function () {
  let ctx, on = true, lang = 'en';
  const voiceLang = { en: 'en-US', es: 'es-ES', he: 'he-IL' };
  const favorites = { en: ['Samantha'], es: ['Mónica', 'Monica', 'Paulina'], he: ['Carmit'] };

  function tone(freq, dur, { type = 'sine', gain = 0.12, to, delay = 0 } = {}) {
    if (!on) return;
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') ctx.resume();
    const at = ctx.currentTime + delay, o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, at);
    if (to) o.frequency.exponentialRampToValueAtTime(to, at + dur);
    g.gain.setValueAtTime(0.0001, at);
    g.gain.exponentialRampToValueAtTime(gain, at + 0.03);
    g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
    o.connect(g).connect(ctx.destination);
    o.start(at); o.stop(at + dur);
  }

  function say(text, { queue = false } = {}) {
    if (!on || !window.speechSynthesis) return;
    if (!queue) speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = voiceLang[lang];
    const voices = speechSynthesis.getVoices().filter(v => v.lang.replace('_', '-').startsWith(lang));
    u.voice = voices.find(v => favorites[lang].some(f => v.name.startsWith(f))) || voices.find(v => v.lang.replace('_', '-') === u.lang) || voices[0] || null;
    u.rate = 0.85; u.pitch = 1.15;
    speechSynthesis.speak(u);
  }

  window.LE.audio = {
    say,
    pop: () => tone(300, 0.18, { to: 700 }),
    chime: () => [523, 659, 784].forEach((f, i) => tone(f, 0.4, { delay: i * 0.12 })),
    thunk: () => tone(160, 0.2, { type: 'triangle', to: 70, gain: 0.25 }),
    horn: () => { tone(392, 0.25, { type: 'triangle' }); tone(494, 0.25, { type: 'triangle' }); },
    engine: () => tone(70, 0.9, { type: 'sawtooth', to: 130, gain: 0.05 }),
    boop: () => tone(330, 0.25, { to: 250 }),
    set(options) {
      if ('on' in options) { on = options.on; if (!on && window.speechSynthesis) speechSynthesis.cancel(); }
      if ('lang' in options) lang = options.lang;
    }
  };
})();
