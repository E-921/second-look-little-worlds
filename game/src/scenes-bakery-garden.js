// Postcards three and four: the bakery before opening, the garden
// party at noon. v holds the difference ids switched on for the copy.

import {
  skyWash, disc, ring, box, poly, line, cloud, bird, signBoard,
  crate, catSilhouette, personFigure, seeded, stringLights, bunting,
  shelfJars, tree, lampPost, grassTufts,
} from './paint.js';

function loaf(c, x, y, s, col) {
  c.fillStyle = col;
  c.beginPath(); c.ellipse(x, y, 26 * s, 14 * s, 0, 0, Math.PI * 2); c.fill();
  c.strokeStyle = 'rgba(120,70,30,0.65)'; c.lineWidth = 2.4 * s; c.lineCap = 'round';
  for (const dx of [-13, 0, 13]) {
    c.beginPath();
    c.moveTo(x + (dx - 5) * s, y - 8 * s);
    c.lineTo(x + (dx + 5) * s, y - 2 * s);
    c.stroke();
  }
}

function croissant(c, x, y, s) {
  c.strokeStyle = '#c98a45'; c.lineWidth = 11 * s; c.lineCap = 'round';
  c.beginPath(); c.arc(x, y, 15 * s, Math.PI * 0.15, Math.PI * 0.95); c.stroke();
  c.strokeStyle = 'rgba(120,70,30,0.6)'; c.lineWidth = 2 * s;
  for (const a of [0.35, 0.55, 0.75]) {
    const px = x + Math.cos(Math.PI * a) * 15 * s, py = y + Math.sin(Math.PI * a) * 15 * s;
    line(c, px - 4 * s, py - 5 * s, px + 4 * s, py + 5 * s, 'rgba(120,70,30,0.6)', 2 * s);
  }
}

export function paintBakery(c, v, t) {
  skyWash(c, 600, 560, [[0, '#f2dfba'], [0.62, '#ecd3a4'], [1, '#e0bd84']]);
  // chequered floor and wainscot
  box(c, 0, 468, 600, 92, '#b98a5e');
  for (let i = 0; i < 10; i++) for (let j = 0; j < 2; j++) {
    if ((i + j) % 2) box(c, i * 60, 468 + j * 46, 60, 46, '#a87c52');
  }
  box(c, 0, 380, 600, 88, '#8a5f42');
  line(c, 0, 380, 600, 380, '#6e4a30', 5);
  // window with curtains, morning outside
  box(c, 30, 86, 132, 158, '#5a4030');
  box(c, 38, 94, 116, 142, '#bfe0ea');
  disc(c, 72, 126, 17, '#fff3b0');
  cloud(c, 112, 150, 0.45, 'rgba(255,255,255,0.9)');
  poly(c, [[38, 236], [84, 196], [122, 236]], '#7a9a6a');
  poly(c, [[96, 236], [132, 206], [154, 236]], '#68855a');
  line(c, 96, 94, 96, 236, '#5a4030', 5);
  const curtain = v.has('curtain-colour') ? '#3f7a6b' : '#b8452f';
  poly(c, [[38, 94], [76, 94], [58, 190], [38, 210]], curtain);
  poly(c, [[154, 94], [116, 94], [134, 190], [154, 210]], curtain);
  box(c, 38, 94, 116, 16, curtain);
  // the sign over the shelves
  signBoard(c, 202, 58, 196, v.has('sign-word') ? 'FRESH' : 'FRESH BREAD', '#5a4030', '#f4ead2');
  // hanging lamps; the right-hand one is a difference
  for (const lx of [238, 356]) {
    line(c, lx, 0, lx, 112, '#4a3423', 3);
    poly(c, [[lx - 26, 140], [lx + 26, 140], [lx + 10, 112], [lx - 10, 112]], '#7a3040');
    disc(c, lx, 146, 8, '#ffe2a0');
    disc(c, lx, 150, 30, 'rgba(255,214,140,0.20)');
  }
  if (!v.has('lamp-gone')) {
    line(c, 470, 0, 470, 112, '#4a3423', 3);
    poly(c, [[444, 140], [496, 140], [480, 112], [460, 112]], '#7a3040');
    disc(c, 470, 146, 8, '#ffe2a0');
    disc(c, 470, 150, 30, 'rgba(255,214,140,0.20)');
  }
  // bread shelves, three deep
  const loafCols = ['#d9a45c', '#c98a45', '#e5b96e', '#b97c3c'];
  for (let row = 0; row < 3; row++) {
    const sy = 212 + row * 58;
    box(c, 188, sy + 16, 224, 8, '#7a5636');
    for (let i = 0; i < 4; i++) {
      const lx = 220 + i * 56;
      if (row === 1 && i === 0 && v.has('loaf-gone')) continue;
      if ((row + i) % 3 === 2) croissant(c, lx, sy - 4, 1);
      else loaf(c, lx, sy, 1, loafCols[(row + i) % 4]);
    }
  }
  // jam jars over the oven; one extra jar is a difference
  box(c, 440, 196, 140, 7, '#7a5636');
  shelfJars(c, 446, 196, 4, 97);
  if (v.has('extra-jar')) {
    box(c, 540, 164, 17, 32, '#b45a8a');
    box(c, 542, 159, 13, 5, '#5a4030');
    box(c, 543, 169, 4, 22, 'rgba(255,255,255,0.35)');
  }
  // brick oven with a living fire
  box(c, 436, 232, 146, 168, '#9a5a44');
  for (let y = 246; y < 396; y += 22) line(c, 436, y, 582, y, 'rgba(80,40,26,0.45)', 2.5);
  c.fillStyle = '#3a241a';
  c.beginPath(); c.arc(509, 330, 46, Math.PI, 0); c.lineTo(555, 388); c.lineTo(463, 388); c.closePath(); c.fill();
  const flick = Math.sin(t * 9) * 4;
  poly(c, [[482, 386], [500, 336 + flick], [512, 386]], '#e87a3d');
  poly(c, [[502, 386], [520, 328 - flick], [536, 386]], '#f2a33d');
  poly(c, [[494, 386], [508, 352], [522, 386]], '#ffd98a');
  // baker behind the counter, then the counter itself
  personFigure(c, 252, 414, 1.05, '#f4ead2', '#b8452f');
  box(c, 172, 402, 306, 16, '#6e4a30');
  box(c, 182, 418, 286, 76, '#8a6238');
  for (let i = 0; i < 5; i++) box(c, 198 + i * 56, 430, 40, 52, '#7a5636');
  // cake stand, rolls under glass, the price sign
  line(c, 420, 402, 420, 380, '#5a4030', 5);
  c.fillStyle = '#efe3c8';
  c.beginPath(); c.ellipse(420, 380, 40, 9, 0, 0, Math.PI * 2); c.fill();
  box(c, 388, 344, 64, 34, v.has('cake-colour') ? '#3f8a8a' : '#e87a9a');
  box(c, 388, 344, 64, 9, '#fff3e0');
  for (const cx of [400, 420, 440]) disc(c, cx, 340, 6, '#c0392b');
  c.globalAlpha = 0.28;
  c.fillStyle = '#dfeef2';
  c.beginPath(); c.arc(322, 402, 34, Math.PI, 0); c.closePath(); c.fill();
  c.globalAlpha = 1;
  croissant(c, 306, 392, 0.9); croissant(c, 340, 392, 0.9);
  signBoard(c, 254, 439, 92, v.has('price-sign') ? '3 COINS' : '2 COINS', '#efe3c8', '#8c3524');
  // flour sacks, crates, and the cat who owns them
  for (const [sx, sy] of [[52, 500], [112, 512]]) {
    poly(c, [[sx - 26, sy + 34], [sx + 26, sy + 34], [sx + 17, sy - 16], [sx - 17, sy - 16]], '#e8dcc0');
    line(c, sx - 17, sy - 8, sx + 17, sy - 8, '#b8a888', 4);
  }
  if (!v.has('cat-gone')) catSilhouette(c, 88, 494, 0.9, '#6b4a30');
  crate(c, 502, 500, 42, '#9a6f42');
  loaf(c, 523, 496, 0.85, '#d9a45c');
  barrelStool(c, 150, 528);
  barrelStool(c, 428, 530);
  if (v.has('extra-customer')) personFigure(c, 542, 548, 0.95, '#3f5a7a', '#e8a33d');
  bunting(c, 8, 30, 592, 30, 26, ['#c0392b', '#e8a33d', '#3f7a6b'], 13);
  // chalk menu and hanging utensils fill the last gaps
  box(c, 168, 262, 0, 0, '#000');
  for (let i = 0; i < 3; i++) {
    line(c, 424, 120 + i * 34, 424, 146 + i * 34, '#8a8a8a', 4);
    disc(c, 424, 152 + i * 34, 7, '#b8b8b8');
  }
}

function barrelStool(c, x, y) {
  box(c, x - 22, y - 26, 44, 9, '#7a5636');
  line(c, x - 16, y - 17, x - 19, y + 14, '#5a4030', 6);
  line(c, x + 16, y - 17, x + 19, y + 14, '#5a4030', 6);
}

function balloon(c, x, y, s, col) {
  c.fillStyle = col;
  c.beginPath(); c.ellipse(x, y, 20 * s, 25 * s, 0, 0, Math.PI * 2); c.fill();
  c.fillStyle = 'rgba(255,255,255,0.4)';
  c.beginPath(); c.ellipse(x - 7 * s, y - 9 * s, 6 * s, 10 * s, -0.4, 0, Math.PI * 2); c.fill();
  poly(c, [[x - 4 * s, y + 25 * s], [x + 4 * s, y + 25 * s], [x, y + 32 * s]], col);
  c.strokeStyle = 'rgba(60,45,30,0.7)'; c.lineWidth = 1.8;
  c.beginPath();
  c.moveTo(x, y + 32 * s);
  c.quadraticCurveTo(x + 8 * s, y + 58 * s, x - 2 * s, y + 84 * s);
  c.stroke();
}

export function paintGarden(c, v, t) {
  skyWash(c, 600, 560, [[0, '#8ec9e8'], [0.45, '#cdeec8'], [0.62, '#eef3c0']]);
  disc(c, 528, 64, 30, '#fff3b0');
  ring(c, 528, 64, 42, 'rgba(255,240,170,0.55)', 6);
  cloud(c, 150, 66, 0.95, 'rgba(255,255,255,0.94)');
  cloud(c, 360, 104, 0.75, 'rgba(255,255,255,0.88)');
  bird(c, 262, 78, 0.8, '#4a5a6a', t * 5);
  if (v.has('extra-bird')) bird(c, 190, 96, 0.9, '#4a5a6a', 0.7);
  // trees and hedge
  tree(c, 52, 330, 1.5, '#4a7a44');
  tree(c, 556, 322, 1.35, '#55854c');
  box(c, 0, 268, 600, 76, '#3f6e3c');
  const rnd = seeded(113);
  for (let i = 0; i < 130; i++) {
    disc(c, rnd() * 600, 272 + rnd() * 66, 5 + rnd() * 8,
      ['#4a7f46', '#356334', '#5c8f52'][i % 3]);
  }
  for (let x = 10; x < 600; x += 42) box(c, x, 330, 7, 34, '#e8dcc0');
  line(c, 0, 342, 600, 342, '#d9c9a8', 5);
  signBoard(c, 218, 283, 164, v.has('sign-word') ? 'GARDEN' : 'GARDEN PARTY', '#f4ead2', '#3f6e3c');
  // lawn, path stones, flower beds
  box(c, 0, 362, 600, 198, '#6fae56');
  grassTufts(c, 600, 380, 552, 127, '#578c42', 110);
  for (let i = 0; i < 5; i++) {
    c.fillStyle = '#d9cdb2';
    c.beginPath();
    c.ellipse(300 + (i % 2 ? 16 : -16), 392 + i * 36, 34 - i * 2, 11, 0, 0, Math.PI * 2);
    c.fill();
  }
  const bedCols = ['#e87a9a', '#f2d06b', '#b45a8a', '#e87a5a', '#fff3e0'];
  for (const [bx, seed] of [[24, 131], [452, 137]]) {
    const brnd = seeded(seed);
    c.fillStyle = '#5a4630';
    c.beginPath(); c.ellipse(bx + 62, 528, 74, 30, 0, 0, Math.PI * 2); c.fill();
    for (let i = 0; i < 26; i++) {
      const fx = bx + 6 + brnd() * 112, fy = 500 + brnd() * 44;
      line(c, fx, fy + 12, fx, fy, '#3f6e3c', 2.5);
      disc(c, fx, fy, 6, bedCols[i % bedCols.length]);
      disc(c, fx, fy, 2.2, '#fff3b0');
    }
  }
  if (v.has('sunflower')) {
    line(c, 538, 438, 538, 378, '#3f6e3c', 6);
    poly(c, [[538, 414], [512, 402], [536, 428]], '#4a7f46');
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2;
      disc(c, 538 + Math.cos(a) * 20, 362 + Math.sin(a) * 20, 10, '#f2c94c');
    }
    disc(c, 538, 362, 15, '#6b4a26');
  }
  // parasol over the left chairs; its stripes are a difference
  line(c, 148, 452, 148, 250, '#7a5636', 6);
  const stripe = v.has('parasol-colour') ? '#4a6a9a' : '#c0392b';
  for (let i = 0; i < 6; i++) {
    const a1 = Math.PI + (i / 6) * Math.PI, a2 = Math.PI + ((i + 1) / 6) * Math.PI;
    poly(c, [[148, 238],
      [148 + Math.cos(a1) * 104, 238 + Math.sin(a1) * 62],
      [148 + Math.cos(a2) * 104, 238 + Math.sin(a2) * 62]],
      i % 2 ? '#f4ead2' : stripe);
  }
  disc(c, 148, 232, 7, '#e8a33d');
  // picnic table with cloth, cake and the teapot
  box(c, 222, 424, 176, 14, '#f4ead2');
  for (let i = 0; i < 6; i++) box(c, 230 + i * 29, 424, 14, 14, '#e87a9a');
  line(c, 240, 438, 228, 492, '#7a5636', 7);
  line(c, 380, 438, 392, 492, '#7a5636', 7);
  box(c, 214, 462, 192, 10, '#8a6238');
  box(c, 246, 392, 52, 32, '#fff3e0');
  box(c, 246, 392, 52, 9, '#e87a9a');
  for (const cx of [258, 272, 286]) {
    line(c, cx, 392, cx, 380, '#f2d06b', 3);
    disc(c, cx, 377, 4, '#f2a33d');
  }
  const pot = v.has('teapot-colour') ? '#b45a8a' : '#3f7a8a';
  c.fillStyle = pot;
  c.beginPath(); c.ellipse(344, 410, 24, 17, 0, 0, Math.PI * 2); c.fill();
  poly(c, [[322, 406], [304, 394], [326, 418]], pot);
  c.strokeStyle = pot; c.lineWidth = 6; c.lineCap = 'round';
  c.beginPath(); c.arc(370, 408, 11, -1.2, 1.2); c.stroke();
  disc(c, 344, 392, 6, pot);
  for (const cx of [318, 378]) { box(c, cx, 414, 16, 11, '#fff3e0'); }
  // guests, balloons, bunting, the lamp and the cat
  personFigure(c, 196, 500, 0.98, '#8c4a5a', '#f4ead2');
  personFigure(c, 438, 496, 0.95, '#3f5a7a', '#e8a33d');
  if (v.has('extra-guest')) personFigure(c, 92, 532, 0.95, '#5a7a4a', '#c0392b');
  balloon(c, 414, 132, 0.95, '#c0392b');
  balloon(c, 448, 104, 0.85, '#e8a33d');
  if (v.has('extra-balloon')) balloon(c, 486, 140, 0.9, '#4a6a9a');
  bunting(c, 52, 238, 300, 214, 40, ['#c0392b', '#e8a33d', '#3f7a6b', '#b45a8a'], 11);
  bunting(c, 300, 214, 556, 232, 40, ['#e8a33d', '#b45a8a', '#c0392b', '#3f7a6b'], 11);
  stringLights(c, 70, 300, 530, 300, 34, 13, t);
  if (!v.has('lamp-gone')) lampPost(c, 540, 512, 92, 'rgba(255,220,150,0.85)', t);
  crate(c, 468, 508, 38, '#9a6f42');
  if (!v.has('cat-gone')) catSilhouette(c, 424, 512, 0.85, '#4a3a30');
  // watering can and a croquet hoop for the foreground
  box(c, 150, 518, 34, 26, '#7a9a8a');
  line(c, 184, 526, 206, 514, '#7a9a8a', 6);
  c.strokeStyle = '#e8dcc0'; c.lineWidth = 5;
  c.beginPath(); c.arc(258, 534, 18, Math.PI, 0); c.stroke();
  disc(c, 282, 542, 8, '#c0392b');
}
