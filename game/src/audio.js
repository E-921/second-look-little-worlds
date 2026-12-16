// Synthesised sounds, no files: a chime that climbs with the streak,
// a soft thud for a miss, a sweep for a hint, a small arpeggio to clear.

let ctx = null;

function ensure() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) ctx = new AC();
  }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, at, dur, type = 'sine', gain = 0.12) {
  const c = ensure();
  if (!c) return;
  const osc = c.createOscillator();
  const amp = c.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  amp.gain.setValueAtTime(gain, c.currentTime + at);
  amp.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + at + dur);
  osc.connect(amp).connect(c.destination);
  osc.start(c.currentTime + at);
  osc.stop(c.currentTime + at + dur + 0.02);
}

export function soundFound(streak, muted) {
  if (muted) return;
  const base = 523 * Math.pow(1.059, Math.min(streak - 1, 10));
  tone(base, 0, 0.34, 'sine', 0.14);
  tone(base * 1.5, 0.07, 0.4, 'sine', 0.1);
  tone(base * 2, 0.14, 0.46, 'triangle', 0.06);
}

export function soundMiss(muted) {
  if (muted) return;
  tone(146, 0, 0.22, 'triangle', 0.13);
  tone(110, 0.05, 0.26, 'sine', 0.1);
}

export function soundHint(muted) {
  if (muted) return;
  tone(392, 0, 0.3, 'sine', 0.08);
  tone(587, 0.12, 0.36, 'sine', 0.08);
}

export function soundCleared(muted) {
  if (muted) return;
  [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.13, 0.55, 'triangle', 0.11));
}

export function soundTick(muted) {
  if (muted) return;
  tone(880, 0, 0.07, 'square', 0.03);
}
