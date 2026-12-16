// scenes-bakery-garden.js — postcards 4 and 5: the bakery before opening
// (lamps still on, bread already in the window) and a garden party laid
// out and waiting for its guests.

import {
  PW, PH, lier, sky, sun, cloud, house, tree, lamp, cat, sign, bunting,
  steam, flowers, fence, rect, circ, ell, poly, line, rr, grain,
} from './paint.js';

function loaf(c, x, y, s, col = '#d9a45a') {
  ell(c, x, y, 20 * s, 11 * s, col);
  line(c, x - 10 * s, y - 7 * s, x - 4 * s, y - 2 * s, '#b97f3a', 2.4 * s);
  line(c, x - 1 * s, y - 9 * s, x + 5 * s, y - 3 * s, '#b97f3a', 2.4 * s);
  line(c, x + 8 * s, y - 7 * s, x + 13 * s, y - 2 * s, '#b97f3a', 2.4 * s);
}

function paintBakery(c, env) {
  const L = lier(env);
  sky(c, '#7a86b8', '#f2c99a', 280);
  sun(c, 70, 210, 22, '#f7c948', 'rgba(247,201,72,0.3)');
  cloud(c, 470, 48, 0.8, 'rgba(240,225,215,0.9)');
  house(c, 8, 150, 96, 150, '#9a7a72', '#4a3a52', { cols: 2, rows: 2, lit: (i, j) => i === 1 && j === 0 });
  house(c, 500, 142, 96, 158, '#8a6f7e', '#42324a', {
    cols: 2, rows: 2, lit: (i, j) => L('window', true, false) && i === 0 && j === 0 || (i === 1 && j === 1),
  });

  // The bakery itself: cream front, big window, striped awning.
  rect(c, 128, 108, 348, 192, '#f0dfc2');
  poly(c, [[118, 110], [302, 52], [486, 110]], '#7a4a3a');
  rect(c, 416, 58, 26, 40, '#a9714f');
  steam(c, 429, 52, env.t, 4, 1);
  sign(c, 162, 122, 280, L('sign', 'MILLER & SON · BAKERY', 'MILLER · BAKERY'), '#5f3a2a', '#f6efdd', 19);
  for (let i = 0; i < 9; i++) {
    poly(c, [[140 + i * 36, 162], [176 + i * 36, 162], [182 + i * 36, 186], [134 + i * 36, 186]],
      i % 2 ? '#f6efdd' : L('awning', '#b5452f', '#37505e'));
  }
  // Window with shelves of bread, warm inside.
  rect(c, 148, 192, 220, 96, '#8a5a38');
  rect(c, 154, 198, 208, 84, L('glow', '#ffd97a', '#c9d4d9'));
  rect(c, 154, 238, 208, 6, '#8a5a38');
  loaf(c, 190, 228, 1);
  loaf(c, 246, 228, 1, '#c98d45');
  loaf(c, 302, 228, 1);
  const rolls = L('rolls', 5, 4);
  for (let i = 0; i < rolls; i++) circ(c, 182 + i * 40, 266, 13, '#e0aa5e');
  // The cat asleep in the window corner — or sitting up in the copy.
  if (L('cat', false, true)) cat(c, 338, 282, 0.8, '#20242b', 'sit');
  else { ell(c, 334, 274, 22, 10, '#20242b'); circ(c, 352, 268, 9, '#20242b'); }
  // Door with its little hanging sign.
  rr(c, 392, 196, 62, 104, 6);
  c.fillStyle = '#37505e';
  c.fill();
  rect(c, 402, 208, 42, 44, '#ffd97a');
  circ(c, 444, 256, 3.5, '#e8c96a');
  sign(c, 398, 262, 50, L('door', 'OPEN', 'SHUT'), '#f6efdd', '#5f3a2a', 13);
  // Hanging pretzel sign on a bracket.
  line(c, 128, 150, 92, 150, '#2c3540', 4);
  line(c, 92, 150, 92, 168, '#2c3540', 3);
  c.strokeStyle = L('pretzel', '#b97f3a', '#7a4a8a');
  c.lineWidth = 7;
  c.beginPath();
  c.ellipse(92, 188, 17, 14, 0, 0, Math.PI * 2);
  c.stroke();
  line(c, 80, 180, 104, 198, L('pretzel', '#b97f3a', '#7a4a8a'), 6);
  line(c, 104, 180, 80, 198, L('pretzel', '#b97f3a', '#7a4a8a'), 6);

  // Pavement, lamp, bicycle, crates of flour.
  rect(c, 0, 300, PW, PH - 300, '#8d7d6b');
  rect(c, 0, 300, PW, 10, '#6e6053');
  lamp(c, 66, 348, true, 1.05);
  const bike = (x, y) => {
    c.strokeStyle = '#2c3540';
    c.lineWidth = 3.4;
    for (const wx of [x - 30, x + 30]) { c.beginPath(); c.arc(wx, y, 17, 0, Math.PI * 2); c.stroke(); }
    line(c, x - 30, y, x - 4, y - 26, '#7a3b2e', 4);
    line(c, x - 4, y - 26, x + 24, y - 24, '#7a3b2e', 4);
    line(c, x + 24, y - 24, x + 30, y, '#7a3b2e', 4);
    line(c, x - 4, y - 26, x + 2, y, '#7a3b2e', 4);
    line(c, x + 2, y, x - 30, y, '#7a3b2e', 4);
    line(c, x - 12, y - 30, x + 4, y - 30, '#2c3540', 5);
  };
  bike(520, 356);
  // Basket on the bicycle, full of flowers or empty in the copy.
  poly(c, [[532, 322], [562, 322], [556, 344], [538, 344]], '#a97a4f');
  if (!L('basket', false, true)) {
    circ(c, 540, 318, 7, '#d96a7a');
    circ(c, 552, 314, 7, '#e8b13c');
    circ(c, 547, 322, 6, '#f6efdd');
  }
  rect(c, 150, 330, 52, 40, '#e8e2d2');
  text2(c, 'FLOUR', 176, 352, 13, '#7a6a55');
  rect(c, 208, 342, 44, 30, '#d9d2c2');
  grain(c, 19);
}

function text2(c, str, x, y, size, fill) {
  c.fillStyle = fill;
  c.font = `700 ${size}px Georgia, serif`;
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.fillText(str, x, y);
}

function paintGarden(c, env) {
  const L = lier(env);
  sky(c, '#a8d4e6', '#eaf3da', 240);
  sun(c, 76, 58, 25);
  cloud(c, 300, 46, 0.85);
  cloud(c, 500, 70, 0.65);
  rect(c, 0, 208, PW, PH - 208, '#7fae62');
  rect(c, 0, 208, PW, 26, '#93bd74');
  fence(c, 0, 196, PW, '#e8e2d2', 40);
  tree(c, 84, 268, 1.5, '#4d7c4a');
  tree(c, 536, 262, 1.3, '#5d8a52');
  // Apples in the left tree; the copy has picked some.
  const apples = L('apples', 7, 4);
  const spots = [[58, 196], [96, 182], [118, 214], [72, 228], [104, 240], [48, 240], [88, 210]];
  for (let i = 0; i < apples; i++) circ(c, spots[i][0], spots[i][1], 6, '#c94a3a');

  bunting(c, 84, 176, 302, 132, ['#b5452f', '#e8b13c', '#2f6f8f', '#d96a7a'], 9, 36);
  bunting(c, 302, 132, 536, 172, ['#2f6f8f', '#4d7c4a', '#e8b13c', '#b5452f'], 9, 36);
  sign(c, 212, 96, 180, L('sign', 'GARDEN PARTY', 'PARTY'), '#37573d', '#f6efdd', 17);

  // Parasol over the long table.
  line(c, 302, 372, 302, 206, '#5f4630', 5);
  poly(c, [[196, 214], [302, 162], [408, 214]], L('parasol', '#d96a7a', '#e8b13c'));
  for (let i = 0; i < 5; i++) line(c, 302, 162, 214 + i * 44, 214, 'rgba(0,0,0,0.16)', 2);
  // Table with cloth, cake, lemonade, plates.
  poly(c, [[176, 308], [428, 308], [448, 372], [156, 372]], '#f6efdd');
  rect(c, 176, 300, 252, 12, '#e8dcc2');
  poly(c, [[164, 356], [440, 356], [448, 372], [156, 372]], L('cloth', '#d96a7a', '#2f6f8f'));
  // Cake: three tiers, cherries on top.
  rect(c, 262, 282, 80, 20, '#f2d7e0');
  rect(c, 272, 264, 60, 19, '#f7e6ec');
  rect(c, 282, 248, 40, 17, '#fdf3f6');
  const cherries = L('cherries', 5, 3);
  for (let i = 0; i < cherries; i++) circ(c, 288 + i * 8, 244, 4.5, '#b52a3a');
  // Lemonade jug and glasses.
  poly(c, [[356, 300], [362, 268], [388, 268], [394, 300]], 'rgba(200,230,240,0.85)');
  poly(c, [[358, 300], [363, 278], [387, 278], [392, 300]], L('lemonade', '#f2d24a', '#d96a7a'));
  circ(c, 375, 262, 8, '#f7e26a');
  for (const gx of [206, 238, 404]) {
    poly(c, [[gx, 300], [gx + 3, 282], [gx + 15, 282], [gx + 18, 300]], 'rgba(200,230,240,0.8)');
    rect(c, gx + 3, 290, 12, 9, '#f2d24a');
  }
  for (const px of [196, 252, 352, 408]) ell(c, px, 318, 17, 6, '#d9d2c2');

  // Chairs either side; one has fallen over in the copy.
  const chair = (x, y, col) => {
    rect(c, x, y - 44, 8, 46, col);
    rect(c, x, y - 44, 34, 7, col);
    rect(c, x, y - 8, 38, 7, col);
    rect(c, x + 30, y - 8, 7, 30, col);
    rect(c, x + 2, y - 1, 7, 24, col);
  };
  chair(128, 372, '#7a5a40');
  if (L('chair', false, true)) {
    poly(c, [[452, 392], [500, 392], [492, 362], [460, 362]], '#7a5a40');
    line(c, 458, 392, 446, 368, '#7a5a40', 7);
    line(c, 494, 392, 506, 368, '#7a5a40', 7);
  } else chair(452, 372, '#7a5a40');

  // Balloons tied to the right tree.
  const balloons = L('balloons', 4, 3);
  const bcols = ['#c94a3a', '#2f6f8f', '#e8b13c', '#7a4a8a'];
  for (let i = 0; i < balloons; i++) {
    const bx = 486 + i * 26, by = 150 + (i % 2) * 22 + Math.sin(env.t * 1.3 + i) * 3;
    line(c, 522, 238, bx, by + 20, 'rgba(60,60,70,0.5)', 1.6);
    ell(c, bx, by, 15, 19, bcols[i]);
    circ(c, bx - 5, by - 7, 4, 'rgba(255,255,255,0.45)');
  }
  // Croquet hoops and a ball on the lawn.
  c.strokeStyle = '#f6efdd';
  c.lineWidth = 4;
  for (const hx of [96, 500]) {
    c.beginPath();
    c.arc(hx, 398, 17, Math.PI, 0);
    c.stroke();
  }
  circ(c, L('ball', 140, 452), 404, 9, '#c94a3a');
  line(c, L('ball', 140, 452) - 8, 400, L('ball', 140, 452) + 8, 408, '#f6efdd', 3);

  if (L('cat', false, true)) cat(c, 302, 316, 0.85, '#20242b', 'sit');
  else cat(c, 232, 404, 0.95, '#20242b', 'walk');
  flowers(c, 37, 330, 414, 42, ['#d96a7a', '#e8b13c', '#f6efdd', '#b57ac9']);
  grain(c, 29);
}

export const bakery = {
  id: 'bakery', name: 'Bakery', mood: 'before opening', short: 'Bakery',
  paint: paintBakery,
  diffs: [
    { id: 'sign', x: 302, y: 138, r: 48, msg: 'the bakery sign lost a name' },
    { id: 'awning', x: 302, y: 176, r: 46, msg: 'the awning changed colour' },
    { id: 'cat', x: 340, y: 262, r: 34, msg: 'the cat woke up in the window' },
    { id: 'door', x: 423, y: 274, r: 30, msg: 'the door sign flipped to shut' },
    { id: 'glow', x: 220, y: 240, r: 44, msg: 'the window light went cold' },
    { id: 'rolls', x: 262, y: 266, r: 40, msg: 'a roll went missing from the shelf' },
    { id: 'pretzel', x: 92, y: 188, r: 30, msg: 'the pretzel sign changed colour' },
    { id: 'window', x: 528, y: 172, r: 28, msg: 'a neighbour window went dark' },
    { id: 'basket', x: 547, y: 326, r: 30, msg: 'the bicycle basket lost its flowers' },
  ],
};

export const garden = {
  id: 'garden', name: 'Garden Party', mood: 'afternoon', short: 'Garden',
  paint: paintGarden,
  diffs: [
    { id: 'parasol', x: 302, y: 192, r: 50, msg: 'the parasol changed colour' },
    { id: 'sign', x: 302, y: 112, r: 44, msg: 'the party sign lost a word' },
    { id: 'balloons', x: 524, y: 162, r: 42, msg: 'a balloon drifted away' },
    { id: 'cat', x: 268, y: 366, r: 44, msg: 'the cat climbed onto the table' },
    { id: 'chair', x: 472, y: 360, r: 40, msg: 'a chair fell over' },
    { id: 'apples', x: 84, y: 212, r: 42, msg: 'someone picked the apples' },
    { id: 'cherries', x: 302, y: 252, r: 32, msg: 'cherries went missing from the cake' },
    { id: 'lemonade', x: 375, y: 288, r: 30, msg: 'the lemonade turned pink' },
    { id: 'ball', x: 296, y: 404, r: 44, msg: 'the croquet ball rolled across the lawn' },
    { id: 'cloth', x: 302, y: 362, r: 40, msg: 'the tablecloth trim changed colour' },
  ],
};
