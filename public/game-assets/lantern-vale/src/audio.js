// audio.js — tiny WebAudio synth: chimes for pickups, a low warning tone
// inside the dark, and a soft wind bed while gusts blow. No audio files;
// everything starts on the first user gesture.
let AC = null, windGain = null;

addEventListener('gamepause', () => AC?.suspend());
addEventListener('gameresume', () => AC?.resume());
function ensureContext() {
  if (document.body.hasAttribute('data-paused')) return null;
  if (!AC) {
    try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch { return null; }
  }
  if (AC.state === 'suspended') AC.resume();
  return AC;
}

export function tone(freq, dur = .2, type = 'sine', vol = .12) {
  const ac = ensureContext(); if (!ac) return;
  const o = ac.createOscillator(), g = ac.createGain();
  o.frequency.value = freq; o.type = type;
  g.gain.setValueAtTime(vol, ac.currentTime);
  g.gain.exponentialRampToValueAtTime(.001, ac.currentTime + dur);
  o.connect(g).connect(ac.destination);
  o.start(); o.stop(ac.currentTime + dur);
}

export function chime(notes, step = .13) {
  notes.forEach((f, i) => setTimeout(() => tone(f, .34), i * step * 1000));
}

export function setWind(on) {
  const ac = ensureContext(); if (!ac) return;
  if (on && !windGain) {
    const len = ac.sampleRate * 2, buf = ac.createBuffer(1, len, ac.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    const src = ac.createBufferSource(); src.buffer = buf; src.loop = true;
    const filter = ac.createBiquadFilter(); filter.type = 'bandpass'; filter.frequency.value = 480;
    windGain = ac.createGain(); windGain.gain.value = 0;
    src.connect(filter).connect(windGain).connect(ac.destination);
    src.start();
  }
  if (windGain) windGain.gain.linearRampToValueAtTime(on ? .05 : 0, ac.currentTime + .6);
}
