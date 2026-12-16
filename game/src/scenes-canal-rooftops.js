// scenes-canal-rooftops.js — postcards 1 and 6: the canal bridge at
// opening time, and the rooftops at dusk. Each painter draws the true
// postcard; the copy flips whichever lies the current set includes.

import {
  PW, PH, lier, sky, sun, moon, stars, cloud, house, tree, lamp, cat,
  sign, clockFace, bunting, water, boat, gull, steam, flowers, rect,
  circ, ell, poly, line, rr, grain,
} from './paint.js';

function paintCanal(c, env) {
  const L = lier(env);
  sky(c, '#f4cf9a', '#f7ecd2', 300);
  sun(c, 84, 58, 26);
  cloud(c, 190, 52, 0.9);
  cloud(c, 452, 40, 0.7, 'rgba(255,244,224,0.9)');
  gull(c, 150 + Math.sin(env.t * 0.4) * 16, 96, 1, env.t, 0);
  gull(c, 470 + Math.cos(env.t * 0.33) * 14, 84, 0.8, env.t, 2);

  // Clock tower behind the bridge.
  rect(c, 274, 92, 56, 176, '#c8a37e');
  poly(c, [[266, 94], [302, 44], [338, 94]], '#7a4a3a');
  clockFace(c, 302, 122, 23, L('clock', 7, 8), 5);
  rect(c, 292, 176, 20, 34, '#5b4030');

  // Canal-side houses.
  house(c, 8, 148, 112, 118, '#e3b48a', '#8a4f3d', {
    cols: 2, rows: 2, lit: (i, j) => L('window', false, true) && i === 0 && j === 0 || (i === 1 && j === 1),
  });
  house(c, 128, 164, 96, 102, '#d9c39a', '#6e5a44', { cols: 2, rows: 2, lit: (i, j) => i === 0 && j === 1 });
  house(c, 382, 160, 98, 106, '#cfa27e', '#7a4a3a', { cols: 2, rows: 2, lit: (i, j) => i === 1 && j === 0 });
  house(c, 486, 146, 110, 120, '#e6c9a3', '#8a4f3d', { cols: 2, rows: 2, lit: () => false });
  // Chimney pots on the right-hand house.
  rect(c, 532, 112, 26, 22, '#a9714f');
  rect(c, 536, 100, 7, 14, '#8a5a40');
  if (!L('pots', false, true)) rect(c, 547, 100, 7, 14, '#8a5a40');
  steam(c, 545, 96, env.t, 3, 0.8);
  // Shop awning, right.
  for (let i = 0; i < 6; i++) {
    poly(c, [[492 + i * 17, 232], [509 + i * 17, 232], [505 + i * 17, 250], [488 + i * 17, 250]],
      i % 2 ? '#f6efdd' : L('awning', '#b5452f', '#2f6f8f'));
  }
  rect(c, 496, 250, 92, 16, '#39566b');

  tree(c, 246, 268, 0.95, '#5d8a52');
  tree(c, 362, 268, 0.85, '#4d7c4a');

  // Banks and water.
  rect(c, 0, 264, PW, 38, '#9a8a6d');
  rect(c, 0, 264, PW, 8, '#7d9b62');
  water(c, 302, '#5e8f8a', '#33565e', 11);
  ell(c, 302, 384, 74, 10, 'rgba(20,40,44,0.35)');

  // The boat, mid-canal.
  boat(c, 302, 344, 1.15, '#7a3b2e', L('cabin', '#b5452f', '#2f6f8f'));
  line(c, 356, 338, 356, 296, '#5b4030', 3);
  poly(c, [[356, 296], [380, 303], [356, 312]], L('flag', '#e8b13c', '#7a4a8a'));
  circ(c, 262, 352, 9, '#f6efdd');
  circ(c, 262, 352, 5, '#b5452f');

  // Ducks keeping station on the left.
  const ducks = L('ducks', 3, 2);
  for (let i = 0; i < ducks; i++) {
    const dx = 96 + i * 44, dy = 366 + (i % 2) * 12;
    ell(c, dx, dy, 16, 9, '#f2ead8');
    circ(c, dx + 14, dy - 8, 7, '#3d6b4f');
    poly(c, [[dx + 19, dy - 8], [dx + 28, dy - 5], [dx + 19, dy - 3]], '#e8a13c');
    ell(c, dx - 22, dy + 8, 18, 3, 'rgba(255,255,255,0.35)');
  }

  // Bridge: a shallow arc with a railing, lamps, and bunting between them.
  c.fillStyle = '#8a6a52';
  c.beginPath();
  c.moveTo(120, 302);
  c.quadraticCurveTo(302, 212, 484, 302);
  c.lineTo(484, 316);
  c.quadraticCurveTo(302, 238, 120, 316);
  c.closePath();
  c.fill();
  c.strokeStyle = '#5b4030';
  c.lineWidth = 4;
  c.beginPath();
  c.moveTo(126, 292);
  c.quadraticCurveTo(302, 206, 478, 292);
  c.stroke();
  for (let i = 0; i <= 12; i++) {
    const t = i / 12;
    const x = 126 + t * 352;
    const y = (1 - t) * (1 - t) * 292 + 2 * (1 - t) * t * 206 + t * t * 292;
    line(c, x, y, x, y + 20, '#5b4030', 3);
  }
  lamp(c, 190, 268, !L('lamp', false, true), 0.95);
  lamp(c, 414, 268, true, 0.95);
  const flags = ['#b5452f', '#e8b13c', '#2f6f8f', '#4d7c4a', '#e8b13c', '#b5452f', '#2f6f8f', '#4d7c4a', '#e8b13c'];
  flags[4] = L('bunting', '#e8b13c', '#7a4a8a');
  bunting(c, 190, 214, 414, 214, flags, 9, 30);

  // Towpath sign and the cat on the parapet.
  line(c, 92, 302, 92, 262, '#5b4030', 5);
  sign(c, 22, 240, 140, L('sign', 'MORNING MARKET', 'MARKET'), '#274b4b', '#f6efdd', 15);
  if (L('cat', false, true)) cat(c, 430, 262, 0.95, '#20242b', 'walk');
  else cat(c, 406, 262, 0.95, '#20242b', 'sit');
  flowers(c, 21, 270, 296, 26, ['#e8b13c', '#d96a7a', '#f6efdd']);
  grain(c, 5);
}

function paintRooftops(c, env) {
  const L = lier(env);
  sky(c, '#3b3a63', '#c96a4a', 300);
  stars(c, 31, 70, 150);
  if (L('moon', false, true)) { circ(c, 512, 66, 26, '#f3ead2'); circ(c, 498, 58, 22, '#45406b'); }
  else moon(c, 512, 66, 26, '#45406b');
  cloud(c, 150, 70, 0.8, 'rgba(70,58,96,0.85)');
  cloud(c, 380, 46, 0.6, 'rgba(70,58,96,0.8)');

  // Far skyline with lit windows.
  const far = [[0, 170, 90], [84, 140, 70], [150, 186, 96], [242, 128, 64], [302, 168, 88], [386, 146, 72], [454, 180, 84], [534, 152, 70]];
  for (const [x, y, w] of far) {
    rect(c, x, y, w, 300 - y, '#4a4468');
    for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) {
      if ((i * 7 + j * 3 + x) % 3 !== 0) rect(c, x + 10 + i * (w - 26) / 2, y + 14 + j * 30, 9, 13, 'rgba(255,214,120,0.75)');
    }
  }
  // Neon hotel sign on the left block.
  sign(c, 18, 196, 128, L('neon', 'HOTEL LUNA', 'HOTEL'), '#33254d', '#ff9db0', 16);

  // Water tower, right.
  rect(c, 486, 196, 8, 74, '#3a3454');
  rect(c, 528, 196, 8, 74, '#3a3454');
  rr(c, 472, 138, 78, 62, 8);
  c.fillStyle = '#6b4a5a';
  c.fill();
  poly(c, [[466, 140], [511, 112], [556, 140]], '#4a3450');
  line(c, 472, 162, 550, 162, 'rgba(0,0,0,0.25)', 3);
  line(c, 472, 182, 550, 182, 'rgba(0,0,0,0.25)', 3);

  // Mid roofs.
  poly(c, [[-10, 330], [150, 252], [320, 330], [320, 420], [-10, 420]], '#5a3f4a');
  poly(c, [[280, 420], [280, 336], [452, 262], [614, 336], [614, 420]], '#4f3a52');
  // Tile rows on the left roof; one patch changes colour in the copy.
  for (let r = 0; r < 4; r++) {
    line(c, 20 + r * 8, 330 - r * 18, 300 - r * 8, 330 - r * 18, 'rgba(0,0,0,0.18)', 3);
  }
  poly(c, [[196, 300], [248, 276], [282, 292], [232, 318]], L('tiles', 'rgba(0,0,0,0)', 'rgba(47,111,143,0.55)'));

  // Chimneys, aerials, a dish.
  rect(c, 96, 238, 30, 44, '#7a5248');
  rect(c, 100, 226, 9, 14, '#5f4038');
  rect(c, 114, 226, 9, 14, '#5f4038');
  steam(c, 110, 222, env.t, 3, 0.9);
  rect(c, 420, 238, 30, 42, '#6e4a52');
  if (!L('pots', false, true)) rect(c, 440, 224, 9, 16, '#543842');
  rect(c, 426, 224, 9, 16, '#543842');
  line(c, 340, 300, 340, 214, '#2c2c3c', 3);
  line(c, 316, 232, 364, 232, '#2c2c3c', 3);
  line(c, 322, 248, 358, 248, '#2c2c3c', 3);
  const dishFlip = L('dish', 1, -1);
  ell(c, 512, 292, 24, 15, '#9aa4ae');
  line(c, 512, 292, 512 + 20 * dishFlip, 278, '#2c2c3c', 3);
  circ(c, 512 + 20 * dishFlip, 278, 3.5, '#2c2c3c');
  rect(c, 508, 300, 8, 26, '#3a3454');

  // Dormer windows in the foreground roofs.
  const dormer = (x, y, lit, curtain) => {
    rect(c, x, y, 44, 52, '#6e5560');
    poly(c, [[x - 5, y], [x + 22, y - 24], [x + 49, y]], '#3f3049');
    rect(c, x + 9, y + 10, 26, 34, lit ? '#ffd97a' : '#2e3550');
    if (curtain) { rect(c, x + 9, y + 10, 12, 34, curtain); }
    line(c, x + 22, y + 10, x + 22, y + 44, 'rgba(30,30,40,0.5)', 2);
  };
  dormer(66, 330, L('window', true, false), null);
  dormer(212, 344, true, L('curtain', '#b5452f', '#2f6f8f'));
  dormer(486, 344, true, null);

  // Washing line between the chimneys.
  line(c, 126, 252, 420, 252, 'rgba(240,235,220,0.6)', 2);
  const shirt = (x, col) => {
    poly(c, [[x, 252], [x + 34, 252], [x + 42, 264], [x + 32, 272], [x + 32, 292], [x + 2, 292], [x + 2, 272], [x - 8, 264]], col);
  };
  shirt(160, L('shirt', '#e8e2d2', '#d96a7a'));
  shirt(228, '#7a9bb5');
  rect(c, 292, 252, 40, 30, '#c9a24a');
  shirt(356, '#8a6ba8');

  // String lights along the right ridge; one bulb lies.
  for (let i = 0; i < 9; i++) {
    const t = i / 8;
    const x = 300 + t * 290, y = 330 - Math.sin(t * Math.PI) * 34 + t * 6;
    circ(c, x, y, 4.5, i === 4 ? L('bulb', '#ffd97a', '#7ad9c9') : '#ffd97a');
    circ(c, x, y, 9, 'rgba(255,214,120,0.18)');
  }

  // Pigeons on the left ridge, and the cat walking the centre ridge.
  const pigeons = L('pigeons', 4, 3);
  for (let i = 0; i < pigeons; i++) {
    const x = 120 + i * 34, y = 276 - i * 4;
    ell(c, x, y, 11, 8, '#8b93a3');
    circ(c, x + 10, y - 7, 5.5, '#5d6a7a');
    poly(c, [[x - 10, y - 2], [x - 20, y - 8], [x - 18, y + 3]], '#6e7a8a');
  }
  if (L('cat', false, true)) cat(c, 356, 322, 1.05, '#14161c', 'walk');
  else cat(c, 308, 322, 1.05, '#14161c', 'sit');
  grain(c, 17);
}

export const canal = {
  id: 'canal', name: 'Canal Bridge', mood: 'morning', short: 'Canal',
  paint: paintCanal,
  diffs: [
    { id: 'cabin', x: 302, y: 330, r: 36, msg: 'the boat cabin changed colour' },
    { id: 'sign', x: 92, y: 254, r: 42, msg: 'the sign lost its first word' },
    { id: 'cat', x: 418, y: 238, r: 34, msg: 'the cat got up and walked off' },
    { id: 'awning', x: 542, y: 244, r: 38, msg: 'the shop awning changed colour' },
    { id: 'lamp', x: 190, y: 200, r: 32, msg: 'the bridge lamp went out' },
    { id: 'clock', x: 302, y: 122, r: 34, msg: 'the tower clock jumped an hour' },
    { id: 'window', x: 42, y: 182, r: 30, msg: 'a window lit up before its time' },
    { id: 'ducks', x: 140, y: 370, r: 40, msg: 'one duck slipped away' },
    { id: 'bunting', x: 302, y: 232, r: 34, msg: 'a bunting flag changed colour' },
    { id: 'pots', x: 545, y: 108, r: 28, msg: 'a chimney pot vanished' },
    { id: 'flag', x: 366, y: 304, r: 26, msg: "the boat's flag changed colour" },
  ],
};

export const rooftops = {
  id: 'rooftops', name: 'Rooftops', mood: 'dusk', short: 'Roofs',
  paint: paintRooftops,
  diffs: [
    { id: 'neon', x: 82, y: 210, r: 44, msg: 'the hotel sign lost its name' },
    { id: 'cat', x: 330, y: 300, r: 38, msg: 'the cat moved along the ridge' },
    { id: 'shirt', x: 177, y: 272, r: 34, msg: 'a shirt on the line changed colour' },
    { id: 'moon', x: 512, y: 66, r: 36, msg: 'the moon turned its face' },
    { id: 'window', x: 88, y: 356, r: 34, msg: 'a dormer window went dark' },
    { id: 'dish', x: 512, y: 288, r: 34, msg: 'the dish swung to another satellite' },
    { id: 'pigeons', x: 168, y: 268, r: 40, msg: 'a pigeon left the ridge' },
    { id: 'tiles', x: 238, y: 296, r: 36, msg: 'a patch of roof tiles changed colour' },
    { id: 'curtain', x: 234, y: 370, r: 30, msg: 'the dormer curtain changed colour' },
    { id: 'bulb', x: 445, y: 300, r: 28, msg: 'one string bulb glows the wrong colour' },
    { id: 'pots', x: 435, y: 232, r: 28, msg: 'a chimney pot vanished' },
  ],
};
