// scenes-harbour-market.js — postcards 2 and 3: the harbour at dusk and
// the market in the morning, all masts, crates, awnings and small print.

import {
  PW, PH, lier, sky, sun, cloud, house, lamp, cat, person, sign,
  clockFace, bunting, water, boat, gull, steam, rect, circ, ell, poly,
  line, rr, grain, rng,
} from './paint.js';

function paintHarbour(c, env) {
  const L = lier(env);
  sky(c, '#5a4a7a', '#e88a52', 270);
  sun(c, 452, 216, 30, '#f7a948', 'rgba(247,169,72,0.35)');
  cloud(c, 130, 62, 0.9, 'rgba(90,66,110,0.8)');
  cloud(c, 330, 42, 0.65, 'rgba(90,66,110,0.75)');
  gull(c, 210 + Math.sin(env.t * 0.5) * 20, 104, 1.1, env.t, 1);
  gull(c, 520 + Math.cos(env.t * 0.42) * 16, 130, 0.9, env.t, 3);
  gull(c, 96, 150 + Math.sin(env.t * 0.8) * 5, 0.75, env.t, 5);

  // Harbour office and warehouses along the quay.
  house(c, 14, 168, 104, 104, '#8a6a72', '#4a3a52', {
    cols: 2, rows: 2, lit: (i, j) => (i === 0 && j === 0) || (L('window', false, true) && i === 1 && j === 1),
  });
  sign(c, 8, 140, 150, L('sign', 'HARBOUR OFFICE', 'OFFICE'), '#33254d', '#f6efdd', 14);
  house(c, 128, 190, 92, 82, '#7a5f6e', '#42324a', { cols: 2, rows: 1, lit: () => true, door: false });
  // Crane over the quay; its crate hangs lower in the copy.
  line(c, 262, 272, 262, 96, '#33283f', 7);
  line(c, 262, 96, 420, 118, '#33283f', 6);
  line(c, 262, 130, 380, 112, '#33283f', 3);
  const crateY = L('crate', 168, 196);
  line(c, 392, 114, 392, crateY, '#33283f', 3);
  rect(c, 368, crateY, 48, 38, '#a97a4f');
  line(c, 368, crateY, 416, crateY + 38, '#7a5a38', 3);
  line(c, 416, crateY, 368, crateY + 38, '#7a5a38', 3);

  water(c, 272, '#7a5a72', '#2e3a5c', 23, 'rgba(255,190,130,0.55)');
  // Sun path on the water.
  const r = rng(41);
  c.fillStyle = 'rgba(247,169,72,0.5)';
  for (let i = 0; i < 22; i++) {
    const y = 282 + r() * 120;
    c.fillRect(452 - 14 - r() * 30, y, 18 + r() * 44, 3);
  }

  // Quay edge, bollards, crates, rope.
  rect(c, 0, 264, 330, 16, '#5d4a55');
  for (const bx of [40, 140, 240]) {
    rr(c, bx, 248, 14, 20, 4);
    c.fillStyle = '#2c2c3c';
    c.fill();
  }
  rect(c, 168, 228, 44, 36, '#a97a4f');
  rect(c, 176, 200, 36, 30, '#b98a58');
  line(c, 168, 228, 212, 264, '#7a5a38', 3);
  c.strokeStyle = L('rope', '#c9a86a', '#7a9bb5');
  c.lineWidth = 5;
  c.beginPath();
  c.ellipse(96, 256, 19, 7, 0, 0, Math.PI * 2);
  c.stroke();
  c.beginPath();
  c.ellipse(96, 252, 13, 5, 0, 0, Math.PI * 2);
  c.stroke();

  // Boats: a fishing boat left, a sailboat right.
  boat(c, 120, 322, 1.05, L('hull', '#2f6f8f', '#b5452f'), '#e8e2d2');
  line(c, 84, 316, 84, 262, '#4a3428', 3);
  poly(c, [[84, 262], [106, 268], [84, 276]], L('flag', '#e8b13c', '#4d7c4a'));
  boat(c, 478, 330, 1.1, '#4a3a52', null, L('sail', '#f2ead8', '#d96a7a'));
  boat(c, 330, 368, 0.8, '#6e4a3a', '#8a6a4a');

  // Buoys bobbing in a row; one is missing in the copy.
  const buoys = L('buoys', 4, 3);
  for (let i = 0; i < buoys; i++) {
    const bx = 240 + i * 62, by = 396 + Math.sin(env.t * 1.6 + i * 1.7) * 3;
    poly(c, [[bx - 11, by], [bx + 11, by], [bx + 6, by - 18], [bx - 6, by - 18]], '#c94a3a');
    rect(c, bx - 8, by - 12, 16, 5, '#f6efdd');
  }

  lamp(c, 306, 272, !L('lamp', false, true), 0.9);
  if (L('cat', false, true)) cat(c, 190, 200, 0.9, '#14161c', 'walk');
  else cat(c, 192, 200, 0.9, '#14161c', 'sit');
  person(c, 52, 264, 0.85, '#37505e', '#e8b13c');
  grain(c, 9);
}

function stall(c, x, y, awningA, awningB, goods) {
  rect(c, x, y + 58, 150, 54, '#7a5a40');
  rect(c, x - 4, y + 50, 158, 12, '#5f4630');
  line(c, x + 6, y + 58, x + 6, y - 6, '#5f4630', 5);
  line(c, x + 144, y + 58, x + 144, y - 6, '#5f4630', 5);
  for (let i = 0; i < 6; i++) {
    poly(c, [[x - 8 + i * 28, y - 34], [x + 20 + i * 28, y - 34], [x + 26 + i * 28, y - 2], [x - 2 + i * 28, y - 2]],
      i % 2 ? awningB : awningA);
  }
  goods(c, x, y);
}

function crates(c, x, y, colors) {
  colors.forEach((col, i) => {
    const cx = x + 10 + i * 46;
    rect(c, cx, y + 22, 42, 28, '#a97a4f');
    for (let k = 0; k < 5; k++) circ(c, cx + 8 + (k % 3) * 13, y + 20 - Math.floor(k / 3) * 9, 7, col);
  });
}

function paintMarket(c, env) {
  const L = lier(env);
  sky(c, '#a8d4e6', '#f7ecd2', 300);
  sun(c, 540, 56, 24);
  cloud(c, 120, 48, 0.85);
  cloud(c, 360, 36, 0.6);
  // Town hall clock behind the stalls.
  rect(c, 268, 84, 68, 150, '#d9c39a');
  poly(c, [[260, 86], [302, 40], [344, 86]], '#8a4f3d');
  clockFace(c, 302, 118, 22, 9, L('clock', 5, 35));
  house(c, 16, 150, 110, 96, '#e3b48a', '#8a4f3d', { cols: 2, rows: 1, lit: () => false });
  house(c, 478, 146, 112, 100, '#cfa27e', '#6e5a44', { cols: 2, rows: 1, lit: () => false });
  rect(c, 0, 246, PW, PH - 246, '#cdbb96');
  // Cobble hints.
  const r = rng(53);
  c.strokeStyle = 'rgba(120,100,70,0.35)';
  c.lineWidth = 2;
  for (let i = 0; i < 40; i++) {
    const x = r() * PW, y = 330 + r() * 80;
    c.beginPath();
    c.ellipse(x, y, 16 + r() * 14, 5, 0, 0, Math.PI * 2);
    c.stroke();
  }
  bunting(c, 30, 128, 302, 96, ['#b5452f', '#e8b13c', '#2f6f8f', '#4d7c4a'], 9, 34);
  bunting(c, 302, 96, 574, 128,
    ['#2f6f8f', L('banner', '#d96a7a', '#37473d'), '#e8b13c', '#4d7c4a'], 9, 34);

  // Three stalls: fruit, bread, flowers.
  stall(c, 36, 238, L('awning', '#b5452f', '#4d7c4a'), '#f6efdd', (cc, x, y) =>
    crates(cc, x, y, ['#d94a3a', L('fruit', '#e88a3a', '#8a4a9b'), '#a8c94a']));
  stall(c, 227, 252, '#2f6f8f', '#f6efdd', (cc, x, y) => {
    for (let i = 0; i < 4; i++) {
      ell(cc, x + 26 + i * 34, y + 34, 15, 9, '#d9a45a');
      line(cc, x + 18 + i * 34, y + 30, x + 34 + i * 34, y + 30, '#b97f3a', 2);
    }
    sign(cc, x + 18, y - 66, 114, L('sign', 'FRESH BREAD DAILY', 'FRESH BREAD'), '#5f4630', '#f6efdd', 12);
  });
  stall(c, 418, 238, '#d96a7a', '#f6efdd', (cc, x, y) => {
    const buckets = L('buckets', 3, 2);
    for (let i = 0; i < buckets; i++) {
      const bx = x + 26 + i * 48;
      poly(cc, [[bx - 13, y + 52], [bx + 13, y + 52], [bx + 9, y + 24], [bx - 9, y + 24]], '#7a8a94');
      for (let k = 0; k < 5; k++) {
        circ(cc, bx - 10 + (k % 3) * 10, y + 16 - Math.floor(k / 3) * 10, 6,
          ['#d96a7a', '#e8b13c', '#b57ac9'][k % 3]);
      }
    }
  });

  // Price board by the fruit stall.
  rect(c, 196, 322, 40, 52, '#37473d');
  line(c, 204, 374, 200, 392, '#5f4630', 4);
  line(c, 228, 374, 232, 392, '#5f4630', 4);
  c.fillStyle = '#f6efdd';
  c.font = "700 15px Georgia, serif";
  c.textAlign = 'center';
  c.fillText('PEARS', 216, 340);
  c.font = "700 20px Georgia, serif";
  c.fillText(L('price', '3', '8'), 216, 364);

  // Shoppers, a parasol, and the cat under the bread stall.
  person(c, 206, 392, 1, '#37505e', L('hat', '#e8b13c', '#b5452f'));
  person(c, 402, 398, 1.05, '#7a4a6e', null);
  ell(c, 402, 330, 34, 12, '#3a2c33');
  line(c, 448, 396, 448, 316, '#5f4630', 4);
  poly(c, [[398, 318], [448, 284], [498, 318]], L('parasol', '#e8b13c', '#2f6f8f'));
  for (let i = 0; i < 4; i++) line(c, 448, 284, 410 + i * 26, 318, 'rgba(0,0,0,0.18)', 2);
  if (L('cat', false, true)) cat(c, 262, 372, 0.95, '#20242b', 'walk');
  else cat(c, 302, 372, 0.95, '#20242b', 'sit');
  grain(c, 13);
}

export const harbour = {
  id: 'harbour', name: 'Harbour', mood: 'dusk', short: 'Harbour',
  paint: paintHarbour,
  diffs: [
    { id: 'sign', x: 82, y: 154, r: 46, msg: 'the office sign lost a word' },
    { id: 'hull', x: 120, y: 330, r: 40, msg: 'the fishing boat changed colour' },
    { id: 'sail', x: 492, y: 292, r: 42, msg: 'the sail changed colour' },
    { id: 'crate', x: 392, y: 196, r: 38, msg: 'the crane let its crate down' },
    { id: 'cat', x: 192, y: 182, r: 32, msg: 'the cat set off along the crates' },
    { id: 'buoys', x: 364, y: 392, r: 44, msg: 'a buoy went missing' },
    { id: 'lamp', x: 306, y: 208, r: 30, msg: 'the quay lamp went out' },
    { id: 'window', x: 86, y: 226, r: 28, msg: 'an office window lit up' },
    { id: 'flag', x: 94, y: 268, r: 26, msg: "the boat's flag changed colour" },
    { id: 'rope', x: 96, y: 254, r: 28, msg: 'the coiled rope changed colour' },
  ],
};

export const market = {
  id: 'market', name: 'Market', mood: 'morning', short: 'Market',
  paint: paintMarket,
  diffs: [
    { id: 'awning', x: 111, y: 220, r: 48, msg: 'the fruit stall awning changed colour' },
    { id: 'sign', x: 302, y: 200, r: 44, msg: 'the bread sign lost a word' },
    { id: 'parasol', x: 448, y: 304, r: 42, msg: 'the parasol changed colour' },
    { id: 'cat', x: 284, y: 352, r: 36, msg: 'the cat slipped out from the stall' },
    { id: 'clock', x: 302, y: 118, r: 34, msg: 'the town clock gained half an hour' },
    { id: 'fruit', x: 111, y: 272, r: 34, msg: 'the oranges turned into plums' },
    { id: 'buckets', x: 492, y: 266, r: 40, msg: 'a bucket of flowers went missing' },
    { id: 'price', x: 216, y: 356, r: 30, msg: 'the price of pears jumped' },
    { id: 'hat', x: 206, y: 318, r: 28, msg: "the shopper's hat changed colour" },
    { id: 'banner', x: 438, y: 128, r: 30, msg: 'a bunting flag changed colour' },
  ],
};
