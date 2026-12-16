// Postcards five and six: the night platform, the lighthouse in weather.

import {
  skyWash, disc, ring, box, poly, line, starField, windowGrid,
  lampPost, signBoard, crate, barrel, waterShimmer, catSilhouette,
  personFigure, seeded, cloud, bird, stringLights, rainStreaks, ropeCoil,
} from './paint.js';

export function paintPlatform(c, v, t) {
  skyWash(c, 600, 560, [[0, '#1a1e38'], [0.5, '#33355e'], [0.72, '#5a4a6e']]);
  starField(c, 600, 260, 123, 80);
  disc(c, 70, 74, 26, '#f4ecd2');
  if (v.has('moon-bite')) disc(c, 88, 62, 22, '#1e2242');
  // station building
  box(c, 330, 190, 270, 190, '#4a3a4e');
  poly(c, [[318, 190], [465, 132], [612, 190]], '#2e2438');
  windowGrid(c, 356, 226, 4, 2, 56, 62, 30, 42, '#ffd98a', '#2e2438', 21);
  box(c, 468, 226, 30, 42, '#ffd98a');
  if (v.has('dark-window')) box(c, 468, 226, 30, 42, '#2e2438');
  signBoard(c, 386, 352, 158, v.has('station-sign') ? 'NORTHFIELD' : 'NORTHFIELD · 2', '#efe3c8', '#33283e');
  // clock
  disc(c, 465, 196, 0.1, '#000');
  disc(c, 150, 168, 30, '#fff8e0');
  ring(c, 150, 168, 30, '#2b2320', 4);
  line(c, 150, 118, 150, 138, '#2b2320', 5);
  const minA = v.has('clock-hands') ? 3.6 : 1.1;
  line(c, 150, 168, 150 + Math.sin(-1.9) * 16, 168 - Math.cos(-1.9) * 16, '#3a2c20', 5);
  line(c, 150, 168, 150 + Math.sin(minA) * 23, 168 - Math.cos(minA) * 23, '#3a2c20', 3.6);
  // the train, waiting with its breath showing
  const trainY = 316;
  box(c, 24, trainY, 330, 86, '#7a3040');
  box(c, 24, trainY, 330, 16, '#5e2432');
  for (let i = 0; i < 6; i++) {
    box(c, 44 + i * 52, trainY + 30, 36, 34, '#ffe2a0');
    if (i === 3 && !v.has('passenger-gone')) {
      disc(c, 44 + i * 52 + 18, trainY + 46, 9, '#8a5a3c');
      poly(c, [[44 + i * 52 + 6, trainY + 64], [44 + i * 52 + 30, trainY + 64], [44 + i * 52 + 24, trainY + 54], [44 + i * 52 + 12, trainY + 54]], '#33415e');
    }
  }
  box(c, 330, trainY + 22, 24, 80, '#5e2432');
  disc(c, 342, trainY + 40, 8, '#ffd98a');
  for (const wx of [70, 150, 250, 326]) {
    disc(c, wx, trainY + 102, 17, '#221c2a');
    ring(c, wx, trainY + 102, 8, '#5a5266', 3);
  }
  // steam puffs, same drift on both postcards
  for (let i = 0; i < 4; i++) {
    const u = ((t * 0.16 + i * 0.25) % 1);
    c.globalAlpha = 0.34 * (1 - u);
    disc(c, 336 + u * 60, trainY - 16 - u * 66, 13 + u * 22, '#e8e4f0');
  }
  c.globalAlpha = 1;
  // platform and rails
  box(c, 0, 436, 600, 124, '#3d3648');
  box(c, 0, 436, 600, 10, '#c8b88a');
  for (let x = 8; x < 600; x += 44) box(c, x, 446, 22, 5, '#2e2838');
  line(c, 0, 530, 600, 530, '#8a94b8', 4);
  line(c, 0, 546, 600, 546, '#8a94b8', 4);
  for (let x = 14; x < 600; x += 38) box(c, x, 526, 20, 24, '#4a3a30');
  lampPost(c, 404, 500, 104, 'rgba(255,200,110,0.9)', t);
  if (!v.has('lantern-gone')) lampPost(c, 556, 500, 104, 'rgba(255,200,110,0.9)', t + 3);
  // luggage, a bench, the cat who lives here
  crate(c, 452, 462, 40, '#8a6238');
  crate(c, 462, 428, 34, '#9a6f42');
  if (!v.has('cat-gone')) catSilhouette(c, 479, 416, 0.85, '#17131f');
  box(c, 96, 470, 110, 10, '#6b4a2c');
  box(c, 96, 446, 110, 8, '#6b4a2c');
  line(c, 106, 480, 106, 502, '#4a3423', 6);
  line(c, 196, 480, 196, 502, '#4a3423', 6);
  if (v.has('suitcase')) {
    box(c, 132, 424, 44, 26, '#b45a3c');
    line(c, 146, 424, 146, 414, '#7a3c26', 4);
    line(c, 162, 424, 162, 414, '#7a3c26', 4);
    line(c, 146, 414, 162, 414, '#7a3c26', 4);
  }
  personFigure(c, 262, 512, 1, '#33415e', '#c0392b');
  if (v.has('extra-traveller')) personFigure(c, 516, 516, 0.95, '#5a4a7a', '#e8a33d');
  barrel(c, 36, 470, 30, 42, '#5a4636');
  signBoard(c, 92, 248, 118, v.has('poster-word') ? 'SEASIDE' : 'MOUNTAIN', '#7a3040', '#f4ead2');
  // overhead wires, a second bench with luggage, puddle reflections
  for (const wy of [92, 112]) {
    c.strokeStyle = 'rgba(200,205,230,0.4)'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(0, wy); c.quadraticCurveTo(300, wy + 34, 600, wy); c.stroke();
  }
  box(c, 288, 470, 96, 10, '#6b4a2c');
  box(c, 288, 448, 96, 8, '#6b4a2c');
  line(c, 298, 480, 298, 502, '#4a3423', 6);
  line(c, 372, 480, 372, 502, '#4a3423', 6);
  box(c, 306, 420, 40, 28, '#3f5a7a');
  box(c, 316, 398, 30, 22, '#b45a3c');
  for (const [px, pw] of [[120, 90], [330, 70], [480, 96]]) {
    c.fillStyle = 'rgba(160,180,230,0.20)';
    c.beginPath(); c.ellipse(px, 518, pw / 2, 7, 0, 0, Math.PI * 2); c.fill();
  }
  stringLights(c, 330, 206, 600, 206, 24, 9, t);
}

export function paintLighthouse(c, v, t) {
  skyWash(c, 600, 560, [[0, '#5a6a8a'], [0.45, '#8a94a8'], [0.66, '#c8bfa8']]);
  cloud(c, 130, 76, 1.25, 'rgba(70,80,105,0.92)');
  cloud(c, 400, 54, 1.05, 'rgba(84,94,120,0.9)');
  cloud(c, 540, 122, 0.9, 'rgba(100,110,135,0.88)');
  for (let i = 0; i < 4; i++) bird(c, 90 + i * 64, 150 + (i % 2) * 24, 0.85, '#333d52', t * 7 + i);
  if (v.has('extra-gull')) bird(c, 452, 196, 1.05, '#333d52', 0.8);
  // sea in weather
  const sea = c.createLinearGradient(0, 348, 0, 560);
  sea.addColorStop(0, '#3d5a72'); sea.addColorStop(0.6, '#2e4a62'); sea.addColorStop(1, '#243e54');
  c.fillStyle = sea; c.fillRect(0, 348, 600, 212);
  c.save();
  c.beginPath(); c.rect(0, 348, 600, 212); c.clip();
  waterShimmer(c, 600, 356, 548, t, '#dfe8ee', 37);
  const rnd = seeded(47);
  c.strokeStyle = 'rgba(240,246,250,0.8)'; c.lineWidth = 3; c.lineCap = 'round';
  for (let i = 0; i < 16; i++) {
    const x = rnd() * 600, y = 368 + rnd() * 160, w = 26 + rnd() * 40;
    const lift = Math.sin(t * 2 + i * 2.1) * 3;
    c.beginPath();
    c.moveTo(x, y + lift);
    c.quadraticCurveTo(x + w / 2, y - 9 + lift, x + w, y + lift);
    c.stroke();
  }
  c.restore();
  // rocks and the light
  poly(c, [[196, 560], [250, 430], [356, 430], [420, 560]], '#4a4a55');
  poly(c, [[250, 430], [300, 470], [268, 520], [224, 500]], '#5a5a66');
  poly(c, [[356, 430], [392, 500], [348, 540], [322, 470]], '#3e3e49');
  const lx = 272;
  poly(c, [[lx, 436], [lx + 66, 436], [lx + 54, 196], [lx + 12, 196]], '#efe8d8');
  const stripes = v.has('stripe-count') ? [248, 330] : [248, 300, 352];
  for (const sy of stripes) {
    const wTop = 66 - (436 - sy) * 0.1;
    poly(c, [[lx + (66 - wTop) / 2, sy], [lx + (66 + wTop) / 2, sy],
      [lx + (66 + wTop + 5) / 2, sy + 34], [lx + (66 - wTop - 5) / 2, sy + 34]], '#b8452f');
  }
  box(c, lx + 16, 384, 16, 26, '#33283e');
  if (v.has('door-colour')) box(c, lx + 16, 384, 16, 26, '#3f7a6b');
  windowGrid(c, lx + 26, 272, 1, 1, 10, 10, 14, 18, '#ffd98a', '#33283e', 3);
  box(c, lx + 26, 272, 14, 18, '#ffd98a');
  if (v.has('dark-window')) box(c, lx + 26, 272, 14, 18, '#33283e');
  box(c, lx + 8, 168, 50, 30, '#2b2320');
  disc(c, lx + 33, 183, 11, '#ffe9a8');
  poly(c, [[lx + 2, 168], [lx + 33, 140], [lx + 64, 168]], '#8c3524');
  const sweep = Math.sin(t * 0.55) * 46;
  c.globalAlpha = 0.16;
  poly(c, [[lx + 33, 183], [lx + 300, 150 + sweep], [lx + 300, 226 + sweep]], '#ffe9a8');
  poly(c, [[lx + 33, 183], [lx - 260, 226 - sweep], [lx - 260, 150 - sweep]], '#ffe9a8');
  c.globalAlpha = 1;
  // keeper's cottage
  box(c, 92, 452, 104, 62, '#e2d6bc');
  poly(c, [[84, 452], [144, 414], [204, 452]], '#7a4a3a');
  windowGrid(c, 110, 470, 2, 1, 42, 20, 18, 22, '#ffd98a', '#4a3a30', 8);
  if (v.has('chimney-smoke')) {
    box(c, 172, 402, 14, 30, '#8a7a6a');
    for (let i = 0; i < 3; i++) {
      c.globalAlpha = 0.4 - i * 0.1;
      disc(c, 180 + i * 13, 392 - i * 18, 9 + i * 5, '#e8e4da');
    }
    c.globalAlpha = 1;
  } else {
    box(c, 172, 402, 14, 30, '#8a7a6a');
  }
  // rowing boat riding the swell
  const bob = Math.sin(t * 1.7) * 5;
  poly(c, [[452, 486 + bob], [548, 486 + bob], [526, 510 + bob], [474, 510 + bob]], '#7a4a30');
  line(c, 500, 486 + bob, 500, 440 + bob, '#3a2a1c', 4);
  poly(c, [[504, 444 + bob], [504, 482 + bob], [536, 482 + bob]], v.has('sail-colour') ? '#b8452f' : '#efe3c8');
  if (!v.has('cat-gone')) catSilhouette(c, 144, 402, 0.8, '#2e2a33');
  signBoard(c, 452, 528, 140, v.has('rock-sign') ? 'MIND THE' : 'MIND THE ROCKS', '#efe3c8', '#4a3423');
  if (!v.has('crate-gone')) crate(c, 30, 510, 36, '#7a623e');
  barrel(c, 376, 506, 30, 42, '#5f4c36');
  if (v.has('extra-barrel')) barrel(c, 338, 514, 26, 36, '#6b5840');
  personFigure(c, 404, 544, 0.92, '#b45a3c', '#efe3c8');
  if (!v.has('buoy-gone')) {
    poly(c, [[56, 446], [84, 446], [78, 420], [62, 420]], '#b8452f');
    box(c, 60, 430, 20, 7, '#efe3c8');
    disc(c, 70, 414, 5, '#ffd98a');
  }
  rainStreaks(c, 600, 560, t, 61, 110);
  ropeCoil(c, 424, 548, 0.8, '#6b5840');
  // foam worrying at the rocks and a garden fence by the cottage
  c.strokeStyle = 'rgba(240,246,250,0.75)'; c.lineWidth = 3; c.lineCap = 'round';
  for (const [fx, fy, fw] of [[210, 528, 70], [330, 546, 84], [120, 540, 56]]) {
    c.beginPath();
    c.moveTo(fx, fy);
    c.quadraticCurveTo(fx + fw / 2, fy - 10 + Math.sin(t * 2.4 + fx) * 3, fx + fw, fy);
    c.stroke();
  }
  for (let i = 0; i < 6; i++) box(c, 96 + i * 19, 516, 5, 26, '#5a4636');
  line(c, 92, 526, 196, 526, '#5a4636', 4);
}
