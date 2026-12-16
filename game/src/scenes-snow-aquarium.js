// Postcards nine and ten: the snow village, the deep end. v holds the
// difference ids switched on for the copy.

import {
  skyWash, disc, ring, box, poly, line, starField, signBoard,
  catSilhouette, personFigure, seeded, stringLights, lampPost,
  windowGrid, house,
} from './paint.js';

function pine(c, x, y, s, col = '#2e4a3e') {
  box(c, x - 4 * s, y - 18 * s, 8 * s, 18 * s, '#4a3423');
  for (let i = 0; i < 3; i++) {
    const wdt = (46 - i * 11) * s, ty = y - 14 * s - i * 30 * s;
    poly(c, [[x - wdt, ty], [x + wdt, ty], [x, ty - 42 * s]], col);
    poly(c, [[x - wdt * 0.55, ty - 20 * s], [x + wdt * 0.55, ty - 20 * s], [x, ty - 42 * s]],
      'rgba(240,246,250,0.75)');
  }
}

export function paintSnow(c, v, t) {
  skyWash(c, 600, 560, [[0, '#1e2a4a'], [0.5, '#3a4a72'], [0.74, '#7a8ab0']]);
  starField(c, 600, 260, 239, 90);
  disc(c, 84, 74, 28, '#f4ecd2');
  disc(c, 74, 66, 6, 'rgba(190,185,165,0.6)');
  if (v.has('moon-bite')) disc(c, 102, 62, 24, '#232f52');
  // far hills and pines
  poly(c, [[0, 330], [150, 262], [320, 330]], '#4a5a80');
  poly(c, [[260, 330], [440, 252], [600, 330]], '#54648c');
  for (const [px, py, ps] of [[36, 330, 0.9], [216, 322, 0.8], [392, 318, 0.85], [566, 326, 0.95]]) {
    pine(c, px, py, ps, '#33475e');
  }
  box(c, 0, 428, 600, 132, '#e8eef6');
  c.fillStyle = '#dfe8f4';
  c.beginPath(); c.ellipse(150, 452, 190, 34, 0, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.ellipse(470, 470, 200, 40, 0, 0, Math.PI * 2); c.fill();
  // three houses with snow on every roof
  const houses = [
    [66, 292, 142, 142, '#7a4a52', '#4a3049'],
    [238, 272, 150, 162, '#8a6248', '#54383e'],
    [406, 296, 128, 138, '#5a6e7a', '#37424e'],
  ];
  houses.forEach(([x, y, w, h, wall, roof], i) => {
    house(c, x, y, w, h, wall, roof);
    poly(c, [[x - 8, y + 2], [x + w / 2, y - h * 0.42 - 4], [x + w + 8, y + 2],
      [x + w - 14, y + 2], [x + w / 2, y - h * 0.42 + 14], [x + 14, y + 2]],
      'rgba(244,248,252,0.92)');
    windowGrid(c, x + 16, y + 26, 2, 2, 52, 48, 22, 28, '#ffd98a', '#2e3448', 251 + i);
  });
  // the left house window that goes dark
  box(c, 82, 318, 22, 28, '#ffd98a');
  if (v.has('window-dark')) box(c, 82, 318, 22, 28, '#2e3448');
  // centre chimney, smoking only in the copy
  box(c, 330, 196, 20, 44, '#6e5136');
  box(c, 326, 190, 28, 9, '#f0f4fa');
  if (v.has('chimney-smoke')) {
    for (let i = 0; i < 4; i++) {
      const u = ((t * 0.22 + i * 0.25) % 1);
      c.globalAlpha = 0.42 * (1 - u);
      disc(c, 340 + u * 34, 182 - u * 58, 9 + u * 17, '#e8ecf4');
    }
    c.globalAlpha = 1;
  }
  // doors, wreath, porch steps and the cat
  box(c, 150, 372, 34, 62, '#4a3049');
  box(c, 296, 366, 36, 68, '#54383e');
  box(c, 452, 374, 34, 60, '#37424e');
  ring(c, 469, 398, 13, v.has('wreath-colour') ? '#e8c94c' : '#b8452f', 7);
  disc(c, 469, 384, 5, v.has('wreath-colour') ? '#b8452f' : '#e8c94c');
  box(c, 138, 434, 58, 9, '#c8d4e4');
  box(c, 146, 443, 42, 9, '#d8e2f0');
  if (!v.has('cat-gone')) catSilhouette(c, 167, 428, 0.85, '#23202e');
  // extra pine in the left foreground
  if (v.has('extra-pine')) pine(c, 44, 438, 1.05);
  pine(c, 586, 446, 0.8);
  // snowman with a scarf, sled, sign, lamp
  disc(c, 512, 492, 30, '#f4f8fc');
  disc(c, 512, 448, 21, '#f8fbfd');
  disc(c, 512, 416, 15, '#fcfdfe');
  disc(c, 507, 413, 2.4, '#23202e'); disc(c, 517, 413, 2.4, '#23202e');
  poly(c, [[512, 417], [536, 421], [512, 424]], '#e87a3d');
  box(c, 496, 428, 32, 10, v.has('snowman-scarf') ? '#3f7a6b' : '#c0392b');
  box(c, 518, 436, 10, 26, v.has('snowman-scarf') ? '#3f7a6b' : '#c0392b');
  disc(c, 512, 452, 3.4, '#23202e'); disc(c, 512, 466, 3.4, '#23202e');
  line(c, 492, 446, 462, 424, '#6e5136', 5);
  line(c, 532, 446, 558, 428, '#6e5136', 5);
  const sled = v.has('sled-colour') ? '#4a6a9a' : '#c0392b';
  for (let i = 0; i < 4; i++) box(c, 188 + i * 17, 496, 13, 8, sled);
  c.strokeStyle = '#8a94a8'; c.lineWidth = 4; c.lineCap = 'round';
  c.beginPath();
  c.moveTo(182, 518); c.lineTo(258, 518);
  c.quadraticCurveTo(276, 518, 272, 500);
  c.stroke();
  line(c, 196, 504, 196, 518, '#6e5136', 5);
  line(c, 244, 504, 244, 518, '#6e5136', 5);
  signBoard(c, 278, 512, 158, v.has('sign-word') ? 'SNOW' : 'SNOW VILLAGE', '#4a3423', '#f4ead2');
  line(c, 300, 538, 300, 556, '#4a3423', 6);
  line(c, 414, 538, 414, 556, '#4a3423', 6);
  if (!v.has('lamp-gone')) lampPost(c, 548, 520, 104, 'rgba(255,200,110,0.9)', t);
  lampPost(c, 226, 486, 84, 'rgba(255,200,110,0.85)', t + 2);
  personFigure(c, 96, 526, 0.92, '#7a3040', '#f4ead2');
  stringLights(c, 66, 300, 534, 304, 36, 15, t);
  // falling snow, same flakes on both postcards
  const rnd = seeded(263);
  c.fillStyle = 'rgba(248,251,255,0.85)';
  for (let i = 0; i < 110; i++) {
    const x = (rnd() * 600 + t * 22 + Math.sin(t + i) * 6) % 600;
    const y = (rnd() * 560 + t * 46) % 560;
    c.beginPath(); c.arc(x, y, 1.4 + rnd() * 2, 0, Math.PI * 2); c.fill();
  }
  // footprints to the middle door
  c.fillStyle = 'rgba(170,190,215,0.7)';
  for (let i = 0; i < 6; i++) {
    c.beginPath();
    c.ellipse(314 + (i % 2 ? 9 : -9), 446 + i * 15, 5, 8, 0.3, 0, Math.PI * 2);
    c.fill();
  }
}

function fish(c, x, y, s, col, flip = 1) {
  c.fillStyle = col;
  c.beginPath(); c.ellipse(x, y, 26 * s, 13 * s, 0, 0, Math.PI * 2); c.fill();
  poly(c, [[x - 22 * s * flip, y], [x - 40 * s * flip, y - 15 * s], [x - 40 * s * flip, y + 15 * s]], col);
  poly(c, [[x - 2 * s, y - 10 * s], [x + 8 * s, y - 22 * s], [x + 14 * s, y - 8 * s]], col);
  disc(c, x + 15 * s * flip, y - 3 * s, 3.2 * s, '#14202a');
  c.strokeStyle = 'rgba(255,255,255,0.55)'; c.lineWidth = 3.4 * s;
  c.beginPath(); c.arc(x + 4 * s * flip, y, 10 * s, -1.1, 1.1, flip < 0); c.stroke();
}

function seaweed(c, x, y, h, col, t, phase) {
  c.strokeStyle = col; c.lineWidth = 7; c.lineCap = 'round';
  c.beginPath();
  c.moveTo(x, y);
  c.quadraticCurveTo(x + Math.sin(t * 1.3 + phase) * 16, y - h * 0.55,
    x + Math.sin(t * 1.3 + phase + 1) * 22, y - h);
  c.stroke();
}

export function paintAquarium(c, v, t) {
  skyWash(c, 600, 560, [[0, '#3a8aa8'], [0.42, '#226e8e'], [1, '#123e5c']]);
  // light rays from the surface
  c.globalAlpha = 0.13;
  for (let i = 0; i < 5; i++) {
    const rx = 60 + i * 118 + Math.sin(t * 0.7 + i) * 10;
    poly(c, [[rx, 0], [rx + 44, 0], [rx + 96, 420], [rx + 6, 420]], '#cfeef6');
  }
  c.globalAlpha = 1;
  c.strokeStyle = 'rgba(220,244,250,0.7)'; c.lineWidth = 3.5; c.lineCap = 'round';
  for (let i = 0; i < 7; i++) {
    const x = 20 + i * 86;
    c.beginPath();
    c.moveTo(x, 16 + Math.sin(t * 2 + i * 1.6) * 4);
    c.quadraticCurveTo(x + 22, 6 + Math.sin(t * 2 + i * 1.6) * 4, x + 44, 16);
    c.stroke();
  }
  // plankton and the small fry, identical on both postcards
  const rnd = seeded(271);
  for (let i = 0; i < 90; i++) {
    c.globalAlpha = 0.2 + rnd() * 0.5;
    disc(c, rnd() * 600, rnd() * 500, 1 + rnd() * 2, '#dff2f6');
  }
  c.globalAlpha = 1;
  for (let i = 0; i < 9; i++) {
    const fx = ((i * 83 + t * 16) % 680) - 40;
    fish(c, fx, 96 + (i % 3) * 34 + Math.sin(t * 2 + i) * 4, 0.42,
      ['#9ad0dc', '#c9e4ea', '#7ab8cc'][i % 3]);
  }
  // a mid-water school and kelp beds, so the blue is worth studying
  for (let i = 0; i < 14; i++) {
    const sx = 330 + (i % 5) * 34 + Math.sin(t * 1.4 + i) * 5;
    const sy = 300 + Math.floor(i / 5) * 30 + Math.cos(t * 1.7 + i * 2) * 4;
    fish(c, sx, sy, 0.34, i % 3 ? '#8fc6d4' : '#d9ecf0', -1);
  }
  for (let i = 0; i < 7; i++) {
    const kx = 36 + i * 88, sway = Math.sin(t * 1.1 + i * 1.7) * 9;
    c.strokeStyle = i % 2 ? '#2e7a5e' : '#3a9470'; c.lineWidth = 7; c.lineCap = 'round';
    c.beginPath();
    c.moveTo(kx, 540);
    c.quadraticCurveTo(kx + sway, 470, kx - sway, 408 + (i % 3) * 26);
    c.stroke();
    c.lineWidth = 4;
    c.beginPath();
    c.moveTo(kx + 14, 540);
    c.quadraticCurveTo(kx + 14 - sway, 490, kx + 14 + sway, 452 + (i % 2) * 30);
    c.stroke();
  }
  // sunken arch behind the sign, same stone on both postcards
  c.strokeStyle = 'rgba(38,84,104,0.85)'; c.lineWidth = 20;
  c.beginPath(); c.arc(300, 470, 128, Math.PI * 1.08, Math.PI * 1.92); c.stroke();
  c.strokeStyle = 'rgba(120,180,196,0.35)'; c.lineWidth = 5;
  c.beginPath(); c.arc(300, 470, 140, Math.PI * 1.12, Math.PI * 1.88); c.stroke();
  if (v.has('extra-fish')) fish(c, 150, 196, 1.15, '#e87a3d');
  fish(c, 428, 252 + Math.sin(t * 1.6) * 5, 0.8, '#b45a8a', -1);
  fish(c, 236, 300 + Math.sin(t * 1.9 + 2) * 5, 0.66, '#f2c94c');
  // jellyfish, drifting; the big one's colour is a difference
  const jelly = (x, y, s, col) => {
    c.globalAlpha = 0.82;
    c.fillStyle = col;
    c.beginPath(); c.arc(x, y, 26 * s, Math.PI, 0); c.closePath(); c.fill();
    c.strokeStyle = col; c.lineWidth = 4 * s; c.lineCap = 'round';
    for (let i = -2; i <= 2; i++) {
      c.beginPath();
      c.moveTo(x + i * 10 * s, y + 2);
      c.quadraticCurveTo(x + i * 13 * s + Math.sin(t * 2.4 + i) * 6, y + 30 * s,
        x + i * 9 * s, y + 54 * s);
      c.stroke();
    }
    c.globalAlpha = 1;
    disc(c, x - 8 * s, y - 12 * s, 4 * s, 'rgba(255,255,255,0.65)');
  };
  jelly(452, 128 + Math.sin(t * 1.2) * 6, 1.1, v.has('jellyfish-colour') ? '#3fc9b8' : '#e87a9a');
  jelly(84, 108 + Math.cos(t) * 5, 0.62, '#b48ad9');
  // turtle cruising the left side, gone in the copy
  if (!v.has('turtle-gone')) {
    const ty = 336 + Math.sin(t * 1.4) * 5;
    c.fillStyle = '#5a8a5e';
    c.beginPath(); c.ellipse(118, ty, 46, 30, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#6e9e72';
    c.beginPath(); c.ellipse(118, ty - 4, 36, 22, 0, 0, Math.PI * 2); c.fill();
    for (const [hx, hy] of [[104, ty - 12], [128, ty - 8], [114, ty + 6]]) {
      ring(c, hx, hy, 9, '#4a7550', 3);
    }
    disc(c, 172, ty - 8, 13, '#7aa87e');
    disc(c, 177, ty - 12, 3, '#14202a');
    for (const [fx, fy, a] of [[84, ty + 24, 0.7], [148, ty + 26, -0.5], [88, ty - 26, -0.7]]) {
      c.save(); c.translate(fx, fy); c.rotate(a);
      c.fillStyle = '#7aa87e';
      c.beginPath(); c.ellipse(0, 0, 20, 9, 0, 0, Math.PI * 2); c.fill();
      c.restore();
    }
  }
  // sunken sign, bubble column, seahorse
  line(c, 252, 402, 252, 372, '#5a4630', 7);
  line(c, 348, 402, 348, 372, '#5a4630', 7);
  signBoard(c, 224, 346, 152, v.has('sign-word') ? 'DEEP' : 'DEEP END', '#3a5a6e', '#dff2f6');
  if (v.has('extra-bubbles')) {
    for (let i = 0; i < 8; i++) {
      const by = 330 - ((i * 34 + t * 26) % 190);
      ring(c, 402 + Math.sin(t * 3 + i * 1.8) * 9, by, 5 + (i % 3) * 3,
        'rgba(220,244,250,0.85)', 2.4);
    }
  }
  for (let i = 0; i < 5; i++) {
    const by = 470 - ((i * 52 + t * 20) % 230);
    ring(c, 196 + Math.sin(t * 2.6 + i * 2) * 7, by, 4 + (i % 3) * 2.4,
      'rgba(220,244,250,0.6)', 2);
  }
  if (v.has('seahorse')) {
    c.strokeStyle = '#f2a33d'; c.lineWidth = 11; c.lineCap = 'round';
    c.beginPath();
    c.moveTo(548, 292);
    c.quadraticCurveTo(528, 322, 546, 344);
    c.quadraticCurveTo(562, 362, 544, 372);
    c.stroke();
    disc(c, 552, 288, 11, '#f2a33d');
    line(c, 560, 292, 576, 296, '#f2a33d', 7);
    poly(c, [[540, 278], [530, 262], [548, 270]], '#e87a3d');
    disc(c, 554, 285, 2.6, '#14202a');
  }
  // sand, rocks, coral, seaweed
  poly(c, [[0, 560], [0, 508], [140, 492], [320, 506], [470, 492], [600, 510], [600, 560]], '#c9b183');
  for (const [rx, ry, rw] of [[52, 520, 86], [548, 524, 96], [300, 536, 120]]) {
    c.fillStyle = '#5e6e72';
    c.beginPath(); c.ellipse(rx, ry, rw / 2, 24, 0, 0, Math.PI * 2); c.fill();
  }
  const coral = (x, y, s, col) => {
    c.strokeStyle = col; c.lineWidth = 9 * s; c.lineCap = 'round';
    for (const [dx, dy] of [[0, -52], [-24, -38], [24, -42], [-38, -18], [38, -20]]) {
      c.beginPath();
      c.moveTo(x, y);
      c.quadraticCurveTo(x + dx * 0.4 * s, y + dy * 0.6 * s, x + dx * s, y + dy * s);
      c.stroke();
      disc(c, x + dx * s, y + dy * s, 6 * s, col);
    }
  };
  coral(66, 522, 1.15, v.has('coral-colour') ? '#9a6ab4' : '#e87a7a');
  coral(560, 530, 0.9, '#e89a5a');
  seaweed(c, 140, 528, 118, '#3f7a5a', t, 0);
  seaweed(c, 168, 532, 88, '#4a8a66', t, 2);
  seaweed(c, 452, 530, 104, '#3f7a5a', t, 4);
  seaweed(c, 482, 534, 76, '#558f6e', t, 1);
  // treasure chest, open in the copy
  box(c, 262, 486, 80, 44, '#6e4a26');
  for (const bx of [274, 318]) box(c, bx, 486, 9, 44, '#c9a86a');
  if (v.has('chest-open')) {
    poly(c, [[262, 486], [342, 486], [330, 448], [274, 448]], '#7d5830');
    for (let i = 0; i < 14; i++) {
      const gx = 272 + (i * 53) % 62, gy = 478 - (i * 29) % 20;
      disc(c, gx, gy, 7, '#f2c94c');
      ring(c, gx, gy, 7, '#c9a03d', 2);
    }
    disc(c, 302, 456, 6, '#e87a9a'); disc(c, 326, 466, 5, '#7ab8cc');
  } else {
    c.fillStyle = '#7d5830';
    c.beginPath(); c.arc(302, 486, 40, Math.PI, 0); c.closePath(); c.fill();
    box(c, 294, 472, 16, 20, '#c9a86a');
    disc(c, 302, 482, 4, '#4a3423');
  }
  // starfish and shells on the sand
  const star = (x, y, s, col) => {
    c.fillStyle = col;
    c.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i / 10) * Math.PI * 2;
      const r = i % 2 ? 9 * s : 21 * s;
      const px = x + Math.cos(a) * r, py = y + Math.sin(a) * r;
      if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
    }
    c.closePath(); c.fill();
    disc(c, x, y, 3.4 * s, 'rgba(255,255,255,0.7)');
  };
  star(186, 528, 1, v.has('starfish-colour') ? '#9a6ab4' : '#e87a3d');
  star(404, 538, 0.7, '#e89a7a');
  for (const [sx, sy] of [[232, 542], [356, 546], [500, 544]]) {
    c.fillStyle = '#f0dcc8';
    c.beginPath(); c.arc(sx, sy, 11, Math.PI, 0); c.closePath(); c.fill();
    line(c, sx, sy, sx, sy - 10, '#c9a888', 2.4);
  }
  // the cat, in a diving helmet, because of course
  if (!v.has('cat-gone')) {
    catSilhouette(c, 486, 500, 0.92, '#2c3a44');
    c.globalAlpha = 0.3;
    disc(c, 506, 486, 27, '#cfeef6');
    c.globalAlpha = 1;
    ring(c, 506, 486, 27, 'rgba(220,244,250,0.9)', 3.5);
    ring(c, 522, 452, 5, 'rgba(220,244,250,0.8)', 2.2);
    ring(c, 534, 428, 7, 'rgba(220,244,250,0.7)', 2.2);
  }
  // anchor half-buried by the rocks
  c.strokeStyle = '#3e4a52'; c.lineWidth = 8; c.lineCap = 'round';
  c.beginPath(); c.moveTo(108, 452); c.lineTo(108, 516); c.stroke();
  c.beginPath(); c.arc(108, 514, 30, 0.25, Math.PI - 0.25); c.stroke();
  ring(c, 108, 444, 10, '#3e4a52', 6);
}
