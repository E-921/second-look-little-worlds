// Postcards one and two: the harbour at dusk, the market in the morning.
// v holds the difference ids switched on for the right-hand picture.

import {
  skyWash, disc, ring, box, poly, line, cloud, bird, windowGrid,
  house, lampPost, signBoard, crate, barrel, boat, waterShimmer,
  cobbles, bunting, catSilhouette, personFigure, seeded, stringLights,
  ropeCoil, shelfJars,
} from './paint.js';

export function paintHarbour(c, v, t) {
  skyWash(c, 600, 560, [[0, '#2e3a67'], [0.42, '#8a5570'], [0.62, '#e08a5a'], [0.66, '#f2b879']]);
  disc(c, 452, 300, 44, '#ffd9a0');
  disc(c, 452, 300, 58, 'rgba(255,190,120,0.25)');
  cloud(c, 120, 84, 1.1, 'rgba(70,60,105,0.85)');
  cloud(c, 330, 56, 0.8, 'rgba(90,70,115,0.8)');
  cloud(c, 520, 130, 0.9, 'rgba(120,80,110,0.75)');
  // gulls, same flight on both postcards
  for (let i = 0; i < 5; i++) {
    const gx = ((i * 137 + t * 14) % 680) - 40;
    bird(c, gx, 92 + i * 26, 0.9, '#241f33', t * 6 + i * 2);
  }
  if (v.has('extra-gull')) bird(c, 196, 168, 1.15, '#241f33', 1.2);
  // headland and lighthouse
  poly(c, [[0, 356], [150, 300], [300, 356]], '#3d3555');
  poly(c, [[300, 356], [470, 322], [600, 356]], '#463c5e');
  const lx = 516;
  poly(c, [[lx, 356], [lx + 34, 356], [lx + 28, 232], [lx + 6, 232]], '#e8ddc8');
  box(c, lx + 3, 262, 28, 20, '#b8452f');
  if (!v.has('lighthouse-stripe')) box(c, lx + 1, 308, 32, 20, '#b8452f');
  box(c, lx + 4, 214, 26, 20, '#2b2320');
  disc(c, lx + 17, 224, 7, '#ffe9a8');
  poly(c, [[lx, 214], [lx + 17, 196], [lx + 34, 214]], '#8c3524');
  const beam = 0.10 + Math.sin(t * 0.7) * 0.04;
  c.globalAlpha = beam;
  poly(c, [[lx + 10, 224], [330, 262], [330, 310]], '#ffe9a8');
  c.globalAlpha = 1;
  // harbour houses
  const houses = [
    [18, 268, 74, 88, '#7a4a52', '#46304a'], [98, 288, 62, 68, '#96604a', '#54383e'],
    [166, 258, 80, 98, '#6b5570', '#3d2f4a'], [252, 292, 58, 64, '#8a6a4a', '#4e3a34'],
  ];
  houses.forEach(([x, y, w, h, wall, roof], i) => {
    house(c, x, y, w, h, wall, roof);
    windowGrid(c, x + 12, y + 16, 2, 2, 30, 32, 14, 18, '#ffd98a', '#33283e', 40 + i);
  });
  box(c, 178, 274, 14, 18, '#ffd98a');
  if (v.has('dark-window')) box(c, 178, 274, 14, 18, '#33283e');
  // sea
  const sea = c.createLinearGradient(0, 356, 0, 560);
  sea.addColorStop(0, '#3d4a7a'); sea.addColorStop(0.55, '#2c3a66'); sea.addColorStop(1, '#22304f');
  c.fillStyle = sea; c.fillRect(0, 356, 600, 204);
  c.save();
  c.beginPath(); c.rect(0, 356, 600, 204); c.clip();
  waterShimmer(c, 600, 366, 540, t, '#f2b879', 11);
  waterShimmer(c, 600, 366, 540, t * 0.8, '#9fb4e0', 23);
  c.restore();
  // boats
  const bob = Math.sin(t * 1.4) * 3;
  boat(c, 150, 424 + bob, 1.05, '#5a3428', v.has('sail-colour') ? '#c96f4a' : '#efe3c8');
  boat(c, 392, 452 - bob, 0.8, '#33415e', '#d9c9a8');
  boat(c, 64, 486 + bob * 0.6, 0.62, '#6b4030', '#e5d6b8');
  // quay
  poly(c, [[0, 500], [600, 478], [600, 560], [0, 560]], '#4a3b33');
  cobbles(c, 600, 502, 560, 5, 'rgba(20,14,10,0.35)');
  lampPost(c, 316, 512, 96, 'rgba(255,200,110,0.9)', t);
  lampPost(c, 556, 500, 88, 'rgba(255,200,110,0.9)', t + 2);
  signBoard(c, 24, 452, 92, v.has('pier-sign') ? 'PIER 6' : 'PIER 9', '#efe3c8', '#4a3423');
  line(c, 40, 478, 40, 512, '#3a2a1c', 5);
  line(c, 100, 478, 100, 512, '#3a2a1c', 5);
  crate(c, 428, 492, 44, '#9a6f42');
  crate(c, 476, 500, 36, '#8a6238');
  crate(c, 440, 456, 36, '#a87c4c');
  if (!v.has('cat-gone')) catSilhouette(c, 458, 442, 0.95, '#1d1826');
  barrel(c, 140, 496, 34, 48, '#7a5230');
  if (!v.has('barrel-gone')) barrel(c, 182, 502, 30, 42, '#6b4830');
  // flag on the middle house
  line(c, 206, 226, 206, 258, '#2b2320', 3);
  poly(c, [[206, 226], [234, 233], [206, 241]], v.has('flag-colour') ? '#3f7a6b' : '#c0392b');
  personFigure(c, 352, 540, 0.95, '#33415e', '#b8452f');
  if (v.has('extra-fisher')) personFigure(c, 252, 546, 0.9, '#6b4030', '#33415e');
  // festival lights strung from the flagpole to the lighthouse, rope
  // coils and mooring posts along the quay, sun path on the water
  stringLights(c, 206, 228, 516, 216, 46, 13, t);
  ropeCoil(c, 96, 540, 1, '#8a7350');
  ropeCoil(c, 520, 546, 0.8, '#77603f');
  for (const px of [24, 238, 402, 578]) {
    box(c, px, 506, 9, 40, '#33261a');
    disc(c, px + 4, 504, 7, '#4a3626');
  }
  c.strokeStyle = 'rgba(255,201,140,0.55)'; c.lineWidth = 3; c.lineCap = 'round';
  for (let i = 0; i < 9; i++) {
    const y = 368 + i * 15, wdt = 18 + i * 7;
    c.beginPath();
    c.moveTo(452 - wdt / 2 + Math.sin(t * 2 + i) * 4, y);
    c.lineTo(452 + wdt / 2 + Math.sin(t * 2 + i) * 4, y);
    c.stroke();
  }
}

export function paintMarket(c, v, t) {
  skyWash(c, 600, 560, [[0, '#a8d4e8'], [0.5, '#dcefc8'], [0.72, '#f6e3b0']]);
  disc(c, 84, 78, 34, '#fff3b0');
  ring(c, 84, 78, 46, 'rgba(255,240,170,0.6)', 6);
  cloud(c, 280, 66, 1, 'rgba(255,255,255,0.92)');
  cloud(c, 492, 104, 0.85, 'rgba(255,255,255,0.88)');
  cloud(c, 150, 140, 0.7, 'rgba(255,255,255,0.8)');
  bird(c, 392, 74, 0.8, '#4a5a6a', t * 5);
  bird(c, 436, 96, 0.7, '#4a5a6a', t * 5 + 2);
  if (v.has('extra-bird')) bird(c, 330, 118, 0.85, '#4a5a6a', 0.6);
  // rooftops behind the stalls
  const roofs = [[0, 196, 130, 120, '#e8c9a0', '#b45a3c'], [128, 176, 118, 140, '#f0d8b0', '#9a4a34'],
    [356, 186, 122, 130, '#e4bd92', '#a85238'], [476, 204, 124, 112, '#eed2a4', '#8c4630']];
  roofs.forEach(([x, y, w, h, wall, roof], i) => {
    house(c, x, y, w, h, wall, roof);
    windowGrid(c, x + 16, y + 22, 3, 2, 34, 42, 16, 22, '#7a9ab0', '#5a7a92', 60 + i);
  });
  // clock tower
  box(c, 268, 150, 64, 166, '#d9b888');
  poly(c, [[260, 150], [300, 96], [340, 150]], '#7a4a3a');
  disc(c, 300, 188, 24, '#fff8e0');
  ring(c, 300, 188, 24, '#5a4030', 3);
  const hourA = v.has('clock-hands') ? 2.2 : -0.9;
  line(c, 300, 188, 300 + Math.sin(hourA) * 13, 188 - Math.cos(hourA) * 13, '#3a2c20', 4);
  line(c, 300, 188, 300 + Math.sin(0.6) * 19, 188 - Math.cos(0.6) * 19, '#3a2c20', 3);
  disc(c, 300, 188, 3.5, '#3a2c20');
  // bunting across the square
  bunting(c, 8, 250, 292, 228, 44, ['#c0392b', '#e8a33d', '#3f7a6b', '#4a6a9a'], 11);
  bunting(c, 308, 228, 592, 252, 44, ['#e8a33d', '#4a6a9a', '#c0392b', '#3f7a6b'], 11);
  // ground
  box(c, 0, 430, 600, 130, '#cbb28a');
  cobbles(c, 600, 434, 560, 9, 'rgba(110,85,55,0.4)');
  // three stalls
  const stall = (x, awning, goods) => {
    line(c, x + 8, 452, x + 8, 348, '#6b4a2c', 6);
    line(c, x + 142, 452, x + 142, 348, '#6b4a2c', 6);
    for (let i = 0; i < 6; i++) {
      poly(c, [[x - 6 + i * 27, 352], [x + 21 + i * 27, 352], [x + 14 + i * 27, 322], [x + 1 + i * 27, 322]],
        i % 2 ? '#f4ead2' : awning);
    }
    box(c, x, 428, 150, 14, '#7a5636');
    box(c, x + 6, 442, 138, 44, '#8a6238');
    goods(x);
  };
  stall(18, '#c0392b', (x) => {
    const rnd = seeded(31);
    for (let i = 0; i < 26; i++) disc(c, x + 18 + rnd() * 114, 404 + rnd() * 20, 8, ['#d94f30', '#e87a3d', '#c0392b'][i % 3]);
    if (v.has('melon')) disc(c, x + 112, 392, 17, '#3f7a4a');
  });
  stall(226, v.has('awning-colour') ? '#4a6a9a' : '#3f7a6b', (x) => {
    for (let i = 0; i < 7; i++) {
      poly(c, [[x + 16 + i * 19, 428], [x + 26 + i * 19, 392], [x + 36 + i * 19, 428]], '#e8c96a');
      line(c, x + 26 + i * 19, 392, x + 26 + i * 19, 380, '#8a9a4a', 3);
    }
    if (!v.has('cheese-gone')) { disc(c, x + 118, 416, 15, '#f2c94c'); poly(c, [[x + 118, 416], [x + 133, 408], [x + 133, 424]], '#d9a83d'); }
  });
  stall(432, '#e8a33d', (x) => {
    const cols = ['#b45a8a', '#e87a9a', '#f2d06b', '#9a6ab4', '#d94f6a'];
    for (let i = 0; i < 16; i++) {
      const fx = x + 18 + (i % 8) * 16, fy = 398 + Math.floor(i / 8) * 22;
      line(c, fx, fy + 18, fx, fy + 4, '#4a7a4a', 2.5);
      disc(c, fx, fy, 7, cols[i % cols.length]);
      disc(c, fx, fy, 2.6, '#fff3b0');
    }
  });
  signBoard(c, 252, 468, 96, v.has('market-sign') ? 'MARKET' : 'MARKET DAY', '#5a4030', '#f4ead2');
  signBoard(c, 496, 458, 88, v.has('price-sign') ? '3 FOR 1' : '2 FOR 1', '#f4ead2', '#8c3524');
  shelfJars(c, 34, 352, 5, 71);
  shelfJars(c, 440, 352, 5, 83);
  box(c, 28, 352, 132, 6, '#7a5636');
  box(c, 434, 352, 132, 6, '#7a5636');
  stringLights(c, 18, 306, 582, 306, 30, 17, t);
  for (const [sx, sy] of [[176, 516], [384, 522], [470, 512]]) {
    poly(c, [[sx - 17, sy + 26], [sx + 17, sy + 26], [sx + 11, sy], [sx - 11, sy]], '#a8895c');
    line(c, sx - 11, sy + 6, sx + 11, sy + 6, '#7a623e', 3);
  }
  crate(c, 44, 498, 40, '#9a6f42');
  crate(c, 500, 502, 38, '#8a6238');
  if (!v.has('cat-gone')) catSilhouette(c, 64, 484, 0.85, '#4a3a30');
  personFigure(c, 196, 540, 1, '#8c4a5a', '#e8a33d');
  personFigure(c, 412, 546, 0.95, '#3f5a7a', '#c0392b');
  if (v.has('extra-shopper')) personFigure(c, 318, 552, 0.92, '#5a7a4a', '#f4ead2');
  barrel(c, 548, 492, 32, 46, '#7a5230');
}
