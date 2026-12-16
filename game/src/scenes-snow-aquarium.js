// scenes-snow-aquarium.js — postcards 13 and 14: the snow village under a
// hard moon, and the aquarium's deep end, all glass and slow fish.

import {
  PW, PH, lier, sky, moon, stars, cloud, hill, pine, tree, lamp, cat,
  person, sign, clockFace, steam, rect, circ, ell, poly, line, rr, grain,
  rng,
} from './paint.js';

function snowHouse(c, x, y, w, h, wall, litFn) {
  rect(c, x, y, w, h, wall);
  poly(c, [[x - 8, y + 4], [x + w / 2, y - 40], [x + w + 8, y + 4]], '#f4f7fa');
  poly(c, [[x - 8, y + 4], [x + w / 2, y - 40], [x + w + 8, y + 4], [x + w - 2, y + 12], [x + w / 2, y - 28], [x + 2, y + 12]], '#e2ebf2');
  for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
    const wx = x + 14 + i * (w - 48), wy = y + 18 + j * 44;
    rect(c, wx, wy, 20, 26, litFn(i, j) ? '#ffd97a' : '#39566b');
    line(c, wx + 10, wy, wx + 10, wy + 26, 'rgba(30,30,40,0.45)', 2);
  }
  rr(c, x + w / 2 - 12, y + h - 48, 24, 48, 10);
  c.fillStyle = '#5b3a2a';
  c.fill();
}

function paintSnow(c, env) {
  const L = lier(env);
  sky(c, '#2c3a5e', '#7a8ab0', 300);
  stars(c, 139, 90, 180);
  moon(c, 84, 62, 25, '#33436a');
  hill(c, 268, 24, '#dfe9f2', 23);
  rect(c, 0, 316, PW, PH - 316, '#eef3f8');
  // Falling snow, same flakes both panels.
  const r = rng(149);
  c.fillStyle = 'rgba(255,255,255,0.85)';
  for (let i = 0; i < 90; i++) {
    const x = (r() * PW + env.t * 18) % PW;
    const y = (r() * PH + env.t * (26 + r() * 30)) % PH;
    circ(c, x, y, 1.6 + r() * 1.8, 'rgba(255,255,255,0.85)');
  }
  // Church with a spire and clock.
  rect(c, 262, 168, 80, 130, '#cbbfa8');
  poly(c, [[254, 170], [302, 128], [350, 170]], '#f4f7fa');
  rect(c, 284, 84, 36, 62, '#cbbfa8');
  poly(c, [[278, 86], [302, 30], [326, 86]], '#37505e');
  poly(c, [[278, 86], [302, 30], [326, 86], [318, 86], [302, 44], [286, 86]], '#eef3f8');
  clockFace(c, 302, 112, 16, 6, L('clock', 0, 30));
  rr(c, 290, 238, 24, 60, 12);
  c.fillStyle = '#5b3a2a';
  c.fill();
  rect(c, 276, 192, 18, 34, '#ffd97a');
  rect(c, 310, 192, 18, 34, '#ffd97a');

  snowHouse(c, 30, 196, 104, 104, '#a85a4a', (i, j) => (i === 0 && j === 0) || (L('window', false, true) && i === 1 && j === 1));
  snowHouse(c, 468, 190, 108, 110, '#7a8a94', (i, j) => i === 1 && j === 0);
  rect(c, 516, 138, 20, 26, '#8a6a5a');
  steam(c, 526, 132, env.t, 3, 0.85);
  // Wreath on the left house door.
  c.strokeStyle = '#2e6b4f';
  c.lineWidth = 6;
  c.beginPath();
  c.arc(82, 268, 11, 0, Math.PI * 2);
  c.stroke();
  circ(c, 82, 258, 3.4, '#c94a3a');

  // Decorated pine in the square.
  pine(c, 196, 330, 1.9, '#2e5d4b');
  const baubles = L('baubles', 9, 6);
  const spots = [[196, 238], [178, 268], [214, 266], [186, 296], [208, 298], [196, 276], [168, 300], [224, 302], [196, 318]];
  const bcols = ['#c94a3a', '#e8b13c', '#7ad9c9', '#d96a7a'];
  for (let i = 0; i < baubles; i++) circ(c, spots[i][0], spots[i][1], 5, bcols[i % 4]);
  poly(c, [[196, 206], [201, 220], [214, 220], [204, 228], [208, 241], [196, 233], [184, 241], [188, 228], [178, 220], [191, 220]], '#e8b13c');

  // Snowman with scarf, carrot, stick arms.
  circ(c, 410, 356, 34, '#f7fafc');
  circ(c, 410, 308, 23, '#f7fafc');
  circ(c, 402, 302, 3, '#2c2c3c');
  circ(c, 418, 302, 3, '#2c2c3c');
  poly(c, [[410, 310], [410 + L('carrot', 30, 16), 314], [410, 318]], '#e88a3a');
  rect(c, 390, 326, 40, 11, L('scarf', '#c94a3a', '#2f6f8f'));
  rect(c, 420, 334, 11, 30, L('scarf', '#c94a3a', '#2f6f8f'));
  line(c, 384, 344, 350, 322, '#5f4630', 4.4);
  line(c, 436, 344, 470, 320, '#5f4630', 4.4);
  circ(c, 410, 352, 3.4, '#2c2c3c');
  circ(c, 410, 368, 3.4, '#2c2c3c');
  ell(c, 410, 282, 24, 6, '#2c3540');
  rect(c, 394, 256, 32, 27, '#2c3540');

  // Sled leaning by the church, sign for the fair, lamps, footprints.
  line(c, 356, 380, 420, 380, '#8a5a40', 5);
  line(c, 362, 380, 362, 362, '#8a5a40', 4);
  line(c, 414, 380, 414, 362, '#8a5a40', 4);
  rect(c, 354, 354, 68, 9, L('sled', '#c94a3a', '#37573d'));
  sign(c, 36, 330, 138, L('sign', 'WINTER FAIR', 'FAIR'), '#37505e', '#f6efdd', 16);
  line(c, 105, 362, 105, 392, '#5f4630', 5);
  lamp(c, 250, 372, !L('lamp', false, true), 1);
  lamp(c, 540, 376, true, 1);
  const prints = L('prints', 7, 4);
  for (let i = 0; i < prints; i++) {
    ell(c, 150 + i * 34, 398 + (i % 2) * 9, 8, 4.4, 'rgba(150,170,195,0.65)');
  }
  person(c, 316, 396, 0.9, '#7a3b4a', '#e8e2d2');
  if (L('cat', false, true)) cat(c, 486, 330, 0.9, '#20242b', 'walk');
  else cat(c, 486, 330, 0.9, '#20242b', 'sit');
  grain(c, 97);
}

function fish(c, x, y, s, col, dir = 1, stripe = null) {
  ell(c, x, y, 22 * s, 11 * s, col);
  poly(c, [[x - 20 * s * dir, y], [x - 34 * s * dir, y - 12 * s], [x - 34 * s * dir, y + 12 * s]], col);
  poly(c, [[x - 2 * s, y - 10 * s], [x + 8 * s, y - 18 * s], [x + 12 * s, y - 8 * s]], col);
  if (stripe) rect(c, x - 4 * s, y - 11 * s, 7 * s, 22 * s, stripe);
  circ(c, x + 14 * s * dir, y - 3 * s, 2.6 * s, '#14202c');
}

function paintAquarium(c, env) {
  const L = lier(env);
  // The tank: deep blue glass with a lit surface far above.
  const g = c.createLinearGradient(0, 0, 0, PH);
  g.addColorStop(0, '#2a6a8a');
  g.addColorStop(0.55, '#1d4e6e');
  g.addColorStop(1, '#123a56');
  c.fillStyle = g;
  c.fillRect(0, 0, PW, PH);
  // Light rays from the surface.
  for (let i = 0; i < 5; i++) {
    const x = 60 + i * 120 + Math.sin(env.t * 0.4 + i) * 8;
    poly(c, [[x, 0], [x + 34, 0], [x + 74, PH], [x + 8, PH]], 'rgba(190,230,240,0.07)');
  }
  // Sandy floor, rocks, coral.
  ell(c, 302, 446, 380, 64, '#c9b896');
  poly(c, [[20, 420], [70, 348], [140, 366], [168, 420]], '#5d6a72');
  poly(c, [[440, 420], [492, 340], [560, 362], [592, 420]], '#52626c');
  const coral = (x, y, col, s = 1) => {
    c.strokeStyle = col;
    c.lineWidth = 7 * s;
    c.lineCap = 'round';
    for (const [dx, dy] of [[0, -44], [-20, -30], [20, -32], [-34, -14], [34, -16]]) {
      c.beginPath();
      c.moveTo(x, y);
      c.quadraticCurveTo(x + dx * 0.5 * s, y + dy * 0.6 * s, x + dx * s, y + dy * s);
      c.stroke();
      circ(c, x + dx * s, y + dy * s, 5 * s, col);
    }
  };
  coral(96, 396, L('coral', '#e87a8a', '#b57ac9'), 1.1);
  coral(516, 398, '#e88a5a', 0.95);
  coral(228, 408, '#d96a7a', 0.7);
  // Seaweed swaying, same phase both panels.
  const weed = (x, h, col) => {
    c.strokeStyle = col;
    c.lineWidth = 8;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(x, 414);
    c.quadraticCurveTo(x + Math.sin(env.t * 1.1 + x) * 16, 414 - h * 0.55,
      x + Math.sin(env.t * 1.1 + x + 1) * 22, 414 - h);
    c.stroke();
  };
  weed(160, 128, '#2e7c5a');
  weed(186, 96, '#35916a');
  weed(428, 118, '#2e7c5a');
  weed(452, 84, '#35916a');

  // The turtle, cruising the middle.
  const tx = 302 + Math.sin(env.t * 0.22) * 26, ty = 196 + Math.cos(env.t * 0.3) * 8;
  ell(c, tx, ty, 52, 34, '#4d7c5a');
  ell(c, tx, ty - 4, 42, 27, L('shell', '#5d8a62', '#8a6a4a'));
  for (const [dx, dy] of [[-20, -12], [8, -16], [24, 2], [-8, 8], [-30, 6]]) {
    ell(c, tx + dx, ty + dy, 11, 8, 'rgba(40,70,50,0.5)');
  }
  circ(c, tx + 58, ty - 6, 13, '#6a9b72');
  circ(c, tx + 63, ty - 10, 2.6, '#14202c');
  const paddle = Math.sin(env.t * 2.2) * 8;
  ell(c, tx - 34, ty + 30 + paddle * 0.4, 20, 9, '#6a9b72');
  ell(c, tx + 36, ty + 30 - paddle * 0.4, 20, 9, '#6a9b72');

  // Fish: a striped angel, a school of small ones, a seahorse.
  fish(c, 120, 130, 1.15, L('angel', '#e8b13c', '#7ad9c9'), 1, '#2c3540');
  fish(c, 492, 108, 0.95, '#d96a7a', -1, '#f6efdd');
  const school = L('school', 7, 5);
  for (let i = 0; i < school; i++) {
    const fx = 196 + (i % 4) * 44 + Math.sin(env.t * 0.9 + i) * 5;
    const fy = 84 + Math.floor(i / 4) * 36 + Math.cos(env.t * 1.1 + i * 2) * 4;
    fish(c, fx, fy, 0.55, '#9ad4e8', 1);
  }
  fish(c, 150, 262, 0.8, '#e88a3a', 1, '#f6efdd');
  fish(c, 470, 252, 0.85, '#7a9bb5', -1);
  // Seahorse by the weed; its colour lies.
  const shx = 404, shy = 300 + Math.sin(env.t * 1.3) * 5;
  c.strokeStyle = L('seahorse', '#e8c94a', '#d96a7a');
  c.lineWidth = 10;
  c.lineCap = 'round';
  c.beginPath();
  c.moveTo(shx, shy - 34);
  c.quadraticCurveTo(shx + 16, shy - 10, shx + 4, shy + 14);
  c.quadraticCurveTo(shx - 6, shy + 34, shx + 10, shy + 40);
  c.stroke();
  circ(c, shx + 4, shy - 40, 10, L('seahorse', '#e8c94a', '#d96a7a'));
  poly(c, [[shx + 10, shy - 44], [shx + 26, shy - 40], [shx + 10, shy - 34]], L('seahorse', '#e8c94a', '#d96a7a'));
  circ(c, shx + 7, shy - 43, 2.2, '#14202c');
  // Dorsal fin and belly rings, so it reads as a seahorse, not a worm.
  ell(c, shx - 8, shy - 6, 12, 7, L('seahorse', '#d9b83a', '#c95a7a'));
  c.strokeStyle = 'rgba(90,60,20,0.45)';
  c.lineWidth = 2.4;
  for (const dy of [-22, -8, 6, 20]) {
    c.beginPath();
    c.moveTo(shx - 2, shy + dy);
    c.lineTo(shx + 12, shy + dy + 3);
    c.stroke();
  }
  // Jellyfish drifting top right.
  const jx = 548, jy = 168 + Math.sin(env.t * 0.7) * 10;
  c.fillStyle = L('jelly', 'rgba(214,160,220,0.75)', 'rgba(122,217,201,0.75)');
  c.beginPath();
  c.arc(jx, jy, 24, Math.PI, 0);
  c.closePath();
  c.fill();
  c.strokeStyle = L('jelly', 'rgba(214,160,220,0.6)', 'rgba(122,217,201,0.6)');
  c.lineWidth = 3.4;
  for (let i = -2; i <= 2; i++) {
    c.beginPath();
    c.moveTo(jx + i * 9, jy + 2);
    c.quadraticCurveTo(jx + i * 9 + Math.sin(env.t * 2 + i) * 6, jy + 26, jx + i * 9, jy + 48);
    c.stroke();
  }
  // Treasure chest on the sand; the lid is open in one printing.
  rect(c, 262, 376, 80, 40, '#7a5a40');
  rect(c, 262, 376, 80, 8, '#5f4630');
  if (L('chest', false, true)) {
    poly(c, [[262, 376], [250, 338], [330, 330], [342, 376]], '#8a6a4a');
    ell(c, 302, 374, 34, 10, '#e8c94a');
    circ(c, 282, 368, 6, '#f7e26a');
    circ(c, 318, 366, 6, '#f7e26a');
  } else {
    poly(c, [[262, 376], [302, 352], [342, 376]], '#8a6a4a');
  }
  rect(c, 294, 384, 16, 20, '#c9a24a');
  // Starfish on the sand; one fewer in the copy.
  const starsN = L('starfish', 3, 2);
  const starAt = [[196, 398], [386, 404], [470, 392]];
  for (let i = 0; i < starsN; i++) {
    const [sx, sy] = starAt[i];
    c.fillStyle = '#e88a5a';
    c.beginPath();
    for (let k = 0; k < 10; k++) {
      const a = k * Math.PI / 5 - Math.PI / 2;
      const rad = k % 2 ? 7 : 16;
      const px = sx + Math.cos(a) * rad, py = sy + Math.sin(a) * rad * 0.8;
      k ? c.lineTo(px, py) : c.moveTo(px, py);
    }
    c.closePath();
    c.fill();
  }
  // Bubbles rising in columns.
  const br = rng(157);
  for (let i = 0; i < 26; i++) {
    const colX = [110, 300, 500][i % 3] + (br() - 0.5) * 36;
    const y = PH - ((br() * PH + env.t * (30 + br() * 26)) % PH);
    circ(c, colX + Math.sin(env.t * 2 + i) * 4, y, 2.4 + br() * 3.6, 'rgba(220,242,250,0.5)');
  }
  // The sign on the glass, and the cat watching from the dry side.
  sign(c, 222, 22, 160, L('sign', 'THE DEEP END', 'DEEP END'), 'rgba(18,58,86,0.85)', '#cfe8f2', 16);
  rect(c, 0, 404, PW, 16, 'rgba(10,30,44,0.55)');
  if (L('cat', false, true)) cat(c, 96, 416, 0.8, '#0d141c', 'walk');
  else cat(c, 96, 416, 0.8, '#0d141c', 'sit');
  grain(c, 101);
}

export const snow = {
  id: 'snow', name: 'Snow Village', mood: 'moonlit', short: 'Snow',
  paint: paintSnow,
  diffs: [
    { id: 'scarf', x: 410, y: 332, r: 40, msg: "the snowman's scarf changed colour" },
    { id: 'sign', x: 105, y: 344, r: 46, msg: 'the fair sign lost a word' },
    { id: 'cat', x: 486, y: 308, r: 34, msg: 'the cat set off through the snow' },
    { id: 'baubles', x: 196, y: 276, r: 48, msg: 'baubles went missing from the pine' },
    { id: 'clock', x: 302, y: 112, r: 32, msg: 'the church clock jumped' },
    { id: 'carrot', x: 426, y: 312, r: 28, msg: "the snowman's nose shrank" },
    { id: 'sled', x: 388, y: 366, r: 38, msg: 'the sled changed colour' },
    { id: 'window', x: 104, y: 258, r: 32, msg: 'a cottage window lit up' },
    { id: 'lamp', x: 250, y: 306, r: 30, msg: 'a village lamp went out' },
    { id: 'prints', x: 252, y: 402, r: 48, msg: 'footprints faded from the snow' },
  ],
};

export const aquarium = {
  id: 'aquarium', name: 'Aquarium', mood: 'the deep end', short: 'Aquarium',
  paint: paintAquarium,
  diffs: [
    { id: 'sign', x: 302, y: 38, r: 40, msg: 'the tank sign lost a word' },
    { id: 'shell', x: 302, y: 196, r: 46, msg: "the turtle's shell changed colour" },
    { id: 'angel', x: 120, y: 130, r: 40, msg: 'the angelfish changed colour' },
    { id: 'chest', x: 302, y: 372, r: 46, msg: 'the treasure chest opened' },
    { id: 'cat', x: 96, y: 394, r: 34, msg: 'the cat set off along the glass' },
    { id: 'school', x: 262, y: 102, r: 52, msg: 'two fish left the school' },
    { id: 'coral', x: 96, y: 362, r: 42, msg: 'the coral changed colour' },
    { id: 'seahorse', x: 408, y: 300, r: 38, msg: 'the seahorse changed colour' },
    { id: 'starfish', x: 333, y: 400, r: 52, msg: 'a starfish went missing' },
    { id: 'jelly', x: 548, y: 184, r: 40, msg: 'the jellyfish changed colour' },
  ],
};
