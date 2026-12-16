// Clockmaker's shop and desert oasis: an interior of gears and
// pendulums, and a bright exterior to set against the dusk postcards.

import {
  skyWash, disc, ring, box, poly, line, cloud, bird, signBoard, crate,
  barrel, waterShimmer, grassTufts, catSilhouette, personFigure,
  stringLights, shelfJars, seeded,
} from './paint.js';

function wallClock(c, x, y, r, hourA, face = '#f4ead2') {
  disc(c, x, y, r + 5, '#5a3a28');
  disc(c, x, y, r, face);
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6;
    line(c, x + Math.sin(a) * (r - 7), y - Math.cos(a) * (r - 7),
      x + Math.sin(a) * (r - 2), y - Math.cos(a) * (r - 2), '#3a2c20', 2.4);
  }
  line(c, x, y, x + Math.sin(hourA) * r * 0.55, y - Math.cos(hourA) * r * 0.55, '#3a2c20', 4);
  line(c, x, y, x + Math.sin(hourA * 3.1) * r * 0.8, y - Math.cos(hourA * 3.1) * r * 0.8, '#8c3524', 2.6);
  disc(c, x, y, 4, '#8c3524');
}

function gear(c, x, y, r, col, rot) {
  c.save(); c.translate(x, y); c.rotate(rot);
  c.fillStyle = col;
  for (let i = 0; i < 8; i++) {
    c.rotate(Math.PI / 4);
    c.fillRect(-r * 0.16, -r * 1.12, r * 0.32, r * 0.34);
  }
  c.beginPath();
  c.arc(0, 0, r * 0.86, 0, Math.PI * 2);
  c.arc(0, 0, r * 0.34, 0, Math.PI * 2, true);
  c.fill('evenodd');
  c.restore();
  disc(c, x, y, r * 0.16, '#3a2c20');
}

export function paintClockshop(c, v, t) {
  skyWash(c, 600, 560, [[0, '#4a2e34'], [0.55, '#6a3f36'], [1, '#2e1f22']]);
  // panelled wall + arched window with evening light
  for (let x = 0; x < 600; x += 75) line(c, x, 0, x, 440, 'rgba(20,12,14,0.35)', 3);
  box(c, 448, 54, 112, 210, '#2e3a52');
  c.fillStyle = '#2e3a52';
  c.beginPath(); c.arc(504, 54, 56, Math.PI, 0); c.fill();
  disc(c, 532, 96, 17, '#ffe9b8');
  if (v.has('moon-bite')) disc(c, 542, 90, 15, '#2e3a52');
  line(c, 504, 0, 504, 264, '#5a3a28', 7); line(c, 448, 150, 560, 150, '#5a3a28', 7);
  ring(c, 504, 108, 56, '#5a3a28', 7);
  signBoard(c, 150, 44, 220, v.has('shop-sign') ? 'CLOCKS' : 'CLOCKS & SONS', '#2e1f22', '#ffd98a');
  // the great clock, centre, pendulum on the shared clock
  wallClock(c, 260, 168, 74, v.has('great-clock') ? 3.6 : 0.9);
  box(c, 196, 248, 128, 168, '#5a3a28');
  box(c, 210, 262, 100, 140, '#3a261c');
  const swing = Math.sin(t * 2.2) * 0.42;
  const px = 260 + Math.sin(swing) * 104, py = 262 + Math.cos(swing) * 104;
  line(c, 260, 262, px, py, '#c9a86a', 4);
  disc(c, px, py, 19, '#e8a33d'); ring(c, px, py, 19, '#8a5f22', 3);
  // gears turning either side (same phase both panels)
  gear(c, 108, 196, 44, '#c98a3d', t * 0.5);
  gear(c, 162, 252, 30, '#8a6a8a', -t * 0.74);
  gear(c, 74, 282, 24, '#7a9a8a', t * 0.9);
  if (v.has('gear-colour')) gear(c, 108, 196, 44, '#3f8a8a', t * 0.5);
  if (v.has('extra-gear')) gear(c, 386, 214, 26, '#c96f4a', -t * 0.8);
  // a wall of smaller clocks, each telling its own time
  wallClock(c, 62, 104, 30, 2.1);
  wallClock(c, 128, 92, 22, 4.4, '#e8dcc0');
  wallClock(c, 392, 112, 34, v.has('small-clock') ? 5.2 : 1.4);
  wallClock(c, 392, 196, 20, 3.0, '#e8dcc0');
  if (!v.has('clock-gone')) wallClock(c, 66, 356, 26, 5.6);
  // shelves of jars, bells and hourglasses
  box(c, 24, 430, 220, 10, '#5a3a28');
  shelfJars(c, 34, 430, 8, 149);
  box(c, 356, 430, 220, 10, '#5a3a28');
  shelfJars(c, 366, 430, 8, 157);
  if (v.has('extra-bell')) { poly(c, [[470, 398], [492, 398], [498, 426], [464, 426]], '#e8a33d'); disc(c, 481, 392, 6, '#c98a3d'); }
  poly(c, [[150, 398], [170, 398], [160, 414]], '#8ab4e8');
  poly(c, [[150, 430], [170, 430], [160, 414]], '#8ab4e8');
  // counter, tools, the clockmaker, the cat
  box(c, 0, 470, 600, 90, '#3a261c');
  for (let x = 0; x < 600; x += 60) line(c, x, 470, x + 30, 560, 'rgba(240,220,190,0.12)', 3);
  box(c, 120, 452, 180, 20, '#7a5238');
  for (let i = 0; i < 5; i++) line(c, 140 + i * 34, 462, 158 + i * 34, 452, '#c9c2b4', 3);
  if (v.has('tool-gone')) box(c, 196, 450, 40, 24, '#7a5238');
  crate(c, 36, 492, 40, '#8a6238');
  barrel(c, 520, 488, 30, 46, '#6b4830');
  personFigure(c, 420, 542, 1, '#5a3a52', '#e8a33d');
  if (v.has('extra-customer')) personFigure(c, 330, 544, 0.94, '#3f6a6a', '#f4ead2');
  if (!v.has('cat-gone')) catSilhouette(c, 240, 522, 0.92, '#1d1418');
  stringLights(c, 20, 300, 580, 286, 36, 13, t);
  if (v.has('lamp-colour')) disc(c, 504, 330, 16, '#7fc97f');
  else disc(c, 504, 330, 16, '#ffd98a');
  line(c, 504, 264, 504, 316, '#2e1f22', 3);
}

function palm(c, x, y, s, lean) {
  c.strokeStyle = '#7a5a3a'; c.lineWidth = 11 * s; c.lineCap = 'round';
  c.beginPath();
  c.moveTo(x, y);
  c.quadraticCurveTo(x + lean * 30 * s, y - 90 * s, x + lean * 66 * s, y - 150 * s);
  c.stroke();
  const tx = x + lean * 66 * s, ty = y - 150 * s;
  c.strokeStyle = '#3f7a4a'; c.lineWidth = 6 * s;
  for (let i = 0; i < 7; i++) {
    const a = -0.25 - i * 0.42;
    c.beginPath();
    c.moveTo(tx, ty);
    c.quadraticCurveTo(tx + Math.cos(a) * 62 * s, ty + Math.sin(a) * 62 * s - 16 * s,
      tx + Math.cos(a) * 96 * s, ty + Math.sin(a) * 96 * s + 26 * s);
    c.stroke();
  }
  disc(c, tx - 8 * s, ty + 10 * s, 8 * s, '#8a6238');
  disc(c, tx + 9 * s, ty + 12 * s, 8 * s, '#8a6238');
}

function camel(c, x, y, s, col) {
  c.fillStyle = col;
  c.beginPath(); c.ellipse(x, y, 44 * s, 21 * s, 0, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.ellipse(x - 8 * s, y - 22 * s, 17 * s, 14 * s, 0, Math.PI, 0); c.fill();
  c.strokeStyle = col; c.lineWidth = 11 * s; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x + 38 * s, y - 8 * s);
  c.quadraticCurveTo(x + 58 * s, y - 34 * s, x + 66 * s, y - 52 * s); c.stroke();
  c.beginPath(); c.ellipse(x + 72 * s, y - 54 * s, 13 * s, 8 * s, 0.4, 0, Math.PI * 2); c.fill();
  c.lineWidth = 7 * s;
  for (const dx of [-30, -14, 22, 36]) {
    c.beginPath(); c.moveTo(x + dx * s, y + 14 * s); c.lineTo(x + dx * s, y + 52 * s); c.stroke();
  }
}

export function paintOasis(c, v, t) {
  skyWash(c, 600, 560, [[0, '#7ac8d8'], [0.4, '#cfe8c8'], [0.62, '#f2d98a'], [1, '#d98a4a']]);
  disc(c, 96, 84, 38, '#fff3c8');
  disc(c, 96, 84, 56, 'rgba(255,243,200,0.4)');
  cloud(c, 420, 66, 0.85, 'rgba(255,250,235,0.85)');
  bird(c, 300, 92, 0.95, '#3a5a52', t * 2.4);
  if (v.has('extra-bird')) bird(c, 352, 70, 0.8, '#3a5a52', 0.8);
  // dunes in three bands, crests catching light
  poly(c, [[0, 300], [180, 238], [380, 286], [600, 232], [600, 560], [0, 560]], '#e8b878');
  poly(c, [[0, 372], [220, 310], [440, 362], [600, 322], [600, 560], [0, 560]], '#dda35e');
  c.strokeStyle = 'rgba(255,240,200,0.65)'; c.lineWidth = 4;
  c.beginPath(); c.moveTo(0, 372); c.quadraticCurveTo(220, 310, 440, 362);
  c.quadraticCurveTo(530, 340, 600, 322); c.stroke();
  const rnd = seeded(163);
  c.strokeStyle = 'rgba(160,100,50,0.35)'; c.lineWidth = 2.4;
  for (let i = 0; i < 26; i++) {
    const x = rnd() * 560, y = 330 + rnd() * 200;
    c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 22, y - 7, x + 46, y); c.stroke();
  }
  // the pool: teal mirror in the sand
  c.fillStyle = '#2e8a8a';
  c.beginPath(); c.ellipse(300, 462, 196, 56, 0, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#4ab0a8';
  c.beginPath(); c.ellipse(300, 454, 172, 44, 0, 0, Math.PI * 2); c.fill();
  waterShimmer(c, 600, 428, 492, t, '#dff6ee', 167);
  for (const [x, y] of [[168, 446], [420, 478], [352, 436]]) {
    disc(c, x, y, 13, '#3f8a5a');
    disc(c, x + 4, y - 4, 6, '#e87a9a');
  }
  if (v.has('extra-lily')) { disc(c, 240, 486, 13, '#3f8a5a'); disc(c, 244, 482, 6, '#f2d06b'); }
  // distant caravan crossing the far dune, rocks in the foreground
  camel(c, 392, 262, 0.34, 'rgba(122,82,52,0.75)');
  camel(c, 452, 252, 0.28, 'rgba(122,82,52,0.65)');
  personFigure(c, 352, 300, 0.55, 'rgba(90,58,40,0.8)', '#c96f4a');
  for (const [x, y, s] of [[36, 528, 26], [86, 542, 18], [548, 536, 24], [500, 548, 15]]) {
    poly(c, [[x - s, y], [x - s * 0.4, y - s * 0.7], [x + s * 0.5, y - s * 0.55], [x + s, y]], '#a87a52');
  }
  // palms framing both sides
  palm(c, 66, 452, 1.05, 1);
  palm(c, 540, 458, 1.1, -1);
  palm(c, 150, 408, 0.72, 0.7);
  if (!v.has('palm-gone')) palm(c, 462, 404, 0.68, -0.7);
  if (v.has('dates-colour')) { disc(c, 132, 318, 10, '#c0392b'); disc(c, 148, 326, 10, '#c0392b'); }
  grassTufts(c, 600, 400, 520, 173, '#5a8a52', 60);
  // striped tent and camp
  poly(c, [[96, 420], [176, 336], [256, 420]], '#f4ead2');
  for (let i = 0; i < 4; i++) {
    poly(c, [[116 + i * 36, 398 - i * 0], [134 + i * 36, 398], [176, 336]], i % 2 ? '#c96f4a' : '#e8a33d');
  }
  poly(c, [[158, 420], [176, 378], [194, 420]], '#4a3428');
  poly(c, [[176, 336], [176, 312], [202, 320], [176, 328]],
    v.has('tent-flag') ? '#3f7a6b' : '#c0392b');
  signBoard(c, 118, 428, 116, v.has('oasis-sign') ? 'OASIS' : 'OASIS REST', '#7a4a2e', '#f4ead2');
  barrel(c, 262, 452, 26, 38, '#8a6238');
  crate(c, 292, 458, 32, '#a87a48');
  if (v.has('extra-jar')) { disc(c, 348, 478, 15, '#b45a44'); box(c, 340, 456, 16, 10, '#8c4230'); }
  // camels resting and standing
  camel(c, 452, 392, 0.82, '#c98a52');
  box(c, 430, 352, 40, 18, v.has('saddle-colour') ? '#3f7a6b' : '#b8452f');
  if (v.has('extra-camel')) camel(c, 120, 300, 0.5, '#b87a48');
  personFigure(c, 392, 452, 0.92, '#f4ead2', '#c96f4a');
  if (!v.has('cat-gone')) {
    catSilhouette(c, 508, 500, 0.9, '#4a3428');
    box(c, 516, 478, 18, 7, '#c0392b'); // the scarf he borrowed
  }
  stringLights(c, 120, 356, 480, 340, 40, 11, t);
}
