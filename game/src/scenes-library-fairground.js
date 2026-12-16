// scenes-library-fairground.js — postcards 9 and 11: the library after
// hours, lamplight and ladders, and the fairground turning against dusk.

import {
  PW, PH, lier, sky, moon, stars, cloud, lamp, cat, person, sign,
  clockFace, bunting, steam, rect, circ, ell, poly, line, rr, grain, rng,
} from './paint.js';

const SPINES = ['#8a3b34', '#37505e', '#4d6b4a', '#c9a24a', '#6e4a72', '#a9714f', '#2f6f8f', '#7a4a3a'];

function shelf(c, x, y, w, rows, seed, gapAt = -1, tallAt = -1) {
  rect(c, x - 6, y - 8, w + 12, rows * 52 + 16, '#4a3428');
  const r = rng(seed);
  for (let row = 0; row < rows; row++) {
    const base = y + row * 52 + 40;
    let bx = x + 4;
    let idx = 0;
    while (bx < x + w - 14) {
      const bw = 9 + r() * 7;
      const bh = (idx === tallAt && row === 1) ? 30 : 34 + r() * 6;
      if (!(row === 0 && idx === gapAt)) {
        rect(c, bx, base - bh, bw, bh, SPINES[Math.floor(r() * SPINES.length)]);
        rect(c, bx + 2, base - bh + 5, bw - 4, 3, 'rgba(246,239,221,0.55)');
      }
      bx += bw + 2;
      idx++;
    }
    rect(c, x - 6, base, w + 12, 7, '#5f4630');
  }
}

function paintLibrary(c, env) {
  const L = lier(env);
  rect(c, 0, 0, PW, PH, '#33283a');
  rect(c, 0, 330, PW, PH - 330, '#4a3428');
  for (let i = 0; i < 9; i++) line(c, i * 76, 330, i * 76 - 30, PH, 'rgba(0,0,0,0.25)', 3);
  // Arched window with the moon, centre back.
  rr(c, 252, 36, 100, 170, 48);
  c.fillStyle = '#232c4c';
  c.fill();
  stars(c, 71, 26, 150);
  moon(c, L('moon', 322, 282), 78, 17, '#232c4c');
  line(c, 302, 40, 302, 206, '#4a3428', 6);
  line(c, 254, 122, 350, 122, '#4a3428', 6);
  c.strokeStyle = '#5f4630';
  c.lineWidth = 7;
  rr(c, 252, 36, 100, 170, 48);
  c.stroke();

  shelf(c, 22, 64, 196, 4, 101, L('gap', -1, 6));
  shelf(c, 386, 64, 196, 4, 202, -1, L('tall', -1, 4));
  // Rolling ladder against the left shelves; it has rolled in the copy.
  const lx = L('ladder', 150, 96);
  line(c, lx, 320, lx + 34, 92, '#8a6a4a', 6);
  line(c, lx + 34, 320, lx + 68, 92, '#8a6a4a', 6);
  for (let i = 0; i < 7; i++) {
    const t = i / 6;
    line(c, lx + 34 * t, 312 - 212 * t, lx + 34 + 34 * t, 312 - 212 * t, '#8a6a4a', 4);
  }
  circ(c, lx + 4, 326, 8, '#2c2c3c');
  circ(c, lx + 38, 326, 8, '#2c2c3c');

  // Reading table, green lamp, open book, globe.
  rect(c, 196, 318, 212, 14, '#5f4630');
  rect(c, 212, 332, 12, 52, '#4a3428');
  rect(c, 380, 332, 12, 52, '#4a3428');
  line(c, 248, 318, 248, 268, '#2c3540', 5);
  poly(c, [[222, 268], [274, 268], [262, 244], [234, 244]], L('shade', '#2e6b4f', '#8a3b34'));
  circ(c, 248, 272, 26, 'rgba(255,214,120,0.22)');
  poly(c, [[286, 318], [318, 308], [318, 292], [286, 302]], '#f6efdd');
  poly(c, [[318, 308], [350, 318], [350, 302], [318, 292]], '#efe4cc');
  line(c, 318, 292, 318, 308, '#c9b896', 2);
  // Globe on a stand.
  line(c, 452, 384, 452, 344, '#5f4630', 6);
  circ(c, 452, 316, 30, '#7ab5c9');
  ell(c, 440, 306, 13, 9, '#5d9b62');
  ell(c, 464, 328, 11, 8, L('globe', '#5d9b62', '#d9c39a'));
  ell(c, 458, 300, 8, 6, '#4d8a52');
  c.strokeStyle = '#c9a24a';
  c.lineWidth = 3;
  c.beginPath();
  c.ellipse(452, 316, 34, 30, -0.4, 0, Math.PI * 2);
  c.stroke();

  // Armchair, rug, clock, sign, portrait.
  rr(c, 84, 322, 74, 62, 16);
  c.fillStyle = L('chair', '#7a3b4a', '#37505e');
  c.fill();
  rr(c, 96, 300, 50, 40, 14);
  c.fillStyle = L('chair', '#8a4656', '#42586a');
  c.fill();
  ell(c, 302, 398, 150, 18, '#6e3a44');
  ell(c, 302, 398, 118, 13, '#8a4a52');
  ell(c, 302, 398, 80, 9, '#6e3a44');
  clockFace(c, 560, 44, 24, 11, L('clock', 55, 5), '#f6efdd', '#4a3428');
  sign(c, 226, 222, 152, L('sign', 'QUIET PLEASE', 'QUIET'), '#274b4b', '#f6efdd', 16);
  // Portrait of the founder; her hat changes colour.
  rect(c, 40, 20, 56, 70, '#c9a24a');
  rect(c, 46, 26, 44, 58, '#5d6a72');
  circ(c, 68, 52, 13, '#e8b48c');
  ell(c, 68, 42, 19, 6, '#33254d');
  poly(c, [[50, 84], [86, 84], [78, 64], [58, 64]], '#33254d');
  // Book cart with a stack; one book fewer in the copy.
  rect(c, 500, 356, 76, 8, '#5f4630');
  circ(c, 514, 378, 9, '#2c2c3c');
  circ(c, 562, 378, 9, '#2c2c3c');
  const stack = L('stack', 4, 3);
  for (let i = 0; i < stack; i++) {
    rect(c, 512 + (i % 2) * 4, 340 - i * 13, 52, 12, SPINES[i * 2]);
  }
  // Candle on the table, flame swaying the same in both printings.
  rect(c, 374, 292, 10, 26, '#f6efdd');
  const flick = Math.sin(env.t * 9) * 2;
  ell(c, 379 + flick, 282, 5, 10, '#f7a948');
  ell(c, 379 + flick, 285, 2.6, 6, '#ffd97a');
  circ(c, 379, 284, 20, 'rgba(247,169,72,0.18)');

  if (L('cat', false, true)) cat(c, 452, 116, 0.85, '#14161c', 'walk');
  else cat(c, 452, 116, 0.85, '#14161c', 'sit');
  grain(c, 53);
}

function paintFairground(c, env) {
  const L = lier(env);
  sky(c, '#4a3a6e', '#e88a6a', 300);
  stars(c, 83, 50, 130);
  cloud(c, 96, 52, 0.75, 'rgba(90,66,110,0.8)');
  rect(c, 0, 330, PW, PH - 330, '#5d4a63');
  ell(c, 302, 386, 290, 30, '#6e5872');

  // The big wheel, turning slowly, same angle both panels.
  const wx = 196, wy = 196, wr = 128;
  line(c, wx, wy, wx - 74, 348, '#33254d', 8);
  line(c, wx, wy, wx + 74, 348, '#33254d', 8);
  c.strokeStyle = '#d9d2e8';
  c.lineWidth = 5;
  c.beginPath();
  c.arc(wx, wy, wr, 0, Math.PI * 2);
  c.stroke();
  c.beginPath();
  c.arc(wx, wy, wr - 26, 0, Math.PI * 2);
  c.stroke();
  const cabins = ['#c94a3a', '#e8b13c', '#2f6f8f', '#4d7c4a', '#d96a7a', '#7a4a8a', '#e88a3a', '#37573d'];
  const spin = env.t * 0.07;
  for (let i = 0; i < 8; i++) {
    const a = spin + i * Math.PI / 4;
    const cxp = wx + Math.cos(a) * wr, cyp = wy + Math.sin(a) * wr;
    line(c, wx, wy, cxp, cyp, 'rgba(217,210,232,0.6)', 3);
    const col = cabins[i];
    rr(c, cxp - 17, cyp - 2, 34, 30, 7);
    c.fillStyle = col;
    c.fill();
    rect(c, cxp - 11, cyp + 4, 22, 12, 'rgba(35,44,76,0.75)');
    poly(c, [[cxp - 19, cyp - 2], [cxp, cyp - 16], [cxp + 19, cyp - 2]], '#33254d');
  }
  circ(c, wx, wy, 15, L('hub', '#e8b13c', '#7ad9c9'));
  circ(c, wx, wy, 8, '#b57f2a');
  // Flag on the wheelhouse roof.
  line(c, wx, 348, wx, 306, '#33254d', 4);
  poly(c, [[wx, 306], [wx + 34, 313], [wx, 322]], L('flag', '#c94a3a', '#2f6f8f'));
  sign(c, wx - 62, 352, 124, L('sign', 'THE BIG WHEEL', 'BIG WHEEL'), '#33254d', '#ffd97a', 14);

  // Carousel, right.
  const cx = 472;
  rect(c, cx - 86, 318, 172, 16, '#7a3b4a');
  for (let i = 0; i < 5; i++) {
    const px = cx - 68 + i * 34;
    line(c, px, 318, px, 222, '#c9a24a', 4);
  }
  // Horses; one has changed colour.
  const horse = (x, y, col) => {
    ell(c, x, y, 20, 11, col);
    poly(c, [[x + 14, y - 6], [x + 26, y - 20], [x + 32, y - 12], [x + 20, y + 2]], col);
    line(c, x - 14, y + 8, x - 20, y + 24, col, 5);
    line(c, x + 12, y + 8, x + 18, y + 24, col, 5);
    poly(c, [[x - 19, y - 4], [x - 30, y + 8], [x - 16, y + 6]], '#33254d');
    rect(c, x - 8, y - 13, 17, 9, '#c94a3a');
  };
  horse(cx - 52, 272, '#e8e2d2');
  horse(cx + 6, 284, L('horse', '#8a5a40', '#4a4a55'));
  horse(cx + 58, 270, '#d9c39a');
  // Carousel roof with stripes and bulbs.
  poly(c, [[cx - 98, 224], [cx, 150], [cx + 98, 224]], '#8a3b4a');
  for (let i = 0; i < 6; i++) {
    poly(c, [[cx - 98 + i * 33, 224], [cx, 150], [cx - 65 + i * 33, 224]],
      i % 2 ? 'rgba(246,239,221,0.85)' : 'rgba(0,0,0,0)');
  }
  for (let i = 0; i < 9; i++) {
    const bx = cx - 88 + i * 22;
    circ(c, bx, 228, 4.5, i === 4 ? L('bulb', '#ffd97a', '#7ad9c9') : '#ffd97a');
  }
  line(c, cx, 150, cx, 122, '#33254d', 4);
  poly(c, [[cx, 122], [cx + 30, 129], [cx, 138]], '#e8b13c');

  // Ticket booth and price board.
  rect(c, 36, 300, 74, 78, '#37505e');
  poly(c, [[30, 302], [73, 272], [116, 302]], L('booth', '#c94a3a', '#37573d'));
  rect(c, 52, 318, 42, 34, '#ffd97a');
  sign(c, 40, 356, 66, L('price', 'RIDES 2', 'RIDES 5'), '#f6efdd', '#33254d', 13);
  // Balloon seller's bunch; one balloon fewer in the copy.
  person(c, 352, 396, 0.95, '#37573d', '#e8b13c');
  const balloons = L('balloons', 5, 4);
  const bcols = ['#c94a3a', '#2f6f8f', '#e8b13c', '#d96a7a', '#7a4a8a'];
  for (let i = 0; i < balloons; i++) {
    const bx = 316 + i * 24, by = 268 + (i % 2) * 20 + Math.sin(env.t * 1.2 + i * 2) * 3;
    line(c, 356, 340, bx, by + 18, 'rgba(240,235,220,0.55)', 1.6);
    ell(c, bx, by, 14, 18, bcols[i]);
    circ(c, bx - 5, by - 7, 4, 'rgba(255,255,255,0.45)');
  }
  bunting(c, 110, 120, 374, 150, ['#c94a3a', '#e8b13c', '#2f6f8f', '#d96a7a'], 9, 30);
  lamp(c, 150, 396, true, 0.9);
  if (L('cat', false, true)) cat(c, 540, 352, 0.9, '#14161c', 'walk');
  else cat(c, 540, 352, 0.9, '#14161c', 'sit');
  grain(c, 59);
}

export const library = {
  id: 'library', name: 'Library', mood: 'after hours', short: 'Library',
  paint: paintLibrary,
  diffs: [
    { id: 'ladder', x: 150, y: 210, r: 44, msg: 'the ladder rolled along the shelves' },
    { id: 'shade', x: 248, y: 258, r: 30, msg: 'the reading lamp changed colour' },
    { id: 'sign', x: 302, y: 234, r: 40, msg: 'the sign lost its manners' },
    { id: 'cat', x: 452, y: 96, r: 34, msg: 'the cat set off along the shelf' },
    { id: 'chair', x: 121, y: 340, r: 44, msg: 'the armchair changed colour' },
    { id: 'moon', x: 302, y: 78, r: 42, msg: 'the moon crossed the window' },
    { id: 'gap', x: 120, y: 88, r: 40, msg: 'a book went missing from the shelf' },
    { id: 'clock', x: 560, y: 44, r: 32, msg: 'the library clock jumped' },
    { id: 'globe', x: 452, y: 316, r: 40, msg: 'a continent changed colour' },
    { id: 'stack', x: 538, y: 330, r: 38, msg: 'a book left the cart' },
  ],
};

export const fairground = {
  id: 'fairground', name: 'Fairground', mood: 'dusk', short: 'Fair',
  paint: paintFairground,
  diffs: [
    { id: 'sign', x: 196, y: 364, r: 44, msg: 'the wheel sign lost a word' },
    { id: 'horse', x: 478, y: 284, r: 40, msg: 'a carousel horse changed colour' },
    { id: 'balloons', x: 364, y: 280, r: 48, msg: 'a balloon drifted away' },
    { id: 'cat', x: 540, y: 330, r: 34, msg: 'the cat set off across the fair' },
    { id: 'price', x: 73, y: 366, r: 36, msg: 'the price of rides went up' },
    { id: 'flag', x: 212, y: 314, r: 30, msg: 'the wheelhouse flag changed colour' },
    { id: 'bulb', x: 472, y: 228, r: 30, msg: 'one carousel bulb glows the wrong colour' },
    { id: 'hub', x: 196, y: 196, r: 34, msg: 'the wheel hub changed colour' },
    { id: 'booth', x: 73, y: 290, r: 34, msg: 'the ticket booth roof changed colour' },
  ],
};
