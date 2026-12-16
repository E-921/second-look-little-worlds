// Canal bridge and rooftops: two layered postcards with a foreground
// frame (bridge parapet, roof ridge) so differences hide in depth,
// not on blank walls. Same seeded scatter on both copies.

import {
  skyWash, disc, ring, box, poly, line, cloud, bird, windowGrid,
  lampPost, signBoard, crate, barrel, waterShimmer, cobbles, bunting,
  catSilhouette, personFigure, stringLights, ropeCoil, seeded,
} from './paint.js';

function gabledHouse(c, x, y, w, h, wall, roof, seed) {
  box(c, x, y, w, h, wall);
  poly(c, [[x - 4, y], [x + w / 2, y - 34], [x + w + 4, y]], roof);
  box(c, x + w / 2 - 9, y - 26, 18, 20, wall);
  poly(c, [[x + w / 2 - 12, y - 26], [x + w / 2, y - 40], [x + w / 2 + 12, y - 26]], roof);
  windowGrid(c, x + 10, y + 18, Math.max(2, Math.floor(w / 30)), Math.max(2, Math.floor(h / 52)),
    30, 52, 15, 22, '#ffd98a', '#3a4a52', seed);
  // shutters + drainpipe: designed structure for lies to hide in
  for (let i = 0; i < Math.floor(w / 30); i++) {
    box(c, x + 6 + i * 30, y + 18, 4, 22, 'rgba(30,40,44,0.55)');
    box(c, x + 25 + i * 30, y + 18, 4, 22, 'rgba(30,40,44,0.55)');
  }
  line(c, x + w - 5, y, x + w - 5, y + h, 'rgba(30,40,44,0.6)', 3);
}

export function paintCanal(c, v, t) {
  skyWash(c, 600, 560, [[0, '#8fd0c8'], [0.42, '#f2e3b8'], [0.62, '#e8a87a'], [1, '#2e6a72']]);
  disc(c, 300, 150, 46, '#fff3c8');
  disc(c, 300, 150, 62, 'rgba(255,243,200,0.35)');
  cloud(c, 110, 70, 1, 'rgba(255,250,235,0.85)');
  cloud(c, 480, 52, 0.8, 'rgba(255,250,235,0.8)');
  bird(c, 180, 96, 1, '#2e4a4a', t * 2);
  bird(c, 420, 82, 0.85, '#2e4a4a', t * 2 + 2);
  if (v.has('extra-heron')) bird(c, 352, 104, 1.25, '#1e3a3a', 0.6);
  // distant clock tower between the houses
  box(c, 282, 150, 36, 190, '#7a8a8a');
  poly(c, [[276, 150], [300, 108], [324, 150]], '#3f6a6a');
  disc(c, 300, 186, 17, '#f4ead2'); ring(c, 300, 186, 17, '#3a2c20', 3);
  const ha = v.has('tower-clock') ? 2.4 : -1.1;
  line(c, 300, 186, 300 + Math.sin(ha) * 11, 186 - Math.cos(ha) * 11, '#3a2c20', 3);
  line(c, 300, 186, 300 + 9, 186 + 5, '#3a2c20', 2.4);
  // gabled rows, left and right, overlapping in depth
  gabledHouse(c, -14, 190, 92, 210, '#b45a44', '#4a3a4a', 11);
  gabledHouse(c, 72, 168, 88, 232, '#d98a4a', '#5a3a3a', 23);
  gabledHouse(c, 154, 196, 80, 204, '#8a6a8a', '#3a3a52', 37);
  gabledHouse(c, 366, 196, 80, 204, '#4a7a7a', '#3a3a52', 41);
  gabledHouse(c, 440, 168, 88, 232, '#c96f4a', '#4a3a4a', 53);
  gabledHouse(c, 522, 190, 92, 210, '#7a9a6a', '#5a3a3a', 67);
  if (v.has('dark-window')) box(c, 96, 240, 15, 22, '#2e3438');
  // awnings over the quayside shops
  for (const [x, col] of [[8, '#3f7a6b'], [168, '#b8452f'], [380, '#e8a33d'], [536, '#4a6a9a']]) {
    poly(c, [[x, 352], [x + 58, 352], [x + 50, 374], [x + 8, 374]], col);
  }
  if (v.has('awning-colour')) poly(c, [[168, 352], [226, 352], [218, 374], [176, 374]], '#3f7a6b');
  signBoard(c, 240, 330, 120, v.has('canal-sign') ? 'CANAL' : 'CANAL No 4', '#2e4a4a', '#f4ead2');
  bunting(c, 30, 210, 300, 176, 34, ['#e87a5a', '#f2d06b', '#7fc97f', '#8ab4e8'], 11);
  bunting(c, 300, 176, 570, 210, 34, ['#8ab4e8', '#e87a5a', '#f2d06b', '#7fc97f'], 11);
  if (v.has('bunting-flag')) poly(c, [[292, 196], [310, 196], [301, 218]], '#2e2a3a');
  // canal water with reflections
  box(c, 0, 400, 600, 160, '#2e6a72');
  box(c, 0, 400, 600, 10, '#e8c98a');
  waterShimmer(c, 600, 412, 540, t, '#ffe9a8', 19);
  waterShimmer(c, 600, 420, 550, t + 3, '#9ad8d0', 29);
  for (const x of [70, 190, 410, 530]) {
    c.globalAlpha = 0.28; box(c, x, 406, 26, 74, '#ffd98a'); c.globalAlpha = 1;
  }
  // moored boat, centre-left, bobbing on the shared clock
  const bob = Math.sin(t * 1.6) * 3;
  poly(c, [[150, 462 + bob], [300, 462 + bob], [272, 494 + bob], [178, 494 + bob]], '#5a3428');
  box(c, 196, 430 + bob, 62, 32, v.has('boat-cabin') ? '#3f7a6b' : '#e8dcc0');
  box(c, 206, 438 + bob, 14, 16, '#ffd98a'); box(c, 232, 438 + bob, 14, 16, '#ffd98a');
  line(c, 268, 462 + bob, 268, 392 + bob, '#3a2a1c', 4);
  poly(c, [[268, 392 + bob], [268, 430 + bob], [298, 430 + bob]],
    v.has('pennant-colour') ? '#3f7a6b' : '#c0392b');
  ropeCoil(c, 168, 478 + bob, 0.9, '#c9a86a');
  if (!v.has('buoy-gone')) { disc(c, 452, 470, 15, '#e87a5a'); box(c, 438, 464, 28, 7, '#f4ead2'); }
  if (v.has('extra-duck')) {
    disc(c, 500, 512, 13, '#f2d06b'); disc(c, 512, 502, 8, '#f2d06b');
    poly(c, [[518, 502], [530, 505], [518, 508]], '#e87a3a');
  }
  disc(c, 368, 500, 12, '#f4ead2'); disc(c, 379, 491, 7.5, '#f4ead2');
  poly(c, [[385, 491], [396, 494], [385, 497]], '#e87a3a');
  // foreground bridge parapet: the frame the hunt looks through
  poly(c, [[0, 560], [0, 512], [170, 486], [430, 486], [600, 512], [600, 560]], '#4a3a34');
  cobbles(c, 600, 500, 560, 71, 'rgba(240,220,190,0.16)');
  for (let x = 18; x < 600; x += 42) box(c, x, 492 - Math.abs(300 - x) * 0.045, 9, 30, '#6a5248');
  box(c, 0, 486, 600, 8, '#7a5f4f');
  lampPost(c, 66, 512, 96, 'rgba(255,220,150,0.9)', t);
  if (!v.has('lamp-gone')) lampPost(c, 522, 512, 96, 'rgba(255,220,150,0.9)', t);
  crate(c, 104, 500, 34, '#8a6238');
  if (v.has('extra-crate')) crate(c, 108, 468, 30, '#a87a48');
  barrel(c, 452, 498, 28, 40, '#6b4830');
  personFigure(c, 330, 540, 0.92, '#3f5a7a', '#e8a33d');
  if (v.has('extra-cyclist')) personFigure(c, 212, 538, 0.88, '#7a3a4a', '#f4ead2');
  if (!v.has('cat-gone')) catSilhouette(c, 402, 508, 0.9, '#241f2a');
  stringLights(c, 66, 420, 530, 420, 26, 13, t);
}

export function paintRooftops(c, v, t) {
  skyWash(c, 600, 560, [[0, '#5a5a9a'], [0.45, '#d98a8a'], [0.72, '#f2c98a'], [1, '#4a3a4a']]);
  disc(c, 472, 128, 40, '#ffe9b8');
  cloud(c, 130, 84, 0.95, 'rgba(255,235,220,0.75)');
  cloud(c, 330, 56, 0.7, 'rgba(255,235,220,0.65)');
  starFieldTop(c);
  bird(c, 210, 120, 0.9, '#2e2a44', t * 2.2);
  if (v.has('extra-pigeon-flight')) bird(c, 268, 96, 0.8, '#2e2a44', 1.1);
  // far skyline with a water tower
  const rnd = seeded(97);
  for (let x = -10; x < 600; x += 54) {
    const h = 90 + rnd() * 90;
    box(c, x, 330 - h, 50, h, 'rgba(74,62,92,0.85)');
    windowGrid(c, x + 8, 342 - h, 2, 3, 20, 30, 10, 14, 'rgba(255,217,138,0.8)', 'rgba(46,42,68,0.8)', x + 300);
  }
  box(c, 508, 196, 44, 34, '#6a4a3a');
  poly(c, [[504, 196], [530, 172], [556, 196]], '#4a3428');
  line(c, 514, 230, 508, 300, '#4a3428', 5); line(c, 546, 230, 552, 300, '#4a3428', 5);
  if (v.has('tower-sign')) signBoard(c, 500, 202, 60, 'TEA', '#f4ead2', '#6a4a3a');
  // middle roofs: overlapping ridges, dormers, chimneys
  const roofs = [
    [-30, 360, 250, '#8a4a44', '#5a3438'], [180, 336, 260, '#a85a4a', '#6a3a3a'],
    [400, 360, 240, '#7a5a6a', '#4a3648'],
  ];
  for (const [x, y, w, wall, roof] of roofs) {
    box(c, x, y, w, 200, wall);
    poly(c, [[x - 8, y], [x + w / 2, y - 74], [x + w + 8, y]], roof);
    for (let i = 0; i < 7; i++) {
      line(c, x + 14 + i * (w / 7), y - 6 - Math.abs(i - 3) * -2, x + w / 2, y - 70, 'rgba(30,20,26,0.25)', 2);
    }
    windowGrid(c, x + 26, y + 34, 4, 2, 52, 62, 24, 34, '#ffd98a', '#3a3040', x + 500);
  }
  if (v.has('dark-dormer')) box(c, 292, 302, 24, 32, '#2e2838');
  box(c, 286, 296, 36, 40, '#a85a4a');
  poly(c, [[282, 296], [304, 274], [326, 296]], '#6a3a3a');
  if (!v.has('dark-dormer')) box(c, 292, 304, 24, 26, '#ffd98a');
  // chimneys with shared-clock smoke
  for (const [x, y] of [[96, 300], [238, 282], [452, 306]]) {
    box(c, x, y, 30, 52, '#9a5a4a'); box(c, x - 4, y - 8, 38, 10, '#6a3f36');
    for (let i = 0; i < 4; i++) {
      const u = ((t * 0.14 + i * 0.25 + x / 600) % 1);
      c.globalAlpha = 0.4 * (1 - u);
      disc(c, x + 15 + u * 34, y - 18 - u * 62, 8 + u * 15, '#f4e8dc');
      c.globalAlpha = 1;
    }
  }
  if (v.has('chimney-pot')) box(c, 246, 256, 14, 20, '#c96f4a');
  // laundry line between chimneys
  line(c, 126, 292, 238, 274, 'rgba(40,30,36,0.8)', 2.4);
  const laundry = ['#f4ead2', '#e87a9a', '#8ab4e8', '#f2d06b'];
  for (let i = 0; i < 4; i++) {
    const x = 138 + i * 26, y = 288 - i * 4;
    box(c, x, y, 20, 26, laundry[i]);
  }
  if (v.has('laundry-colour')) box(c, 190, 280, 20, 26, '#7fc97f');
  // pigeons on the ridge
  for (const [x, y] of [[150, 322], [182, 312], [420, 330]]) {
    disc(c, x, y, 10, '#8a93a8'); disc(c, x + 9, y - 7, 6, '#5a6a8a');
    poly(c, [[x - 9, y], [x - 22, y + 5], [x - 8, y + 6]], '#6a7690');
  }
  if (v.has('extra-pigeon')) { disc(c, 214, 306, 10, '#8a93a8'); disc(c, 223, 299, 6, '#5a6a8a'); }
  // aerials and a satellite dish
  line(c, 356, 286, 356, 214, '#2e2838', 3.4);
  for (const y of [226, 242, 258]) line(c, 334, y, 378, y, '#2e2838', 2.6);
  if (v.has('aerial-bar')) line(c, 334, 274, 378, 274, '#2e2838', 2.6);
  c.fillStyle = '#d8d2c4';
  c.beginPath(); c.ellipse(66, 392, 30, 12, -0.7, 0, Math.PI * 2); c.fill();
  line(c, 66, 392, 88, 372, '#8a8474', 3);
  if (v.has('dish-colour')) { c.fillStyle = '#e87a5a'; c.beginPath(); c.ellipse(66, 392, 30, 12, -0.7, 0, Math.PI * 2); c.fill(); }
  signBoard(c, 228, 452, 144, v.has('roof-sign') ? 'HOTEL' : 'HOTEL MOON', '#3a2c44', '#ffd98a');
  // foreground ridge the viewer stands on
  poly(c, [[0, 560], [0, 516], [300, 486], [600, 516], [600, 560]], '#3a2c38');
  for (let i = 0; i < 16; i++) line(c, i * 40, 528 - Math.abs(8 - i) * 2, i * 40 + 26, 560, 'rgba(240,220,200,0.14)', 3);
  crate(c, 84, 496, 36, '#7a5a3a');
  barrel(c, 470, 492, 28, 42, '#5a4030');
  if (v.has('extra-planter')) { box(c, 150, 508, 44, 22, '#b45a44'); disc(c, 162, 502, 11, '#4a7a4a'); disc(c, 182, 498, 13, '#5a8a52'); }
  personFigure(c, 520, 540, 0.9, '#33415e', '#e87a5a');
  if (!v.has('cat-gone')) catSilhouette(c, 300, 500, 0.95, '#1d1826');
  stringLights(c, 30, 452, 570, 452, 30, 13, t);
}

function starFieldTop(c) {
  const rnd = seeded(131);
  for (let i = 0; i < 42; i++) {
    c.globalAlpha = 0.25 + rnd() * 0.6;
    disc(c, rnd() * 600, rnd() * 130, 1 + rnd() * 1.6, '#fff6d8');
  }
  c.globalAlpha = 1;
}
