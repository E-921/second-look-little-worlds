// Postcards seven and eight: the library after hours, the fairground
// at dusk. v holds the difference ids switched on for the copy.

import {
  skyWash, disc, ring, box, poly, line, starField, signBoard,
  crate, catSilhouette, personFigure, seeded, stringLights, bunting,
  lampPost,
} from './paint.js';

const SPINES = ['#8c4a3a', '#3f5a7a', '#5a7a4a', '#b48a3d', '#6b4a6e', '#a85a4a', '#4a6e6a'];

function bookRow(c, x, y, w, seed, skipAt = -1) {
  const rnd = seeded(seed);
  let bx = x;
  let i = 0;
  while (bx < x + w - 14) {
    const bw = 11 + rnd() * 9, bh = 40 + rnd() * 16;
    if (i !== skipAt) {
      box(c, bx, y - bh, bw, bh, SPINES[Math.floor(rnd() * SPINES.length)]);
      box(c, bx + 2, y - bh + 6, bw - 4, 3, 'rgba(244,234,210,0.55)');
      box(c, bx + 2, y - 10, bw - 4, 3, 'rgba(244,234,210,0.4)');
    } else {
      rnd();
    }
    bx += bw + 2.5;
    i += 1;
  }
  box(c, x - 6, y, w + 12, 8, '#4a3423');
}

export function paintLibrary(c, v, t) {
  skyWash(c, 600, 560, [[0, '#2e3a3a'], [0.6, '#3a4438'], [1, '#2c2c26']]);
  box(c, 0, 470, 600, 90, '#4a3626');
  for (let x = 0; x < 600; x += 54) line(c, x, 470, x - 18, 560, 'rgba(20,14,8,0.4)', 3);
  // rug under the reading table
  c.fillStyle = '#7a3040';
  c.beginPath(); c.ellipse(300, 516, 216, 40, 0, 0, Math.PI * 2); c.fill();
  c.strokeStyle = '#c9a86a'; c.lineWidth = 4;
  c.beginPath(); c.ellipse(300, 516, 192, 31, 0, 0, Math.PI * 2); c.stroke();
  signBoard(c, 206, 51, 188, v.has('sign-word') ? 'QUIET' : 'QUIET PLEASE', '#efe3c8', '#3a2c20');
  // portrait of the founder; somebody has given her a hat
  box(c, 30, 100, 84, 108, '#8a6a3d');
  box(c, 38, 108, 68, 92, '#5a6e5e');
  disc(c, 72, 148, 19, '#e8b98d');
  poly(c, [[44, 200], [100, 200], [88, 168], [56, 168]], '#4a3a5e');
  disc(c, 65, 146, 2.6, '#2b2320'); disc(c, 79, 146, 2.6, '#2b2320');
  c.strokeStyle = '#8c5a4a'; c.lineWidth = 2.5; c.lineCap = 'round';
  c.beginPath(); c.arc(72, 156, 7, 0.3, Math.PI - 0.3); c.stroke();
  if (v.has('portrait-hat')) {
    box(c, 46, 128, 52, 7, '#c0392b');
    box(c, 56, 104, 32, 26, '#c0392b');
    box(c, 56, 122, 32, 6, '#e8a33d');
  }
  // the great bookcase; one bright spine is a difference
  box(c, 146, 96, 318, 292, '#3a2a1c');
  for (let row = 0; row < 4; row++) {
    const sy = 162 + row * 68;
    if (row === 0) bookRow(c, 158, sy, 294, 149, v.has('book-gone') ? 1 : -1);
    else bookRow(c, 158, sy, 294, 149 + row * 17);
  }
  // a red book stands where the gap appears, so the gap reads
  if (!v.has('book-gone')) box(c, 176, 106, 17, 56, '#c0392b');
  // side bookcase and the rolling ladder
  box(c, 474, 160, 116, 272, '#3a2a1c');
  for (let row = 0; row < 3; row++) bookRow(c, 484, 232 + row * 76, 96, 211 + row * 13);
  { // the ladder is always there; in the copy it has slid along the shelves
    const dx = v.has('ladder-gone') ? -38 : 0;
    line(c, 500 + dx, 446, 548 + dx, 168, '#8a6238', 8);
    line(c, 532 + dx, 446, 580 + dx, 168, '#8a6238', 8);
    for (let i = 0; i < 7; i++) {
      const u = i / 6;
      line(c, 500 + dx + u * 48, 446 - u * 278, 532 + dx + u * 48, 446 - u * 278, '#a87c4c', 6);
    }
  }
  // wall clock over the side shelves
  disc(c, 532, 104, 27, '#f4ead2');
  ring(c, 532, 104, 27, '#4a3423', 4);
  const minA = v.has('clock-hands') ? 4.4 : 0.8;
  line(c, 532, 104, 532 + Math.sin(-2.2) * 14, 104 - Math.cos(-2.2) * 14, '#3a2c20', 4.5);
  line(c, 532, 104, 532 + Math.sin(minA) * 20, 104 - Math.cos(minA) * 20, '#3a2c20', 3.2);
  disc(c, 532, 104, 3.4, '#3a2c20');
  // globe on its stand; the oceans change colour in the copy
  line(c, 98, 420, 98, 392, '#4a3423', 7);
  poly(c, [[70, 446], [126, 446], [112, 420], [84, 420]], '#5a4030');
  disc(c, 98, 354, 40, v.has('globe-colour') ? '#7a5a9a' : '#4a7a9a');
  const land = '#7a9a5a';
  for (const [gx, gy, gr] of [[82, 338, 15], [112, 366, 12], [92, 378, 9], [120, 336, 8]]) {
    disc(c, gx, gy, gr, land);
  }
  c.strokeStyle = 'rgba(244,234,210,0.5)'; c.lineWidth = 2;
  c.beginPath(); c.ellipse(98, 354, 40, 13, 0, 0, Math.PI * 2); c.stroke();
  c.beginPath(); c.ellipse(98, 354, 14, 40, 0, 0, Math.PI * 2); c.stroke();
  ring(c, 98, 354, 40, '#8a6a3d', 3);
  // reading table, two lamps, stacked books, an armchair
  box(c, 196, 452, 226, 14, '#5a4030');
  line(c, 214, 466, 206, 516, '#4a3423', 8);
  line(c, 404, 466, 412, 516, '#4a3423', 8);
  const shade = v.has('lamp-colour') ? '#b8452f' : '#3f7a5a';
  for (const [lx, col] of [[252, '#3f7a5a'], [366, shade]]) {
    line(c, lx, 452, lx, 420, '#8a6a3d', 5);
    poly(c, [[lx - 26, 424], [lx + 26, 424], [lx + 15, 398], [lx - 15, 398]], col);
    disc(c, lx, 430, 26, 'rgba(255,220,150,0.18)');
  }
  for (let i = 0; i < 4; i++) {
    box(c, 292 + (i % 2) * 4, 440 - i * 11, 46, 10, SPINES[i * 2]);
  }
  personFigure(c, 149, 498, 0.92, '#3f5a7a', v.has('extra-reader') ? '#3f7a5a' : '#e8a33d');
  box(c, 118, 466, 62, 44, '#6e3a44');
  box(c, 108, 442, 20, 52, '#7d4450');
  box(c, 170, 442, 20, 52, '#7d4450');
  // candles, plant, cat, and a teetering pile by the shelves
  for (const cx of [452, 470]) {
    box(c, cx, 424, 9, 28, '#f4ead2');
    disc(c, cx + 4, 416 + Math.sin(t * 7 + cx) * 1.6, 5, '#f2a33d');
  }
  box(c, 436, 452, 52, 10, '#5a4030');
  if (!v.has('plant-gone')) {
    poly(c, [[540, 512], [578, 512], [570, 474], [548, 474]], '#a85a3c');
    for (let i = 0; i < 7; i++) {
      const a = -Math.PI / 2 + (i - 3) * 0.42;
      line(c, 559, 478, 559 + Math.cos(a) * 44, 478 + Math.sin(a) * 44, '#4a7f46', 6);
      disc(c, 559 + Math.cos(a) * 46, 478 + Math.sin(a) * 46, 9, '#55854c');
    }
  }
  crate(c, 36, 500, 40, '#6e5136');
  for (let i = 0; i < 3; i++) box(c, 42, 488 - i * 11, 34, 10, SPINES[i + 2]);
  if (!v.has('cat-gone')) catSilhouette(c, 452, 520, 0.88, '#2c2620');
  stringLights(c, 20, 34, 580, 34, 22, 13, t);
}

function horse(c, x, y, s, col) {
  c.fillStyle = col;
  c.beginPath(); c.ellipse(x, y, 30 * s, 15 * s, 0, 0, Math.PI * 2); c.fill();
  poly(c, [[x + 18 * s, y - 8 * s], [x + 38 * s, y - 30 * s], [x + 48 * s, y - 22 * s], [x + 30 * s, y + 2 * s]], col);
  poly(c, [[x + 34 * s, y - 30 * s], [x + 40 * s, y - 42 * s], [x + 44 * s, y - 28 * s]], col);
  c.strokeStyle = col; c.lineWidth = 7 * s; c.lineCap = 'round';
  for (const [lx, bend] of [[-20, -8], [-10, 8], [14, 10], [24, -6]]) {
    c.beginPath();
    c.moveTo(x + lx * s, y + 10 * s);
    c.lineTo(x + (lx + bend) * s, y + 34 * s);
    c.stroke();
  }
  c.strokeStyle = '#5a4030'; c.lineWidth = 6 * s;
  c.beginPath();
  c.moveTo(x - 29 * s, y - 6 * s);
  c.quadraticCurveTo(x - 44 * s, y + 8 * s, x - 38 * s, y + 26 * s);
  c.stroke();
  box(c, x - 12 * s, y - 17 * s, 24 * s, 13 * s, '#b8452f');
  disc(c, x + 42 * s, y - 26 * s, 2.6 * s, '#2b2320');
}

export function paintFairground(c, v, t) {
  skyWash(c, 600, 560, [[0, '#2c2a52'], [0.48, '#6e4468'], [0.72, '#c96f5a']]);
  starField(c, 600, 240, 223, 70);
  disc(c, 528, 76, 27, '#f4ecd2');
  if (v.has('moon-bite')) disc(c, 546, 64, 23, '#35315c');
  box(c, 0, 446, 600, 114, '#3d3049');
  for (let x = 6; x < 600; x += 46) box(c, x, 452, 24, 5, 'rgba(244,234,210,0.14)');
  // the big wheel, turning a degree at a time on both postcards
  const wx = 150, wy = 240, wr = 130, spin = 0;
  line(c, wx, wy, wx - 74, 452, '#241f33', 9);
  line(c, wx, wy, wx + 74, 452, '#241f33', 9);
  ring(c, wx, wy, wr, '#e8dcc0', 5);
  ring(c, wx, wy, wr - 26, 'rgba(232,220,192,0.55)', 3);
  const cabinCols = ['#c0392b', '#e8a33d', '#3f7a6b', '#4a6a9a'];
  for (let i = 0; i < 8; i++) {
    const a = spin + (i / 8) * Math.PI * 2 - Math.PI / 2;
    const cx = wx + Math.cos(a) * wr, cy = wy + Math.sin(a) * wr;
    line(c, wx, wy, cx, cy, 'rgba(232,220,192,0.7)', 3.5);
    const isTop = i === 0;
    const col = isTop && v.has('cabin-colour') ? '#3f8a8a' : cabinCols[i % 4];
    box(c, cx - 19, cy - 4, 38, 30, col);
    poly(c, [[cx - 23, cy - 4], [cx + 23, cy - 4], [cx, cy - 22]], '#2b2340');
    box(c, cx - 11, cy + 3, 22, 13, '#ffe2a0');
    disc(c, cx, cy - 4, 4, '#ffe9a8');
  }
  disc(c, wx, wy, 15, '#e8a33d');
  ring(c, wx, wy, 15, '#8a5a26', 3.5);
  // carousel tent and horses
  line(c, 432, 252, 432, 196, '#4a3423', 5);
  poly(c, [[432, 196], [466, 205], [432, 215]],
    v.has('tent-flag') ? '#3f7a6b' : '#e8a33d');
  for (let i = 0; i < 7; i++) {
    const x1 = 282 + i * 43;
    poly(c, [[432, 214], [x1, 292], [x1 + 43, 292]], i % 2 ? '#f4ead2' : '#b8452f');
  }
  box(c, 282, 292, 301, 16, '#7a3040');
  for (let i = 0; i < 12; i++) disc(c, 296 + i * 25, 300, 5, i % 2 ? '#ffd98a' : '#e87a5a');
  for (const px of [302, 376, 450, 524]) line(c, px, 308, px, 442, '#8a6a3d', 5);
  const bob = Math.sin(t * 2.2) * 5;
  horse(c, 338, 356 + bob, 0.92, v.has('horse-colour') ? '#9a6ab4' : '#f0e6d2');
  horse(c, 414, 366 - bob, 0.92, '#c98a5a');
  horse(c, 488, 356 + bob, 0.88, '#8a8a96');
  box(c, 282, 438, 301, 12, '#5a4030');
  // prize stall at the right edge, bear included
  box(c, 512, 300, 88, 142, '#4a3a5e');
  for (let i = 0; i < 4; i++) {
    poly(c, [[506 + i * 25, 300], [531 + i * 25, 300], [524 + i * 25, 274], [513 + i * 25, 274]],
      i % 2 ? '#f4ead2' : '#3f7a6b');
  }
  box(c, 520, 372, 72, 8, '#7a5636');
  const bear = v.has('prize-bear') ? '#3f8a8a' : '#e87a9a';
  disc(c, 556, 332, 17, bear);
  disc(c, 543, 318, 8, bear); disc(c, 569, 318, 8, bear);
  c.fillStyle = bear;
  c.beginPath(); c.ellipse(556, 362, 19, 15, 0, 0, Math.PI * 2); c.fill();
  disc(c, 550, 330, 2.6, '#2b2320'); disc(c, 562, 330, 2.6, '#2b2320');
  c.beginPath(); c.ellipse(556, 339, 7, 5, 0, 0, Math.PI * 2);
  c.fillStyle = '#fff3e0'; c.fill();
  for (const [px, py, pc] of [[530, 402, '#e8a33d'], [556, 408, '#4a6a9a'], [582, 402, '#c0392b']]) {
    disc(c, px, py, 11, pc);
  }
  // ticket booth, its sign, and the cat on the roof
  box(c, 226, 442, 152, 96, '#6e3a44');
  poly(c, [[214, 442], [390, 442], [356, 408], [248, 408]], '#3f5a7a');
  box(c, 262, 492, 80, 46, '#ffe2a0');
  line(c, 302, 492, 302, 538, '#6e3a44', 5);
  signBoard(c, 238, 456, 128, v.has('sign-word') ? 'WHEEL' : 'BIG WHEEL', '#efe3c8', '#6e3a44');
  if (!v.has('cat-gone')) catSilhouette(c, 352, 404, 0.82, '#1d1826');
  // balloons, lamp, crowd, lights overhead
  if (!v.has('balloon-gone')) {
    for (const [bx, by, bc] of [[44, 288, '#c0392b'], [72, 306, '#e8a33d'], [52, 330, '#4a6a9a']]) {
      c.fillStyle = bc;
      c.beginPath(); c.ellipse(bx, by, 17, 21, 0, 0, Math.PI * 2); c.fill();
      line(c, bx, by + 21, 58, 392, 'rgba(240,230,210,0.65)', 1.8);
    }
  }
  personFigure(c, 58, 452, 0.9, '#5a4a7a', '#f4ead2');
  if (!v.has('lamp-gone')) lampPost(c, 190, 520, 96, 'rgba(255,200,110,0.9)', t);
  personFigure(c, 142, 532, 0.95, '#33415e', '#b8452f');
  personFigure(c, 452, 530, 0.95, '#8c4a5a', '#e8a33d');
  if (v.has('extra-guest')) personFigure(c, 94, 542, 0.88, '#3f7a6b', '#f4ead2');
  crate(c, 396, 504, 36, '#7a623e');
  stringLights(c, 8, 150, 300, 120, 44, 11, t);
  stringLights(c, 300, 120, 592, 156, 44, 11, t + 2);
  bunting(c, 226, 408, 390, 408, 22, ['#e8a33d', '#c0392b', '#3f7a6b'], 7);
}
