// scenes-clockshop-oasis.js — postcards 10 and 15: the clockmaker's shop,
// every wall ticking at once, and an oasis rest at the end of the day.

import {
  PW, PH, lier, sky, sun, stars, cloud, hill, cat, sign,
  clockFace, steam, rect, circ, ell, poly, line, rr, grain,
} from './paint.js';

function gear(c, x, y, r, col, teeth = 8, rot = 0) {
  c.fillStyle = col;
  for (let i = 0; i < teeth; i++) {
    const a = rot + i * Math.PI * 2 / teeth;
    c.save();
    c.translate(x, y);
    c.rotate(a);
    c.fillRect(r - 4, -4, 9, 8);
    c.restore();
  }
  circ(c, x, y, r, col);
  circ(c, x, y, r * 0.38, '#3a2c33');
}

function paintClockshop(c, env) {
  const L = lier(env);
  rect(c, 0, 0, PW, PH, '#4a3a42');
  rect(c, 0, 336, PW, PH - 336, '#5f4630');
  for (let i = 0; i < 9; i++) line(c, i * 76, 336, i * 76 - 26, PH, 'rgba(0,0,0,0.22)', 3);
  sign(c, 182, 22, 240, L('sign', 'CLOCKS MENDED HERE', 'CLOCKS HERE'), '#274b4b', '#f6efdd', 17);

  // Wall of clocks, none quite agreeing.
  clockFace(c, 76, 104, 38, 10, L('clockA', 8, 38));
  clockFace(c, 168, 88, 28, 4, 20, '#efe4cc', '#5f4630');
  clockFace(c, 452, 92, 32, 7, 45);
  clockFace(c, 540, 116, 26, 2, 10, '#efe4cc', '#5f4630');
  clockFace(c, 262, 96, 24, 12, 0);
  clockFace(c, 348, 88, 26, 6, 30, '#efe4cc', '#5f4630');
  // Cuckoo clock; the bird is out in one printing only.
  poly(c, [[96, 196], [140, 160], [184, 196]], '#5f4630');
  rect(c, 106, 196, 68, 64, '#7a5a40');
  clockFace(c, 140, 228, 21, 3, 0);
  rect(c, 128, 176, 24, 20, '#3a2c33');
  if (L('cuckoo', false, true)) {
    ell(c, 140, 186, 9, 7, '#d96a7a');
    circ(c, 149, 180, 5.5, '#d96a7a');
    poly(c, [[154, 180], [162, 182], [154, 185]], '#e8b13c');
  }
  line(c, 124, 260, 124, 292, '#c9a24a', 3);
  line(c, 156, 260, 156, 292, '#c9a24a', 3);
  poly(c, [[116, 292], [132, 292], [124, 308]], '#8a6a3a');
  poly(c, [[148, 292], [164, 292], [156, 308]], '#8a6a3a');

  // Grandfather clock with a swinging pendulum, same swing both panels.
  rect(c, 486, 150, 72, 196, '#5f4030');
  poly(c, [[480, 152], [522, 118], [564, 152]], '#4a3428');
  clockFace(c, 522, 186, 27, 11, 58, '#f6efdd', '#4a3428');
  rect(c, 500, 226, 44, 104, 'rgba(220,230,235,0.28)');
  const swing = Math.sin(env.t * 2.4) * 13;
  line(c, 522, 232, 522 + swing, 306, '#c9a24a', 4);
  circ(c, 522 + swing, 312, 12, L('pendulum', '#c9a24a', '#b8c4cc'));
  rect(c, 486, 330, 72, 16, '#4a3428');

  // Workbench with gears, tools, a lamp, and an open clock.
  rect(c, 196, 306, 252, 14, '#7a5a40');
  rect(c, 212, 320, 12, 58, '#5f4630');
  rect(c, 420, 320, 12, 58, '#5f4630');
  gear(c, 252, 278, 24, '#c9a24a', 9, env.t * 0.4);
  gear(c, 300, 288, 17, L('gear', '#b8c4cc', '#c94a3a'), 8, -env.t * 0.55);
  gear(c, 338, 274, 13, '#a98a4a', 7, env.t * 0.7);
  // Desk lamp with a green shade.
  line(c, 408, 306, 392, 262, '#2c3540', 5);
  poly(c, [[368, 262], [416, 262], [404, 240], [380, 240]], L('shade', '#2e6b4f', '#e8b13c'));
  circ(c, 392, 268, 24, 'rgba(255,214,120,0.2)');
  // Magnifier and screwdrivers.
  c.strokeStyle = '#2c3540';
  c.lineWidth = 4;
  c.beginPath();
  c.arc(232, 330, 15, 0, Math.PI * 2);
  c.stroke();
  circ(c, 232, 330, 13, 'rgba(200,230,240,0.35)');
  line(c, 243, 341, 262, 358, '#7a3b2e', 6);
  const drivers = L('tools', 3, 2);
  for (let i = 0; i < drivers; i++) {
    line(c, 330 + i * 22, 348, 342 + i * 22, 322, '#b8c4cc', 4);
    line(c, 326 + i * 22, 356, 330 + i * 22, 348, '#c94a3a', 7);
  }
  // Alarm clock for sale, bells and all.
  circ(c, 448, 282, 24, '#f6efdd');
  c.strokeStyle = '#8a3b34';
  c.lineWidth = 5;
  c.beginPath();
  c.arc(448, 282, 24, 0, Math.PI * 2);
  c.stroke();
  ell(c, 428, 256, 11, 7, L('bells', '#c9a24a', '#b8c4cc'));
  ell(c, 468, 256, 11, 7, L('bells', '#c9a24a', '#b8c4cc'));
  line(c, 448, 282, 448, 266, '#2c3540', 3.4);
  line(c, 448, 282, 460, 288, '#2c3540', 3.4);
  // Price tag tied to it.
  line(c, 466, 298, 482, 316, '#d9d2c2', 2);
  rr(c, 470, 314, 34, 22, 3);
  c.fillStyle = '#f6efdd';
  c.fill();
  c.fillStyle = '#5f4630';
  c.font = '700 14px Georgia, serif';
  c.textAlign = 'center';
  c.fillText(L('price', '12', '21'), 487, 326);

  // Window with evening outside.
  rect(c, 24, 232, 56, 76, '#2e3550');
  stars(c, 97, 10, 290);
  line(c, 52, 232, 52, 308, '#5f4630', 5);
  line(c, 24, 270, 80, 270, '#5f4630', 5);
  c.strokeStyle = '#5f4630';
  c.lineWidth = 6;
  c.strokeRect(24, 232, 56, 76);
  // Shelf of pocket watches.
  rect(c, 222, 150, 160, 8, '#5f4630');
  const watches = L('watches', 4, 3);
  for (let i = 0; i < watches; i++) {
    const wx = 248 + i * 40;
    circ(c, wx, 132, 14, '#e8c96a');
    circ(c, wx, 132, 11, '#f6efdd');
    line(c, wx, 132, wx, 124, '#2c3540', 2.4);
    line(c, wx, 132, wx + 6, 136, '#2c3540', 2.4);
    circ(c, wx, 114, 4, '#c9a24a');
  }
  if (L('cat', false, true)) cat(c, 140, 392, 0.95, '#14161c', 'walk');
  else cat(c, 140, 392, 0.95, '#14161c', 'sit');
  grain(c, 67);
}

function palm(c, x, y, s, fronds, lean = 0.12) {
  c.strokeStyle = '#7a5a40';
  c.lineWidth = 9 * s;
  c.lineCap = 'round';
  c.beginPath();
  c.moveTo(x, y);
  c.quadraticCurveTo(x + lean * 60 * s, y - 70 * s, x + lean * 110 * s, y - 128 * s);
  c.stroke();
  const tx = x + lean * 110 * s, ty = y - 128 * s;
  c.strokeStyle = '#3d7c4a';
  c.lineWidth = 6 * s;
  for (let i = 0; i < fronds; i++) {
    const a = Math.PI * (0.04 + i * (0.92 / Math.max(1, fronds - 1)));
    c.beginPath();
    c.moveTo(tx, ty);
    c.quadraticCurveTo(tx + Math.cos(a) * 54 * s, ty - Math.sin(a) * 46 * s - 12 * s,
      tx + Math.cos(a) * 92 * s, ty - Math.sin(a) * 30 * s + 30 * s);
    c.stroke();
  }
  circ(c, tx - 8 * s, ty + 8 * s, 7 * s, '#8a6a3a');
  circ(c, tx + 8 * s, ty + 10 * s, 7 * s, '#8a6a3a');
  return [tx, ty];
}

function paintOasis(c, env) {
  const L = lier(env);
  sky(c, '#3d3a63', '#e88a52', 280);
  stars(c, 103, 60, 130);
  sun(c, 302, 238, 34, '#f7a948', 'rgba(247,169,72,0.35)');
  // Dunes.
  hill(c, 252, 30, '#d9a45a', 19);
  hill(c, 302, 22, '#c98d45', 29);
  rect(c, 0, 330, PW, PH - 330, '#bd8138');
  // The pool.
  ell(c, 302, 368, 168, 40, '#3d7c8a');
  ell(c, 302, 362, 150, 33, '#4d94a4');
  const r = [0.2, 0.45, 0.7, 0.3, 0.6];
  c.strokeStyle = 'rgba(255,220,170,0.65)';
  c.lineWidth = 2.6;
  for (let i = 0; i < 5; i++) {
    const yy = 344 + i * 11;
    const wob = Math.sin(env.t * 1.8 + i * 2) * 6;
    c.beginPath();
    c.moveTo(302 - 60 * r[i] + wob, yy);
    c.lineTo(302 + 60 * r[i] + wob, yy);
    c.stroke();
  }
  palm(c, 128, 348, 1.15, L('fronds', 7, 5), 0.16);
  palm(c, 478, 352, 1.0, 6, -0.14);
  palm(c, 540, 330, 0.75, 6, -0.1);

  // Tent with a striped roof and a lantern.
  poly(c, [[36, 330], [118, 262], [200, 330]], L('tent', '#a85a4a', '#37505e'));
  for (let i = 0; i < 4; i++) {
    poly(c, [[52 + i * 34, 318 - i * 2], [86 + i * 34, 318 - i * 2], [118, 262]], 'rgba(246,239,221,0.35)');
  }
  poly(c, [[96, 330], [118, 292], [140, 330]], '#3a2c33');
  line(c, 118, 262, 118, 238, '#5f4630', 4);
  poly(c, [[118, 238], [144, 244], [118, 252]], L('flag', '#e8b13c', '#c94a3a'));
  const lantern = (x, y, lit) => {
    line(c, x, y - 26, x, y - 12, '#2c3540', 3);
    if (lit) circ(c, x, y, 17, 'rgba(255,190,90,0.32)');
    rr(c, x - 8, y - 12, 16, 24, 4);
    c.fillStyle = lit ? '#ffbe5a' : '#7a6a55';
    c.fill();
    rect(c, x - 10, y - 16, 20, 5, '#2c3540');
  };
  lantern(212, 330, !L('lantern', false, true));
  lantern(404, 338, true);

  // Camel resting by the pool; its saddle blanket lies.
  const camel = (x, y) => {
    ell(c, x, y - 34, 52, 26, '#c9a06a');
    ell(c, x - 16, y - 58, 22, 17, '#c9a06a');
    ell(c, x + 20, y - 56, 19, 15, '#c9a06a');
    poly(c, [[x + 44, y - 44], [x + 66, y - 84], [x + 80, y - 80], [x + 60, y - 34]], '#c9a06a');
    ell(c, x + 82, y - 82, 15, 9, '#c9a06a');
    circ(c, x + 86, y - 86, 2.4, '#2c2c3c');
    poly(c, [[x + 70, y - 90], [x + 74, y - 100], [x + 78, y - 89]], '#b98d55');
    rect(c, x - 40, y - 16, 52, 14, '#b98d55');
    rect(c, x + 18, y - 16, 46, 14, '#b98d55');
    poly(c, [[x - 34, y - 66], [x + 38, y - 66], [x + 30, y - 40], [x - 26, y - 40]],
      L('blanket', '#b5452f', '#2f6f8f'));
    line(c, x - 30, y - 53, x + 34, y - 53, '#e8b13c', 4);
    line(c, x - 52, y - 44, x - 62, y - 12, '#b98d55', 6);
  };
  camel(452, 392);
  // Carpet and cushions on the near bank.
  poly(c, [[120, 404], [268, 404], [288, 420], [100, 420]], L('carpet', '#8a3b4a', '#37573d'));
  rr(c, 150, 386, 36, 18, 7);
  c.fillStyle = '#e8b13c';
  c.fill();
  rr(c, 198, 388, 32, 16, 7);
  c.fillStyle = '#2f6f8f';
  c.fill();
  // Water jug and cups.
  ell(c, 322, 398, 15, 19, '#a85a4a');
  rect(c, 316, 374, 12, 10, '#8a4638');
  circ(c, 352, 406, 7, '#e8e2d2');
  circ(c, 370, 408, 7, '#e8e2d2');
  sign(c, 226, 300, 152, L('sign', 'OASIS REST', 'REST'), '#5f3a2a', '#f6efdd', 16);
  line(c, 302, 330, 302, 344, '#5f4630', 5);
  // Dates fallen under the left palm; fewer in the copy.
  const dates = L('dates', 6, 3);
  for (let i = 0; i < dates; i++) circ(c, 104 + i * 15, 356 + (i % 2) * 8, 5, '#8a4a2a');
  if (L('cat', false, true)) cat(c, 238, 398, 0.9, '#20242b', 'walk');
  else cat(c, 238, 398, 0.9, '#20242b', 'sit');
  grain(c, 73);
}

export const clockshop = {
  id: 'clockshop', name: "Clockmaker's Shop", mood: 'evening', short: 'Clocks',
  paint: paintClockshop,
  diffs: [
    { id: 'sign', x: 302, y: 38, r: 48, msg: 'the shop sign lost a word' },
    { id: 'clockA', x: 76, y: 104, r: 44, msg: 'a wall clock jumped half an hour' },
    { id: 'cuckoo', x: 140, y: 196, r: 40, msg: 'the cuckoo popped out' },
    { id: 'pendulum', x: 522, y: 286, r: 42, msg: 'the pendulum bob changed colour' },
    { id: 'cat', x: 140, y: 368, r: 36, msg: 'the cat set off across the shop' },
    { id: 'shade', x: 392, y: 254, r: 34, msg: 'the desk lamp changed colour' },
    { id: 'gear', x: 300, y: 288, r: 30, msg: 'a gear on the bench changed colour' },
    { id: 'bells', x: 448, y: 264, r: 36, msg: "the alarm clock's bells changed colour" },
    { id: 'watches', x: 302, y: 132, r: 46, msg: 'a pocket watch left the shelf' },
    { id: 'price', x: 487, y: 326, r: 28, msg: 'the price tag changed' },
    { id: 'tools', x: 352, y: 338, r: 34, msg: 'a screwdriver went missing' },
  ],
};

export const oasis = {
  id: 'oasis', name: 'Oasis Rest', mood: 'dusk', short: 'Oasis',
  paint: paintOasis,
  diffs: [
    { id: 'tent', x: 118, y: 300, r: 50, msg: 'the tent changed colour' },
    { id: 'blanket', x: 454, y: 340, r: 44, msg: "the camel's blanket changed colour" },
    { id: 'sign', x: 302, y: 314, r: 46, msg: 'the oasis sign lost a word' },
    { id: 'cat', x: 238, y: 376, r: 36, msg: 'the cat set off across the carpet' },
    { id: 'fronds', x: 150, y: 212, r: 52, msg: 'the palm lost two fronds' },
    { id: 'lantern', x: 212, y: 330, r: 32, msg: 'a lantern went out' },
    { id: 'carpet', x: 194, y: 408, r: 46, msg: 'the carpet changed colour' },
    { id: 'flag', x: 130, y: 246, r: 28, msg: 'the tent flag changed colour' },
    { id: 'dates', x: 140, y: 360, r: 36, msg: 'someone ate the fallen dates' },
  ],
};
