// scenes-observatory-greenhouse.js — postcards 7 and 8: the observatory
// on its hill at night, and the greenhouse at noon, glass and green.

import {
  PW, PH, lier, sky, sun, moon, stars, cloud, hill, pine, tree, lamp,
  cat, sign, steam, flowers, rect, circ, ell, poly, line, rr, grain, rng,
} from './paint.js';

function paintObservatory(c, env) {
  const L = lier(env);
  sky(c, '#1d2440', '#3d4a72', 320);
  stars(c, 61, 130, 260);
  moon(c, 86, 66, 24, '#232c4c');
  // A named constellation; one star is missing in the copy.
  const cons = [[420, 60], [452, 84], [478, 66], [506, 96], [536, 78]];
  c.strokeStyle = 'rgba(200,215,255,0.4)';
  c.lineWidth = 1.6;
  c.beginPath();
  cons.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
  c.stroke();
  const shown = L('stars', 5, 4);
  for (let i = 0; i < shown; i++) {
    circ(c, cons[i][0], cons[i][1], 3.4, '#fff6d8');
    circ(c, cons[i][0], cons[i][1], 7, 'rgba(255,246,216,0.25)');
  }
  // Shooting star, same sweep both panels.
  const sp = (env.t % 7) / 7;
  if (sp < 0.16) {
    const sx = 180 + sp * 900, sy = 40 + sp * 260;
    line(c, sx, sy, sx - 46, sy - 14, 'rgba(255,250,230,0.85)', 2.6);
    circ(c, sx, sy, 2.6, '#fff6d8');
  }
  hill(c, 300, 26, '#2c3d4a', 7);
  hill(c, 344, 18, '#22333f', 13);
  for (const [x, y, s] of [[52, 330, 1.2], [108, 352, 1.5], [500, 338, 1.3], [556, 360, 1.6], [452, 366, 1.1]]) {
    pine(c, x, y, s, '#1e4034');
  }

  // The observatory: drum, dome, slit, telescope.
  rect(c, 212, 216, 180, 118, '#cbbfa8');
  rect(c, 212, 216, 180, 14, '#a89880');
  for (let i = 0; i < 4; i++) {
    const wx = 232 + i * 42;
    const lit = i === 1 ? L('window', true, false) : i === 3;
    rect(c, wx, 262, 24, 36, lit ? '#ffd97a' : '#2e3550');
    line(c, wx + 12, 262, wx + 12, 298, 'rgba(30,30,40,0.5)', 2);
  }
  rr(c, 288, 290, 28, 44, 12);
  c.fillStyle = '#5b4030';
  c.fill();
  c.fillStyle = L('dome', '#8a97a8', '#7a8a6a');
  c.beginPath();
  c.arc(302, 218, 96, Math.PI, 0);
  c.closePath();
  c.fill();
  c.strokeStyle = 'rgba(40,50,66,0.35)';
  c.lineWidth = 3;
  for (const a of [0.35, 0.7, 1.05, 1.4, 1.75, 2.1, 2.45]) {
    c.beginPath();
    c.moveTo(302, 218);
    c.lineTo(302 + Math.cos(Math.PI + a) * 96, 218 + Math.sin(Math.PI + a) * 96);
    c.stroke();
  }
  // Dome slit and the telescope poking through it; the copy aims elsewhere.
  const aim = L('scope', -0.72, -0.38);
  poly(c, [[318, 128], [344, 134], [330, 218], [306, 218]], '#232c40');
  c.save();
  c.translate(326, 176);
  c.rotate(aim);
  rr(c, -8, -86, 17, 96, 6);
  c.fillStyle = '#c94a3a';
  c.fill();
  rect(c, -10, -92, 21, 12, '#8a2f24');
  c.restore();
  // Weather vane on the dome crown.
  line(c, 302, 122, 302, 96, '#d9d2c2', 3);
  const vane = L('vane', 1, -1);
  poly(c, [[302, 92], [302 + 26 * vane, 98], [302, 104]], '#e8b13c');
  circ(c, 302, 98, 3.4, '#d9d2c2');

  // Path of stepping stones with red lamps (astronomers' torches).
  for (let i = 0; i < 5; i++) {
    ell(c, 302 + (i % 2 ? 16 : -16), 352 + i * 15, 26 - i * 2, 7, '#5d6a72');
  }
  const redLamp = (x, y, lit) => {
    line(c, x, y, x, y - 34, '#1c2430', 4);
    if (lit) circ(c, x, y - 40, 14, 'rgba(255,90,70,0.3)');
    circ(c, x, y - 40, 6.5, lit ? '#ff6a55' : '#6e4a4a');
  };
  redLamp(238, 392, !L('lamp', false, true));
  redLamp(366, 392, true);

  sign(c, 128, 372, 128, L('sign', 'OBSERVATORY HILL', 'HILL'), '#274b4b', '#f6efdd', 13);
  line(c, 192, 396, 192, 414, '#5b4030', 5);
  // Telescope on a tripod for visitors; its tube colour lies.
  line(c, 470, 398, 452, 362, '#2c3540', 4);
  line(c, 470, 398, 488, 362, '#2c3540', 4);
  c.save();
  c.translate(470, 358);
  c.rotate(-0.6);
  rr(c, -6, -44, 13, 52, 5);
  c.fillStyle = L('tripod', '#2f6f8f', '#e8b13c');
  c.fill();
  c.restore();
  if (L('cat', false, true)) cat(c, 352, 340, 0.95, '#101318', 'walk');
  else cat(c, 262, 340, 0.95, '#101318', 'sit');
  // A parked bicycle by the pines.
  c.strokeStyle = '#141a26';
  c.lineWidth = 3.2;
  for (const wx of [126, 172]) { c.beginPath(); c.arc(wx, 398, 15, 0, Math.PI * 2); c.stroke(); }
  line(c, 126, 398, 146, 374, L('bike', '#c94a3a', '#4d7c4a'), 4);
  line(c, 146, 374, 166, 376, L('bike', '#c94a3a', '#4d7c4a'), 4);
  line(c, 166, 376, 172, 398, L('bike', '#c94a3a', '#4d7c4a'), 4);
  grain(c, 41);
}

function plantPot(c, x, y, s, leaf, pot = '#b56a45') {
  poly(c, [[x - 16 * s, y], [x + 16 * s, y], [x + 11 * s, y + 24 * s], [x - 11 * s, y + 24 * s]], pot);
  rect(c, x - 18 * s, y - 6 * s, 36 * s, 8 * s, pot);
  for (let i = -2; i <= 2; i++) {
    ell(c, x + i * 10 * s, y - 18 * s - (2 - Math.abs(i)) * 8 * s, 9 * s, 15 * s, leaf);
  }
}

function paintGreenhouse(c, env) {
  const L = lier(env);
  sky(c, '#bfe0ea', '#eef3da', 260);
  sun(c, 548, 52, 23);
  cloud(c, 110, 44, 0.8);
  rect(c, 0, 336, PW, PH - 336, '#7fae62');
  tree(c, 44, 340, 1.25, '#4d7c4a');
  tree(c, 566, 344, 1.1, '#5d8a52');

  // Glasshouse frame.
  const gx = 118, gy = 150, gw = 368, gh = 196;
  rect(c, gx, gy, gw, gh, 'rgba(190,225,232,0.55)');
  poly(c, [[gx - 8, gy], [302, 74], [gx + gw + 8, gy]], 'rgba(190,225,232,0.65)');
  // Inside: benches of green behind the glass.
  rect(c, gx + 14, 292, gw - 28, 12, '#7a5a40');
  for (let i = 0; i < 6; i++) {
    const px = gx + 44 + i * 58;
    ell(c, px, 272, 26, 24, i % 2 ? '#4d8a52' : '#3d7c4a');
    ell(c, px + 12, 256, 17, 17, '#5d9b62');
  }
  // A tall palm inside, centre; its fronds change count in the copy.
  line(c, 302, 292, 302, 196, '#6e5238', 7);
  const fronds = L('fronds', 6, 4);
  c.strokeStyle = '#3d7c4a';
  c.lineWidth = 6;
  c.lineCap = 'round';
  for (let i = 0; i < fronds; i++) {
    const a = Math.PI * (0.08 + i * (0.84 / Math.max(1, fronds - 1)));
    c.beginPath();
    c.moveTo(302, 196);
    c.quadraticCurveTo(302 + Math.cos(a) * 52, 196 - Math.sin(a) * 52 - 14,
      302 + Math.cos(a) * 86, 196 - Math.sin(a) * 40 + 22);
    c.stroke();
  }
  // Frame bars and roof vents.
  c.strokeStyle = '#37573d';
  c.lineWidth = 5;
  c.strokeRect(gx, gy, gw, gh);
  c.beginPath();
  c.moveTo(gx - 8, gy); c.lineTo(302, 74); c.lineTo(gx + gw + 8, gy);
  c.stroke();
  c.lineWidth = 3;
  for (let i = 1; i < 6; i++) line(c, gx + i * gw / 6, gy, gx + i * gw / 6, gy + gh, '#37573d', 3);
  line(c, gx, gy + 66, gx + gw, gy + 66, '#37573d', 3);
  line(c, gx, gy + 132, gx + gw, gy + 132, '#37573d', 3);
  // Roof vent, open in one printing, shut in the other.
  if (L('vent', false, true)) {
    poly(c, [[356, 108], [404, 130], [396, 148], [350, 124]], 'rgba(220,240,245,0.9)');
    line(c, 356, 108, 404, 130, '#37573d', 4);
  } else {
    poly(c, [[350, 124], [396, 148], [388, 162], [344, 138]], 'rgba(190,225,232,0.7)');
    line(c, 350, 124, 396, 148, '#37573d', 3);
  }
  // Door, ajar or shut.
  rect(c, 278, 262, 48, 84, L('door', '#37573d', '#2f6f8f'));
  rect(c, 286, 272, 32, 40, 'rgba(220,240,245,0.85)');
  circ(c, 318, 312, 3.4, '#e8c96a');

  // Hanging baskets along the eaves; one is missing in the copy.
  const baskets = L('baskets', 4, 3);
  for (let i = 0; i < baskets; i++) {
    const bx = 158 + i * 96;
    line(c, bx, 150, bx, 172, '#37573d', 2.4);
    poly(c, [[bx - 20, 172], [bx + 20, 172], [bx + 12, 192], [bx - 12, 192]], '#8a5a40');
    ell(c, bx, 168, 22, 12, '#4d8a52');
    circ(c, bx - 10, 164, 5, '#d96a7a');
    circ(c, bx + 8, 162, 5, '#e8b13c');
  }
  // The sign hangs in front of the baskets, readable at thumbnail size.
  sign(c, 216, 196, 172, L('sign', 'ORCHID HOUSE', 'HOUSE'), '#37573d', '#f6efdd', 16);

  // Pots on the path, watering can, hose, thermometer.
  plantPot(c, 150, 362, 1, '#4d8a52');
  plantPot(c, 206, 374, 0.85, L('leaves', '#3d7c4a', '#b57ac9'));
  plantPot(c, 448, 366, 1, '#5d9b62');
  plantPot(c, 502, 378, 0.8, '#4d8a52');
  // Watering can.
  const canCol = L('can', '#c94a3a', '#37573d');
  rr(c, 338, 372, 44, 30, 6);
  c.fillStyle = canCol;
  c.fill();
  line(c, 342, 380, 314, 362, canCol, 7);
  circ(c, 312, 360, 7, canCol);
  c.strokeStyle = canCol;
  c.lineWidth = 5;
  c.beginPath();
  c.arc(360, 370, 16, Math.PI, 0);
  c.stroke();
  // Coiled hose.
  c.strokeStyle = L('hose', '#37573d', '#e8b13c');
  c.lineWidth = 6;
  for (const r of [20, 13]) {
    c.beginPath();
    c.ellipse(96, 392, r, r * 0.55, 0, 0, Math.PI * 2);
    c.stroke();
  }
  // Thermometer on the frame; the mercury lies.
  rr(c, 496, 196, 14, 62, 7);
  c.fillStyle = '#f6efdd';
  c.fill();
  const merc = L('thermo', 34, 14);
  rect(c, 500, 258 - merc, 6, merc, '#c94a3a');
  circ(c, 503, 256, 7, '#c94a3a');
  // Butterfly, same wander both panels.
  const bx = 420 + Math.sin(env.t * 0.9) * 34, by = 120 + Math.cos(env.t * 1.7) * 14;
  const flap = Math.abs(Math.sin(env.t * 14)) * 0.7 + 0.3;
  ell(c, bx - 8 * flap, by, 9 * flap, 6, '#b57ac9');
  ell(c, bx + 8 * flap, by, 9 * flap, 6, '#b57ac9');
  ell(c, bx, by, 2.6, 7, '#33254d');

  if (L('cat', false, true)) cat(c, 392, 404, 0.95, '#20242b', 'walk');
  else cat(c, 268, 404, 0.95, '#20242b', 'sit');
  flowers(c, 43, 356, 416, 36, ['#d96a7a', '#e8b13c', '#f6efdd']);
  grain(c, 47);
}

export const observatory = {
  id: 'observatory', name: 'Observatory Hill', mood: 'night', short: 'Observ.',
  paint: paintObservatory,
  diffs: [
    { id: 'scope', x: 340, y: 140, r: 44, msg: 'the telescope swung to another star' },
    { id: 'sign', x: 192, y: 384, r: 44, msg: 'the hill sign lost a word' },
    { id: 'cat', x: 308, y: 318, r: 44, msg: 'the cat crossed the steps' },
    { id: 'stars', x: 478, y: 80, r: 44, msg: 'a star left the constellation' },
    { id: 'window', x: 286, y: 280, r: 32, msg: 'an observatory window went dark' },
    { id: 'vane', x: 302, y: 98, r: 30, msg: 'the weather vane turned around' },
    { id: 'lamp', x: 238, y: 354, r: 30, msg: "an astronomer's lamp went out" },
    { id: 'tripod', x: 478, y: 340, r: 34, msg: 'the visitor telescope changed colour' },
    { id: 'bike', x: 150, y: 386, r: 34, msg: 'the bicycle changed colour' },
    { id: 'dome', x: 252, y: 168, r: 40, msg: 'the dome changed colour' },
  ],
};

export const greenhouse = {
  id: 'greenhouse', name: 'Greenhouse', mood: 'noon', short: 'Glassh.',
  paint: paintGreenhouse,
  diffs: [
    { id: 'sign', x: 302, y: 212, r: 46, msg: 'the orchid house sign lost a word' },
    { id: 'door', x: 302, y: 304, r: 40, msg: 'the greenhouse door changed colour' },
    { id: 'cat', x: 330, y: 382, r: 44, msg: 'the cat moved along the path' },
    { id: 'fronds', x: 302, y: 168, r: 48, msg: 'the palm lost two fronds' },
    { id: 'baskets', x: 302, y: 178, r: 52, msg: 'a hanging basket went missing' },
    { id: 'vent', x: 374, y: 132, r: 34, msg: 'the roof vent opened' },
    { id: 'can', x: 352, y: 382, r: 36, msg: 'the watering can changed colour' },
    { id: 'leaves', x: 206, y: 352, r: 32, msg: 'a plant turned purple' },
    { id: 'thermo', x: 503, y: 228, r: 30, msg: 'the thermometer dropped twenty degrees' },
    { id: 'hose', x: 96, y: 392, r: 30, msg: 'the hose changed colour' },
  ],
};
