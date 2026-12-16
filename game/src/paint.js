// paint.js — shared painting helpers for the sixteen postcards.
// Every scene is painted in a local 604x420 space, twice: once true, once
// with the copy's lies switched on. A "lier" picks the lying value only
// when painting the copy AND that lie belongs to the set being played, so
// a stroll set never shows expert lies as unmarkable extra differences.

export const PW = 604; // panel width in local units
export const PH = 420; // panel height in local units

export function lier(env) {
  return (id, truth, lie) => (env.v === 1 && env.active.has(id) ? lie : truth);
}

// Deterministic scatter so both panels print identical grain, stars, leaves.
export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function rr(c, x, y, w, h, r) {
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r);
  c.closePath();
}

export function rect(c, x, y, w, h, fill) {
  c.fillStyle = fill;
  c.fillRect(x, y, w, h);
}

export function circ(c, x, y, r, fill) {
  c.fillStyle = fill;
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.fill();
}

export function ell(c, x, y, rx, ry, fill) {
  c.fillStyle = fill;
  c.beginPath();
  c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  c.fill();
}

export function poly(c, pts, fill) {
  c.fillStyle = fill;
  c.beginPath();
  c.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
  c.closePath();
  c.fill();
}

export function line(c, x1, y1, x2, y2, stroke, w = 2) {
  c.strokeStyle = stroke;
  c.lineWidth = w;
  c.lineCap = 'round';
  c.beginPath();
  c.moveTo(x1, y1);
  c.lineTo(x2, y2);
  c.stroke();
}

export function sky(c, top, bottom, h = PH) {
  const g = c.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, top);
  g.addColorStop(1, bottom);
  c.fillStyle = g;
  c.fillRect(0, 0, PW, h);
}

export function sun(c, x, y, r, core = '#f7c948', halo = 'rgba(247,201,72,0.28)') {
  circ(c, x, y, r * 2.1, halo);
  circ(c, x, y, r, core);
}

export function moon(c, x, y, r, bite = '#22304d') {
  circ(c, x, y, r, '#f3ead2');
  circ(c, x + r * 0.45, y - r * 0.25, r * 0.85, bite);
}

export function stars(c, seed, n, ymax = 190, alpha = 0.85) {
  const r = rng(seed);
  c.fillStyle = `rgba(255,248,220,${alpha})`;
  for (let i = 0; i < n; i++) {
    const x = r() * PW, y = r() * ymax, s = 0.8 + r() * 1.7;
    c.fillRect(x, y, s, s);
  }
}

export function cloud(c, x, y, s, fill = 'rgba(255,252,244,0.92)') {
  ell(c, x, y, 34 * s, 13 * s, fill);
  ell(c, x - 24 * s, y + 4 * s, 24 * s, 10 * s, fill);
  ell(c, x + 26 * s, y + 4 * s, 26 * s, 11 * s, fill);
  ell(c, x + 2 * s, y - 8 * s, 22 * s, 12 * s, fill);
}

export function hill(c, y, amp, fill, seed = 7) {
  const r = rng(seed);
  c.fillStyle = fill;
  c.beginPath();
  c.moveTo(0, PH);
  c.lineTo(0, y);
  for (let x = 0; x <= PW; x += 76) {
    c.quadraticCurveTo(x + 38, y - amp - r() * amp, x + 76, y - r() * amp * 0.5);
  }
  c.lineTo(PW, PH);
  c.closePath();
  c.fill();
}

// A house front with a pitched roof and a window grid. `lit` decides which
// windows glow; scenes pass a function so one window can lie.
export function house(c, x, y, w, h, wall, roof, opts = {}) {
  rect(c, x, y, w, h, wall);
  poly(c, [[x - 6, y], [x + w / 2, y - (opts.roofH ?? 34)], [x + w + 6, y]], roof);
  const cols = opts.cols ?? 2, rows = opts.rows ?? 2;
  const ww = Math.min(20, (w - 24) / cols - 8), wh = ww * 1.35;
  for (let i = 0; i < cols; i++) {
    for (let j = 0; j < rows; j++) {
      const wx = x + 12 + i * ((w - 24 - ww) / Math.max(1, cols - 1 || 1));
      const wy = y + 16 + j * (wh + 16);
      const lit = opts.lit ? opts.lit(i, j) : false;
      rect(c, wx, wy, ww, wh, lit ? '#ffd97a' : (opts.glass ?? '#39566b'));
      line(c, wx + ww / 2, wy, wx + ww / 2, wy + wh, 'rgba(30,30,40,0.45)', 2);
      line(c, wx, wy + wh / 2, wx + ww, wy + wh / 2, 'rgba(30,30,40,0.45)', 2);
    }
  }
  if (opts.door !== false) {
    const dw = 22, dx = x + w / 2 - dw / 2;
    rr(c, dx, y + h - 46, dw, 46, 9);
    c.fillStyle = opts.doorColor ?? '#5b3a2a';
    c.fill();
    circ(c, dx + dw - 5, y + h - 22, 2.4, '#e8c96a');
  }
}

export function tree(c, x, y, s, leaf = '#4d7c4a', trunk = '#5b4030') {
  rect(c, x - 4 * s, y - 34 * s, 8 * s, 34 * s, trunk);
  circ(c, x, y - 58 * s, 30 * s, leaf);
  circ(c, x - 24 * s, y - 40 * s, 21 * s, leaf);
  circ(c, x + 24 * s, y - 40 * s, 21 * s, leaf);
  circ(c, x - 9 * s, y - 70 * s, 9 * s, 'rgba(255,255,255,0.14)');
}

export function pine(c, x, y, s, leaf = '#2e5d4b') {
  rect(c, x - 3 * s, y - 16 * s, 6 * s, 16 * s, '#4a3428');
  for (let i = 0; i < 3; i++) {
    const w = (34 - i * 8) * s, ty = y - 14 * s - i * 24 * s;
    poly(c, [[x - w, ty], [x, ty - 34 * s], [x + w, ty]], leaf);
  }
}

export function lamp(c, x, y, lit = true, s = 1) {
  line(c, x, y, x, y - 64 * s, '#2c3540', 4 * s);
  if (lit) circ(c, x, y - 72 * s, 17 * s, 'rgba(255,214,120,0.30)');
  circ(c, x, y - 72 * s, 8 * s, lit ? '#ffd97a' : '#8b98a3');
  poly(c, [[x - 11 * s, y - 78 * s], [x, y - 90 * s], [x + 11 * s, y - 78 * s]], '#2c3540');
}

// The black cat who lives in every postcard. `pose` changes the silhouette
// so the copy can quietly move, recolour, or re-tail her.
export function cat(c, x, y, s = 1, fill = '#20242b', pose = 'sit') {
  c.fillStyle = fill;
  if (pose === 'walk') {
    ell(c, x, y - 12 * s, 20 * s, 10 * s, fill);
    circ(c, x + 20 * s, y - 18 * s, 9 * s, fill);
    poly(c, [[x + 14 * s, y - 25 * s], [x + 17 * s, y - 34 * s], [x + 21 * s, y - 26 * s]], fill);
    poly(c, [[x + 22 * s, y - 26 * s], [x + 26 * s, y - 34 * s], [x + 28 * s, y - 24 * s]], fill);
    rect(c, x - 16 * s, y - 8 * s, 5 * s, 9 * s, fill);
    rect(c, x + 10 * s, y - 8 * s, 5 * s, 9 * s, fill);
    c.strokeStyle = fill;
    c.lineWidth = 5 * s;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(x - 19 * s, y - 16 * s);
    c.quadraticCurveTo(x - 32 * s, y - 26 * s, x - 28 * s, y - 38 * s);
    c.stroke();
  } else {
    ell(c, x, y - 13 * s, 13 * s, 15 * s, fill);
    circ(c, x, y - 34 * s, 10 * s, fill);
    poly(c, [[x - 9 * s, y - 40 * s], [x - 7 * s, y - 51 * s], [x - 2 * s, y - 42 * s]], fill);
    poly(c, [[x + 2 * s, y - 42 * s], [x + 7 * s, y - 51 * s], [x + 9 * s, y - 40 * s]], fill);
    c.strokeStyle = fill;
    c.lineWidth = 5 * s;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(x + 11 * s, y - 4 * s);
    c.quadraticCurveTo(x + 26 * s, y - 6 * s, x + 24 * s, y - 22 * s);
    c.stroke();
  }
  circ(c, x + (pose === 'walk' ? 23 : -3.5) * s, y - (pose === 'walk' ? 19 : 35) * s, 1.6 * s, '#ffd97a');
  if (pose !== 'walk') circ(c, x + 3.5 * s, y - 35 * s, 1.6 * s, '#ffd97a');
}

export function person(c, x, y, s, coat, hat = null, skin = '#e8b48c') {
  line(c, x - 4 * s, y - 26 * s, x - 6 * s, y, '#333a45', 5 * s);
  line(c, x + 4 * s, y - 26 * s, x + 7 * s, y, '#333a45', 5 * s);
  rr(c, x - 10 * s, y - 58 * s, 20 * s, 36 * s, 8 * s);
  c.fillStyle = coat;
  c.fill();
  circ(c, x, y - 68 * s, 9 * s, skin);
  if (hat) {
    ell(c, x, y - 74 * s, 14 * s, 4 * s, hat);
    rr(c, x - 8 * s, y - 86 * s, 16 * s, 12 * s, 4 * s);
    c.fillStyle = hat;
    c.fill();
  }
}

export function sign(c, x, y, w, text, bg = '#274b4b', fg = '#f6efdd', size = 17) {
  rr(c, x, y, w, size + 14, 5);
  c.fillStyle = bg;
  c.fill();
  c.fillStyle = fg;
  c.font = `700 ${size}px Georgia, 'Times New Roman', serif`;
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.fillText(text, x + w / 2, y + (size + 14) / 2 + 1);
}

export function clockFace(c, x, y, r, hour, minute, face = '#f6efdd', rim = '#2c3540') {
  circ(c, x, y, r, rim);
  circ(c, x, y, r - 4, face);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    circ(c, x + Math.sin(a) * (r - 10), y - Math.cos(a) * (r - 10), i % 3 === 0 ? 2.4 : 1.3, rim);
  }
  const ha = ((hour % 12) + minute / 60) / 12 * Math.PI * 2;
  const ma = minute / 60 * Math.PI * 2;
  line(c, x, y, x + Math.sin(ha) * r * 0.5, y - Math.cos(ha) * r * 0.5, rim, 4);
  line(c, x, y, x + Math.sin(ma) * r * 0.74, y - Math.cos(ma) * r * 0.74, rim, 3);
  circ(c, x, y, 3, '#b5452f');
}

export function bunting(c, x1, y1, x2, y2, colors, n = 9, sag = 26) {
  c.strokeStyle = 'rgba(40,40,50,0.55)';
  c.lineWidth = 2;
  c.beginPath();
  c.moveTo(x1, y1);
  c.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2);
  c.stroke();
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n;
    const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
    const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag) + t * t * y2;
    poly(c, [[x - 9, y], [x + 9, y], [x, y + 20]], colors[i % colors.length]);
  }
}

export function water(c, y, top, bottom, seed = 3, sparkle = 'rgba(255,240,200,0.5)') {
  const g = c.createLinearGradient(0, y, 0, PH);
  g.addColorStop(0, top);
  g.addColorStop(1, bottom);
  c.fillStyle = g;
  c.fillRect(0, y, PW, PH - y);
  const r = rng(seed);
  c.strokeStyle = sparkle;
  c.lineWidth = 2;
  c.lineCap = 'round';
  for (let i = 0; i < 46; i++) {
    const x = r() * PW, yy = y + 8 + r() * (PH - y - 16), w = 10 + r() * 30;
    c.beginPath();
    c.moveTo(x, yy);
    c.lineTo(x + w, yy);
    c.stroke();
  }
}

export function boat(c, x, y, s, hull, cabin, sail = null) {
  poly(c, [[x - 52 * s, y], [x + 52 * s, y], [x + 36 * s, y + 22 * s], [x - 36 * s, y + 22 * s]], hull);
  rect(c, x - 52 * s, y - 5 * s, 104 * s, 6 * s, 'rgba(0,0,0,0.18)');
  if (cabin) {
    rr(c, x - 24 * s, y - 30 * s, 48 * s, 26 * s, 4 * s);
    c.fillStyle = cabin;
    c.fill();
    rect(c, x - 16 * s, y - 24 * s, 12 * s, 12 * s, '#ffd97a');
    rect(c, x + 4 * s, y - 24 * s, 12 * s, 12 * s, '#ffd97a');
  }
  if (sail) {
    line(c, x, y - 4 * s, x, y - 92 * s, '#5b4030', 4 * s);
    poly(c, [[x + 4 * s, y - 90 * s], [x + 4 * s, y - 10 * s], [x + 44 * s, y - 10 * s]], sail);
    poly(c, [[x - 4 * s, y - 82 * s], [x - 4 * s, y - 10 * s], [x - 34 * s, y - 10 * s]], sail);
  }
}

export function gull(c, x, y, s, t, phase = 0) {
  const flap = Math.sin(t * 6 + phase) * 6 * s;
  c.strokeStyle = 'rgba(45,55,70,0.8)';
  c.lineWidth = 2.4 * s;
  c.lineCap = 'round';
  c.beginPath();
  c.moveTo(x - 13 * s, y - flap);
  c.quadraticCurveTo(x - 5 * s, y + 3 * s, x, y);
  c.quadraticCurveTo(x + 5 * s, y + 3 * s, x + 13 * s, y - flap);
  c.stroke();
}

export function steam(c, x, y, t, n = 4, s = 1) {
  for (let i = 0; i < n; i++) {
    const p = ((t * 0.35 + i / n) % 1);
    const yy = y - p * 54 * s;
    const xx = x + Math.sin(p * 5 + i) * 7 * s;
    circ(c, xx, yy, (5 + p * 10) * s, `rgba(255,252,246,${0.5 * (1 - p)})`);
  }
}

export function flowers(c, seed, y0, y1, n, colors) {
  const r = rng(seed);
  for (let i = 0; i < n; i++) {
    const x = r() * PW, y = y0 + r() * (y1 - y0);
    circ(c, x, y, 2.6, colors[Math.floor(r() * colors.length)]);
    circ(c, x, y, 1.1, '#fff6d8');
  }
}

export function fence(c, x, y, w, color = '#7a5a40', h = 34) {
  for (let px = x; px < x + w; px += 22) {
    poly(c, [[px, y], [px + 5, y - 8], [px + 10, y], [px + 10, y + h], [px, y + h]], color);
  }
  rect(c, x, y + 8, w, 5, color);
  rect(c, x, y + h - 10, w, 5, color);
}

export function bench(c, x, y, color = '#6b4a34') {
  rect(c, x, y, 76, 7, color);
  rect(c, x, y - 16, 76, 6, color);
  rect(c, x + 4, y + 7, 6, 18, '#3a3f47');
  rect(c, x + 66, y + 7, 6, 18, '#3a3f47');
}

export function text(c, str, x, y, size, fill, align = 'center', weight = 700) {
  c.fillStyle = fill;
  c.font = `${weight} ${size}px Georgia, 'Times New Roman', serif`;
  c.textAlign = align;
  c.textBaseline = 'middle';
  c.fillText(str, x, y);
}

// Soft printed-paper grain over the whole postcard, same seed both panels.
export function grain(c, seed = 99) {
  const r = rng(seed);
  c.fillStyle = 'rgba(90,70,40,0.04)';
  for (let i = 0; i < 130; i++) c.fillRect(r() * PW, r() * PH, 1.6, 1.6);
  const v = c.createRadialGradient(PW / 2, PH / 2, PH * 0.45, PW / 2, PH / 2, PH * 0.95);
  v.addColorStop(0, 'rgba(0,0,0,0)');
  v.addColorStop(1, 'rgba(40,26,12,0.16)');
  c.fillStyle = v;
  c.fillRect(0, 0, PW, PH);
}
