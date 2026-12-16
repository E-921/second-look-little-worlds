// Postcards three and four: the observatory hill, the greenhouse.

import {
  skyWash, disc, ring, box, poly, line, starField, windowGrid,
  lampPost, signBoard, crate, barrel, grassTufts, catSilhouette,
  personFigure, seeded, tree, stringLights,
} from './paint.js';

export function paintObservatory(c, v, t) {
  skyWash(c, 600, 560, [[0, '#10142e'], [0.55, '#232a52'], [0.8, '#3d4470']]);
  starField(c, 600, 340, 77, 130);
  // moon, with a bite taken out on the right postcard
  disc(c, 492, 92, 36, '#f4ecd2');
  disc(c, 480, 82, 7, '#ddd2b2');
  disc(c, 506, 104, 5, '#ddd2b2');
  if (v.has('moon-bite')) disc(c, 520, 78, 30, '#161b38');
  // constellations: one star missing on the right
  const stars = [[90, 70], [138, 104], [186, 82], [228, 128], [272, 104]];
  for (let i = 0; i < stars.length - 1; i++) {
    line(c, stars[i][0], stars[i][1], stars[i + 1][0], stars[i + 1][1], 'rgba(200,215,255,0.4)', 1.6);
  }
  stars.forEach(([x, y], i) => {
    if (v.has('star-gone') && i === 2) return;
    disc(c, x, y, 4, '#fff6d8');
    ring(c, x, y, 8, 'rgba(255,246,216,0.35)', 1.6);
  });
  // shooting star, animated the same on both
  const sx = 120 + ((t * 46) % 420), sy = 60 + ((t * 46) % 420) * 0.32;
  line(c, sx, sy, sx - 46, sy - 15, 'rgba(255,255,255,0.75)', 2.5);
  disc(c, sx, sy, 3, '#ffffff');
  // far hills and a lit village
  poly(c, [[0, 380], [170, 320], [340, 380], [470, 336], [600, 380], [600, 560], [0, 560]], '#1d2447');
  const rnd = seeded(99);
  for (let i = 0; i < 42; i++) {
    const x = 16 + rnd() * 250, y = 392 + rnd() * 46;
    box(c, x, y, 7, 9, rnd() < 0.8 ? '#ffd98a' : '#39406e');
  }
  if (v.has('village-light')) disc(c, 120, 414, 11, 'rgba(255,217,138,0.9)');
  // main hill
  poly(c, [[210, 560], [330, 392], [470, 392], [600, 560]], '#27305a');
  grassTufts(c, 600, 452, 548, 15, '#3d4a7e', 60);
  // observatory dome and telescope
  box(c, 352, 392, 118, 74, '#39406e');
  windowGrid(c, 366, 414, 3, 1, 34, 30, 16, 22, '#ffd98a', '#232a52', 5);
  box(c, 400, 414, 16, 22, '#ffd98a');
  if (v.has('dark-window')) box(c, 400, 414, 16, 22, '#232a52');
  c.fillStyle = '#8a94b8';
  c.beginPath(); c.arc(411, 392, 62, Math.PI, 0); c.fill();
  c.strokeStyle = 'rgba(30,36,66,0.5)'; c.lineWidth = 2;
  for (const a of [0.35, 0.7, 1.05, 1.4]) {
    c.beginPath();
    c.moveTo(411 + Math.cos(Math.PI + a) * 62, 392 + Math.sin(Math.PI + a) * 62);
    c.lineTo(411, 392); c.stroke();
  }
  const tilt = v.has('telescope-tilt') ? -0.32 : -0.62;
  c.save();
  c.translate(438, 352); c.rotate(tilt);
  box(c, -8, -64, 17, 76, '#c8cfe8');
  box(c, -11, -72, 23, 12, '#5a648e');
  box(c, -5, 8, 11, 16, '#39406e');
  c.restore();
  disc(c, 411, 326, 5, '#ffd98a');
  // path with lanterns
  poly(c, [[330, 560], [392, 466], [424, 466], [420, 560]], '#4a4266');
  lampPost(c, 352, 516, 62, 'rgba(255,200,110,0.9)', t);
  if (!v.has('lantern-gone')) lampPost(c, 448, 496, 56, 'rgba(255,200,110,0.9)', t + 1);
  signBoard(c, 196, 486, 104, v.has('hill-sign') ? 'STAR HILL' : 'STAR HILL · 9', '#232a52', '#dfe6ff');
  line(c, 214, 512, 214, 540, '#1d2447', 5);
  line(c, 282, 512, 282, 540, '#1d2447', 5);
  tree(c, 96, 520, 1.15, '#1a2145');
  tree(c, 160, 538, 0.9, '#202a52');
  if (!v.has('owl-gone')) {
    disc(c, 96, 424, 13, '#8a7a5e');
    disc(c, 91, 420, 4.4, '#fff6d8'); disc(c, 101, 420, 4.4, '#fff6d8');
    disc(c, 91, 420, 2, '#1d1826'); disc(c, 101, 420, 2, '#1d1826');
    poly(c, [[92, 426], [100, 426], [96, 432]], '#e8a33d');
  }
  personFigure(c, 306, 548, 0.95, '#5a4a7a', '#ffd98a');
  if (!v.has('cat-gone')) catSilhouette(c, 512, 530, 0.9, '#12162e');
  crate(c, 520, 486, 36, '#39406e');
  barrel(c, 292, 500, 28, 40, '#2c3460');
  if (v.has('second-comet')) {
    line(c, 392, 158, 338, 140, 'rgba(255,255,255,0.85)', 2.6);
    disc(c, 392, 158, 3.4, '#ffffff');
  }
  // fence posts up the path, pines on both shoulders, dome slit
  for (let i = 0; i < 5; i++) {
    box(c, 322 - i * 4, 548 - i * 22, 5, 20, '#202a52');
    box(c, 432 + i * 3, 548 - i * 22, 5, 20, '#202a52');
  }
  tree(c, 36, 552, 1.3, '#161e42');
  tree(c, 566, 556, 1.2, '#1a2145');
  poly(c, [[404, 332], [418, 332], [414, 392], [408, 392]], 'rgba(30,36,66,0.55)');
  stringLights(c, 352, 404, 470, 404, 20, 7, t);
}

export function paintGreenhouse(c, v, t) {
  skyWash(c, 600, 560, [[0, '#bfe0d8'], [0.6, '#e6f0d2'], [1, '#d8e6bc']]);
  disc(c, 528, 70, 30, '#fff3b0');
  ring(c, 528, 70, 42, 'rgba(255,240,170,0.55)', 6);
  for (const [tx, ts] of [[26, 1.2], [574, 1.3], [84, 0.9], [516, 0.85]]) {
    tree(c, tx, 486, ts, '#5a8a68');
  }
  stringLights(c, 84, 286, 516, 286, 34, 13, t);
  // glasshouse frame
  c.fillStyle = 'rgba(210,238,232,0.55)';
  poly(c, [[60, 470], [60, 250], [300, 130], [540, 250], [540, 470]], 'rgba(210,238,232,0.5)');
  c.strokeStyle = '#3f6b5e'; c.lineWidth = 5;
  c.beginPath();
  c.moveTo(60, 470); c.lineTo(60, 250); c.lineTo(300, 130); c.lineTo(540, 250); c.lineTo(540, 470);
  c.stroke();
  c.lineWidth = 2.4; c.strokeStyle = 'rgba(63,107,94,0.65)';
  for (const x of [140, 220, 300, 380, 460]) {
    line(c, x, 470, x, 130 + Math.abs(300 - x) * 0.5, 'rgba(63,107,94,0.55)', 2.4);
  }
  line(c, 60, 330, 540, 330, 'rgba(63,107,94,0.55)', 2.4);
  line(c, 60, 402, 540, 402, 'rgba(63,107,94,0.55)', 2.4);
  // hanging plants
  const hanger = (x, y, col) => {
    line(c, x, y - 52, x, y, '#5a7a5e', 2.5);
    poly(c, [[x - 17, y], [x + 17, y], [x + 11, y + 20], [x - 11, y + 20]], '#b45a3c');
    for (let i = 0; i < 7; i++) {
      const a = -0.4 - i * 0.36;
      line(c, x, y, x + Math.sin(a) * 34, y + Math.cos(a) * 26 + 12, col, 3.4);
      disc(c, x + Math.sin(a) * 34, y + Math.cos(a) * 26 + 12, 6, col);
    }
  };
  hanger(150, 268, '#4a8a5a');
  hanger(300, 226, v.has('hanger-colour') ? '#b45a8a' : '#5a9a6a');
  hanger(450, 268, '#4a8a5a');
  // big leaves at the back
  const leafFan = (x, y, s, col) => {
    for (let i = 0; i < 6; i++) {
      const a = -1.2 + i * 0.48;
      c.save(); c.translate(x, y); c.rotate(a);
      c.fillStyle = col;
      c.beginPath(); c.ellipse(0, -52 * s, 15 * s, 54 * s, 0, 0, Math.PI * 2); c.fill();
      c.restore();
    }
  };
  leafFan(116, 452, 1.15, '#3f7a52');
  leafFan(486, 452, 1.05, '#47855a');
  leafFan(300, 458, 0.8, '#558f62');
  // benches of pots
  box(c, 0, 470, 600, 90, '#8a9a72');
  const bench = (x, y, seed) => {
    box(c, x, y, 196, 12, '#7a5a3c');
    line(c, x + 12, y + 12, x + 12, y + 46, '#5f4630', 6);
    line(c, x + 184, y + 12, x + 184, y + 46, '#5f4630', 6);
    const rnd = seeded(seed);
    for (let i = 0; i < 6; i++) {
      const px = x + 18 + i * 32;
      poly(c, [[px - 11, y], [px + 11, y], [px + 8, y - 18], [px - 8, y - 18]], '#c06a42');
      const bloom = ['#d94f6a', '#e8a33d', '#b45a8a', '#f2d06b'][Math.floor(rnd() * 4)];
      for (let j = 0; j < 5; j++) disc(c, px - 8 + rnd() * 16, y - 26 - rnd() * 14, 5.5, bloom);
      disc(c, px, y - 24, 7, '#4a8a5a');
    }
  };
  bench(28, 452, 41);
  bench(376, 452, 53);
  if (v.has('sunflower')) {
    line(c, 444, 452, 444, 392, '#4a7a4a', 5);
    for (let i = 0; i < 10; i++) {
      const a = i / 10 * Math.PI * 2;
      disc(c, 444 + Math.cos(a) * 17, 378 + Math.sin(a) * 17, 8, '#f2c94c');
    }
    disc(c, 444, 378, 14, '#6b4a2c');
  }
  // watering can and tools
  const canCol = v.has('can-colour') ? '#c0392b' : '#3f7a8a';
  box(c, 252, 486, 52, 36, canCol);
  poly(c, [[252, 494], [222, 472], [230, 464], [252, 482]], canCol);
  disc(c, 226, 466, 8, canCol);
  c.strokeStyle = canCol; c.lineWidth = 6;
  c.beginPath(); c.arc(278, 486, 18, Math.PI, 0); c.stroke();
  if (v.has('drops')) {
    for (const [dx, dy] of [[206, 492], [196, 512], [214, 522]]) disc(c, dx, dy, 4, '#6ab4d8');
  }
  signBoard(c, 356, 492, 118, v.has('fern-sign') ? 'FERNS' : 'FERNS →', '#3f6b5e', '#eef6e8');
  // butterfly, same flight both sides
  const bx = 190 + Math.sin(t * 0.9) * 90, by = 330 + Math.sin(t * 2.3) * 26;
  const flap = Math.abs(Math.sin(t * 9)) * 0.8 + 0.2;
  c.fillStyle = '#e87a9a';
  c.beginPath(); c.ellipse(bx - 11 * flap, by, 13 * flap, 8, -0.5, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.ellipse(bx + 11 * flap, by, 13 * flap, 8, 0.5, 0, Math.PI * 2); c.fill();
  line(c, bx, by - 8, bx, by + 9, '#4a3040', 3.4);
  if (v.has('extra-butterfly')) {
    disc(c, 452, 356, 9, '#8ab4e8'); disc(c, 470, 356, 9, '#8ab4e8');
    line(c, 461, 346, 461, 366, '#30405a', 3.4);
  }
  if (v.has('extra-hanger')) hanger(225, 322, '#d94f6a');
  // sun shafts through the glass, floor tiles, label stakes in the pots
  c.fillStyle = 'rgba(255,243,176,0.20)';
  poly(c, [[300, 130], [420, 210], [300, 470], [180, 470]], 'rgba(255,243,176,0.16)');
  poly(c, [[430, 196], [520, 252], [470, 470], [390, 470]], 'rgba(255,243,176,0.13)');
  c.strokeStyle = 'rgba(90,110,70,0.45)'; c.lineWidth = 2;
  for (let x = 40; x < 600; x += 56) { c.beginPath(); c.moveTo(x, 470); c.lineTo(x - 22, 560); c.stroke(); }
  for (const lx of [70, 150, 410, 500]) {
    line(c, lx, 452, lx, 424, '#7a5a3c', 3);
    box(c, lx - 11, 408, 22, 16, '#f4ead2');
  }
  if (!v.has('cat-gone')) catSilhouette(c, 96, 522, 0.9, '#3a4a3e');
  personFigure(c, 540, 542, 0.95, '#7a8a4a', '#f2d06b');
  if (!v.has('crate-gone')) crate(c, 140, 500, 38, '#9a7a4c');
  barrel(c, 316, 498, 30, 44, '#6b7a52');
}
