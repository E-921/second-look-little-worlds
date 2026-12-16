// audio.js — every sound synthesised with WebAudio: a soft print-shop
// palette of pencil ticks, paper thuds, and little major-key chimes whose
// pitch climbs with the streak. No files, no network.

let ctx = null;
let master = null;

export function ensureAudio() {
  if (ctx) {
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  ctx = new AC();
  master = ctx.createGain();
  master.gain.value = 0.5;
  master.connect(ctx.destination);
  return ctx;
}

function tone(freq, { type = 'sine', dur = 0.18, gain = 0.22, delay = 0, slide = null } = {}) {
  if (!ensureAudio()) return;
  const t0 = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const env = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slide) osc.frequency.exponentialRampToValueAtTime(slide, t0 + dur);
  env.gain.setValueAtTime(0, t0);
  env.gain.linearRampToValueAtTime(gain, t0 + 0.012);
  env.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(env).connect(master);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

function noise({ dur = 0.12, gain = 0.16, delay = 0, low = 900 } = {}) {
  if (!ensureAudio()) return;
  const t0 = ctx.currentTime + delay;
  const len = Math.max(1, Math.floor(ctx.sampleRate * dur));
  const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = ctx.createBufferSource();
  src.buffer = buffer;
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = low;
  const env = ctx.createGain();
  env.gain.setValueAtTime(gain, t0);
  env.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  src.connect(filter).connect(env).connect(master);
  src.start(t0);
}

// A found lie: two notes, a step higher for every link in the streak.
export function playFound(streak = 1) {
  const base = 523.25 * Math.pow(2, Math.min(streak - 1, 8) / 12);
  tone(base, { type: 'triangle', dur: 0.16, gain: 0.24 });
  tone(base * 1.5, { type: 'triangle', dur: 0.24, gain: 0.22, delay: 0.07 });
  noise({ dur: 0.05, gain: 0.05, low: 3200 });
}

export function playMiss() {
  tone(146.83, { type: 'sine', dur: 0.22, gain: 0.26, slide: 98 });
  noise({ dur: 0.14, gain: 0.12, low: 500 });
}

export function playHint(stage = 1) {
  tone(stage === 1 ? 659.25 : 783.99, { type: 'sine', dur: 0.3, gain: 0.16 });
  tone(stage === 1 ? 987.77 : 1174.66, { type: 'sine', dur: 0.34, gain: 0.12, delay: 0.09 });
}

export function playClick() {
  noise({ dur: 0.04, gain: 0.08, low: 2600 });
  tone(880, { type: 'triangle', dur: 0.06, gain: 0.08 });
}

export function playBlink() {
  tone(1174.66, { type: 'sine', dur: 0.07, gain: 0.07 });
}

export function playTick() {
  tone(1046.5, { type: 'square', dur: 0.045, gain: 0.05 });
}

// Card cleared: a small rising figure and the stamp coming down.
export function playClear() {
  [523.25, 659.25, 783.99, 1046.5].forEach((f, i) =>
    tone(f, { type: 'triangle', dur: 0.32, gain: 0.22, delay: i * 0.1 }));
  noise({ dur: 0.16, gain: 0.2, delay: 0.42, low: 700 });
  tone(196, { type: 'sine', dur: 0.3, gain: 0.24, delay: 0.42, slide: 130.81 });
}

export function playFail() {
  [392, 329.63, 261.63].forEach((f, i) =>
    tone(f, { type: 'triangle', dur: 0.34, gain: 0.18, delay: i * 0.16 }));
}
