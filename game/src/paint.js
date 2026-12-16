// Shared painting primitives. Every scene is drawn from these with a
// seeded scatter, so the left and right postcards match pixel for pixel
// except where a named difference changes one element.

export function seeded(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function skyWash(c, w, h, stops) {
  const g = c.createLinearGradient(0, 0, 0, h);
  for (const [at, col] of stops) g.addColorStop(at, col);
  c.fillStyle = g;
  c.fillRect(0, 0, w, h);
}

export function disc(c, x, y, r, col) {
  c.fillStyle = col;
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
}

export function ring(c, x, y, r, col, width = 3) {
  c.strokeStyle = col; c.lineWidth = width;
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.stroke();
}

export function box(c, x, y, w, h, col) {
  c.fillStyle = col; c.fillRect(x, y, w, h);
}

export function poly(c, pts, col) {
  c.fillStyle = col;
  c.beginPath();
  c.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
  c.closePath(); c.fill();
}

export function line(c, x1, y1, x2, y2, col, width = 2) {
  c.strokeStyle = col; c.lineWidth = width; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
}

export function cloud(c, x, y, s, col) {
  c.fillStyle = col;
  for (const [dx, dy, r] of [[0, 0, 26], [30, 6, 20], [-30, 8, 18], [8, -12, 18]]) {
    c.beginPath(); c.arc(x + dx * s, y + dy * s, r * s, 0, Math.PI * 2); c.fill();
  }
  c.fillRect(x - 44 * s, y, 92 * s, 14 * s);
}

export function bird(c, x, y, s, col, flap = 0) {
  const lift = Math.sin(flap) * 5 * s;
  c.strokeStyle = col; c.lineWidth = 2.4 * s; c.lineCap = 'round';
  c.beginPath();
  c.moveTo(x - 13 * s, y + lift);
  c.quadraticCurveTo(x - 5 * s, y - 6 * s, x, y);
  c.quadraticCurveTo(x + 5 * s, y - 6 * s, x + 13 * s, y + lift);
  c.stroke();
}

export function starField(c, w, h, seed, n, col = '#fff6d8') {
  const rnd = seeded(seed);
  for (let i = 0; i < n; i++) {
    const x = rnd() * w, y = rnd() * h, r = 0.8 + rnd() * 1.7;
    c.globalAlpha = 0.35 + rnd() * 0.65;
    disc(c, x, y, r, col);
  }
  c.globalAlpha = 1;
}

export function windowGrid(c, x, y, cols, rows, dx, dy, w, h, lit, dark, seed) {
  const rnd = seeded(seed);
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
    box(c, x + i * dx, y + j * dy, w, h, rnd() < 0.62 ? lit : dark);
  }
}

export function house(c, x, y, w, h, wall, roof) {
  box(c, x, y, w, h, wall);
  poly(c, [[x - 6, y], [x + w / 2, y - h * 0.42], [x + w + 6, y]], roof);
}

export function lampPost(c, x, y, h, glow, t = 0) {
  line(c, x, y, x, y - h, '#2b2320', 5);
  line(c, x, y - h, x + 16, y - h, '#2b2320', 4);
  const pulse = 0.82 + Math.sin(t * 2.4 + x) * 0.18;
  const g = c.createRadialGradient(x + 18, y - h + 8, 2, x + 18, y - h + 8, 44);
  g.addColorStop(0, glow);
  g.addColorStop(1, 'rgba(255,190,90,0)');
  c.globalAlpha = 0.55 * pulse;
  c.fillStyle = g;
  c.beginPath(); c.arc(x + 18, y - h + 8, 44, 0, Math.PI * 2); c.fill();
  c.globalAlpha = 1;
  disc(c, x + 18, y - h + 8, 7, '#ffd98a');
  ring(c, x + 18, y - h + 8, 9, '#2b2320', 2.5);
}

export function tree(c, x, y, s, leaf, trunk = '#4a3423') {
  poly(c, [[x - 5 * s, y], [x + 5 * s, y], [x + 2 * s, y - 44 * s], [x - 2 * s, y - 44 * s]], trunk);
  for (const [dx, dy, r] of [[0, -78, 34], [-26, -56, 24], [26, -56, 24], [0, -48, 26]]) {
    disc(c, x + dx * s, y + dy * s, r * s, leaf);
  }
}

export function signBoard(c, x, y, w, text, board, ink) {
  box(c, x, y, w, 26, board);
  c.strokeStyle = ink; c.lineWidth = 2; c.strokeRect(x + 2, y + 2, w - 4, 22);
  c.fillStyle = ink;
  c.font = 'bold 15px Georgia, serif';
  c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillText(text, x + w / 2, y + 14);
}

export function crate(c, x, y, s, col) {
  box(c, x, y, s, s, col);
  c.strokeStyle = 'rgba(60,35,15,0.55)'; c.lineWidth = 2;
  c.strokeRect(x + 2, y + 2, s - 4, s - 4);
  line(c, x, y, x + s, y + s, 'rgba(60,35,15,0.4)', 2);
  line(c, x + s, y, x, y + s, 'rgba(60,35,15,0.4)', 2);
}

export function barrel(c, x, y, w, h, col) {
  c.fillStyle = col;
  c.beginPath();
  c.moveTo(x, y);
  c.quadraticCurveTo(x - 4, y + h / 2, x, y + h);
  c.lineTo(x + w, y + h);
  c.quadraticCurveTo(x + w + 4, y + h / 2, x + w, y);
  c.closePath(); c.fill();
  line(c, x - 2, y + h * 0.3, x + w + 2, y + h * 0.3, 'rgba(40,25,10,0.5)', 3);
  line(c, x - 2, y + h * 0.72, x + w + 2, y + h * 0.72, 'rgba(40,25,10,0.5)', 3);
}

export function boat(c, x, y, s, hull, sail) {
  poly(c, [[x - 52 * s, y], [x + 52 * s, y], [x + 34 * s, y + 22 * s], [x - 34 * s, y + 22 * s]], hull);
  line(c, x, y, x, y - 88 * s, '#3a2a1c', 4 * s);
  poly(c, [[x + 4 * s, y - 86 * s], [x + 4 * s, y - 8 * s], [x + 44 * s, y - 8 * s]], sail);
  poly(c, [[x - 4 * s, y - 78 * s], [x - 4 * s, y - 8 * s], [x - 34 * s, y - 8 * s]], sail);
}

export function waterShimmer(c, w, y0, y1, t, col, seed = 7) {
  const rnd = seeded(seed);
  c.strokeStyle = col; c.lineCap = 'round';
  for (let i = 0; i < 46; i++) {
    const x = rnd() * w, y = y0 + rnd() * (y1 - y0);
    const len = 14 + rnd() * 42;
    const drift = Math.sin(t * 1.3 + i * 1.7) * 6;
    c.globalAlpha = 0.16 + rnd() * 0.3;
    c.lineWidth = 2 + rnd() * 2;
    c.beginPath(); c.moveTo(x + drift, y); c.lineTo(x + drift + len, y); c.stroke();
  }
  c.globalAlpha = 1;
}

export function grassTufts(c, w, y0, y1, seed, col, n = 70) {
  const rnd = seeded(seed);
  c.strokeStyle = col; c.lineWidth = 2; c.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const x = rnd() * w, y = y0 + rnd() * (y1 - y0), h = 7 + rnd() * 9;
    c.beginPath();
    c.moveTo(x, y); c.lineTo(x - 3, y - h);
    c.moveTo(x + 3, y); c.lineTo(x + 5, y - h - 2);
    c.stroke();
  }
}

export function cobbles(c, w, y0, y1, seed, col) {
  const rnd = seeded(seed);
  c.strokeStyle = col; c.lineWidth = 1.6;
  for (let y = y0; y < y1; y += 22) {
    c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke();
    const off = (Math.round((y - y0) / 22) % 2) * 26;
    for (let x = off; x < w; x += 52) {
      c.beginPath(); c.moveTo(x + rnd() * 4, y); c.lineTo(x, y + 22); c.stroke();
    }
  }
}

export function bunting(c, x1, y1, x2, y2, sag, cols, flags) {
  c.strokeStyle = 'rgba(40,30,20,0.7)'; c.lineWidth = 2;
  c.beginPath();
  c.moveTo(x1, y1);
  c.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2);
  c.stroke();
  for (let i = 0; i < flags; i++) {
    const u = (i + 0.5) / flags;
    const x = (1 - u) * (1 - u) * x1 + 2 * (1 - u) * u * (x1 + x2) / 2 + u * u * x2;
    const y = (1 - u) * (1 - u) * y1 + 2 * (1 - u) * u * (Math.max(y1, y2) + sag) + u * u * y2;
    poly(c, [[x - 9, y], [x + 9, y], [x, y + 20]], cols[i % cols.length]);
  }
}

export function catSilhouette(c, x, y, s, col) {
  c.fillStyle = col;
  c.beginPath(); c.ellipse(x, y, 20 * s, 11 * s, 0, 0, Math.PI * 2); c.fill();
  disc(c, x + 20 * s, y - 10 * s, 9 * s, col);
  poly(c, [[x + 13 * s, y - 16 * s], [x + 16 * s, y - 26 * s], [x + 20 * s, y - 17 * s]], col);
  poly(c, [[x + 21 * s, y - 17 * s], [x + 26 * s, y - 26 * s], [x + 27 * s, y - 15 * s]], col);
  c.strokeStyle = col; c.lineWidth = 4 * s; c.lineCap = 'round';
  c.beginPath();
  c.moveTo(x - 19 * s, y - 2 * s);
  c.quadraticCurveTo(x - 34 * s, y - 16 * s, x - 28 * s, y - 30 * s);
  c.stroke();
  box(c, x - 14 * s, y + 8 * s, 5 * s, 12 * s, col);
  box(c, x + 10 * s, y + 8 * s, 5 * s, 12 * s, col);
}

export function personFigure(c, x, y, s, coat, hat) {
  disc(c, x, y - 52 * s, 9 * s, '#e8b98d');
  poly(c, [[x - 13 * s, y], [x + 13 * s, y], [x + 8 * s, y - 44 * s], [x - 8 * s, y - 44 * s]], coat);
  box(c, x - 14 * s, y - 62 * s, 28 * s, 5 * s, hat);
  box(c, x - 9 * s, y - 76 * s, 18 * s, 15 * s, hat);
}

export function postcardFinish(c, w, h, seed) {
  // Paper grain, a soft vignette and a printed inner edge, identical on
  // both postcards so the finish never gives a difference away.
  const rnd = seeded(seed);
  for (let i = 0; i < 850; i++) {
    c.fillStyle = rnd() < 0.5 ? 'rgba(255,246,220,0.05)' : 'rgba(20,14,8,0.05)';
    c.fillRect(rnd() * w, rnd() * h, 1.6, 1.6);
  }
  const vg = c.createRadialGradient(w / 2, h / 2, h * 0.42, w / 2, h / 2, h * 0.95);
  vg.addColorStop(0, 'rgba(0,0,0,0)');
  vg.addColorStop(1, 'rgba(12,8,5,0.28)');
  c.fillStyle = vg; c.fillRect(0, 0, w, h);
  c.strokeStyle = 'rgba(255,244,214,0.35)'; c.lineWidth = 3;
  c.strokeRect(7, 7, w - 14, h - 14);
}

export function stringLights(c, x1, y1, x2, y2, sag, bulbs, t) {
  c.strokeStyle = 'rgba(30,22,16,0.75)'; c.lineWidth = 2;
  c.beginPath();
  c.moveTo(x1, y1);
  c.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2);
  c.stroke();
  const cols = ['#ffd98a', '#e87a5a', '#7fc97f', '#8ab4e8', '#f2d06b'];
  for (let i = 0; i < bulbs; i++) {
    const u = (i + 0.5) / bulbs;
    const x = (1 - u) * (1 - u) * x1 + 2 * (1 - u) * u * (x1 + x2) / 2 + u * u * x2;
    const y = (1 - u) * (1 - u) * y1 + 2 * (1 - u) * u * (Math.max(y1, y2) + sag) + u * u * y2;
    const glow = 0.55 + Math.sin(t * 3 + i * 1.7) * 0.2;
    disc(c, x, y + 7, 9, `rgba(255,214,140,${glow * 0.35})`);
    disc(c, x, y + 7, 4.2, cols[i % cols.length]);
  }
}

export function ropeCoil(c, x, y, s, col) {
  for (let i = 3; i >= 1; i--) ring(c, x, y, i * 7 * s, col, 3.4 * s);
}

export function shelfJars(c, x, y, n, seed) {
  const rnd = seeded(seed);
  const cols = ['#d94f30', '#e8a33d', '#7a9a4a', '#b45a8a', '#4a7a9a', '#f2d06b'];
  for (let i = 0; i < n; i++) {
    const jx = x + i * 24, jh = 20 + rnd() * 12;
    box(c, jx, y - jh, 17, jh, cols[i % cols.length]);
    box(c, jx + 2, y - jh - 5, 13, 5, '#5a4030');
    box(c, jx + 3, y - jh + 5, 4, jh - 10, 'rgba(255,255,255,0.35)');
  }
}

export function rainStreaks(c, w, h, t, seed, n = 90) {
  const rnd = seeded(seed);
  c.strokeStyle = 'rgba(226,238,248,0.4)'; c.lineWidth = 1.8; c.lineCap = 'round';
  c.beginPath();
  for (let i = 0; i < n; i++) {
    const x = (rnd() * w + t * 130) % w, y = (rnd() * h + t * 330) % h;
    c.moveTo(x, y); c.lineTo(x - 7, y + 17);
  }
  c.stroke();
}
