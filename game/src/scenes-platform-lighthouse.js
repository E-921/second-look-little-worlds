// scenes-platform-lighthouse.js — postcards 12 and 16: the night platform
// with the mail train in, and the lighthouse standing in weather.

import {
  PW, PH, lier, sky, moon, stars, cloud, house, lamp, cat, person, sign,
  clockFace, water, boat, gull, steam, bench, rect, circ, ell, poly, line,
  rr, grain, rng,
} from './paint.js';

function paintPlatform(c, env) {
  const L = lier(env);
  sky(c, '#232c4c', '#4a4468', 300);
  stars(c, 109, 80, 170);
  moon(c, 548, 56, 22, '#2c3358');
  // Station building behind the platform.
  rect(c, 330, 96, 274, 150, '#6e5560');
  poly(c, [[320, 98], [467, 56], [614, 98]], '#3f3049');
  for (let i = 0; i < 4; i++) {
    const wx = 356 + i * 62;
    const lit = i === 2 ? L('window', true, false) : i !== 1;
    rect(c, wx, 128, 34, 52, lit ? '#ffd97a' : '#2e3550');
    line(c, wx + 17, 128, wx + 17, 180, 'rgba(30,30,40,0.5)', 2.4);
  }
  sign(c, 356, 196, 222, L('sign', 'PLATFORM 2 · NIGHT MAIL', 'PLATFORM 2'), '#274b4b', '#f6efdd', 15);
  // Canopy over the platform.
  poly(c, [[300, 246], [604, 246], [604, 262], [316, 262]], '#37505e');
  for (const px of [340, 452, 564]) line(c, px, 262, px, 336, '#2c3540', 6);

  // The train, left, breathing steam.
  rect(c, 0, 176, 316, 104, L('train', '#37573d', '#5d3a52'));
  rect(c, 0, 176, 316, 16, '#2c2c3c');
  rect(c, 0, 262, 316, 10, '#c9a24a');
  for (let i = 0; i < 5; i++) {
    const wx = 22 + i * 58;
    const lit = i === 3 ? L('coach', true, false) : i !== 1;
    rr(c, wx, 202, 40, 44, 6);
    c.fillStyle = lit ? '#ffd97a' : '#2e3550';
    c.fill();
    if (lit && i === 0) { circ(c, wx + 20, 228, 9, '#8a5a40'); ell(c, wx + 20, 246, 13, 8, '#5d3a52'); }
  }
  // Locomotive nose and chimney at the right end of the train.
  rect(c, 252, 150, 64, 130, '#2c2c3c');
  rect(c, 272, 118, 24, 36, '#2c2c3c');
  steam(c, 284, 112, env.t, 5, 1.15);
  circ(c, 316, 252, 13, '#ffd97a');
  circ(c, 316, 252, 24, 'rgba(255,217,122,0.3)');
  for (const wx of [44, 116, 188, 272]) {
    circ(c, wx, 292, 17, '#1c1c26');
    circ(c, wx, 292, 7, '#6e7a8a');
  }
  // Destination board on the coach side.
  sign(c, 96, 252, 124, L('board', 'NORTHBOUND', 'SOUTHBOUND'), '#f6efdd', '#2c3540', 14);

  // Platform surface, tracks, benches, luggage.
  rect(c, 0, 306, PW, 54, '#7a6a72');
  rect(c, 0, 306, PW, 8, '#e8e2d2');
  rect(c, 0, 360, PW, PH - 360, '#3a3444');
  for (const ry of [378, 402]) rect(c, 0, ry, PW, 5, '#9aa4ae');
  for (let i = 0; i < 11; i++) rect(c, 12 + i * 56, 366, 34, 44, '#4a3a34');
  bench(c, 392, 322, '#5f4630');
  bench(c, 500, 322, '#5f4630');
  // Suitcases stacked by the bench; one fewer in the copy.
  const cases = L('cases', 3, 2);
  const caseCols = ['#8a5a40', '#37505e', '#7a3b4a'];
  for (let i = 0; i < cases; i++) {
    rr(c, 452, 330 - i * 24, 52, 23, 4);
    c.fillStyle = caseCols[i];
    c.fill();
    rect(c, 452, 338 - i * 24, 52, 4, 'rgba(0,0,0,0.25)');
    line(c, 470, 330 - i * 24, 470, 322 - i * 24, '#2c3540', 3);
    line(c, 486, 330 - i * 24, 486, 322 - i * 24, '#2c3540', 3);
  }
  // Clock under the canopy and the signal at the platform end.
  line(c, 452, 262, 452, 278, '#2c3540', 4);
  clockFace(c, 452, 300, 21, 11, L('clock', 47, 17));
  line(c, 588, 360, 588, 282, '#2c3540', 6);
  rr(c, 574, 238, 28, 52, 8);
  c.fillStyle = '#1c2430';
  c.fill();
  circ(c, 588, 252, 8, L('signal', '#c94a3a', '#3a3f47'));
  circ(c, 588, 276, 8, L('signal', '#3a3f47', '#4dba6a'));
  // Poster on the building wall.
  rect(c, 344, 252, 52, 72, '#e8dcc2');
  circ(c, 370, 278, 16, L('poster', '#e8a13c', '#2f6f8f'));
  poly(c, [[352, 312], [370, 292], [388, 312]], '#37573d');
  rect(c, 352, 314, 36, 5, '#5f4630');
  lamp(c, 356, 360, true, 0.95);
  person(c, 420, 360, 0.95, '#4a3a52', '#2c3540');
  if (L('cat', false, true)) cat(c, 528, 322, 0.9, '#101318', 'walk');
  else cat(c, 528, 322, 0.9, '#101318', 'sit');
  grain(c, 79);
}

function paintLighthouse(c, env) {
  const L = lier(env);
  sky(c, '#3d4a63', '#8a97a8', 300);
  cloud(c, 120, 56, 1.1, 'rgba(70,80,100,0.9)');
  cloud(c, 330, 38, 0.9, 'rgba(70,80,100,0.85)');
  cloud(c, 520, 74, 1.0, 'rgba(80,90,110,0.9)');
  // Rain, slanting the same in both printings.
  const r = rng(127);
  c.strokeStyle = 'rgba(220,232,240,0.4)';
  c.lineWidth = 1.8;
  for (let i = 0; i < 70; i++) {
    const x = (r() * (PW + 80) + env.t * 130) % (PW + 80) - 40;
    const y = (r() * PH + env.t * 260) % PH;
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(x - 5, y + 15);
    c.stroke();
  }
  water(c, 286, '#4a6a7a', '#27394a', 31, 'rgba(230,240,245,0.5)');
  // Whitecaps.
  const wr = rng(131);
  c.strokeStyle = 'rgba(246,250,252,0.75)';
  c.lineWidth = 3;
  for (let i = 0; i < 26; i++) {
    const x = wr() * PW, y = 300 + wr() * 104;
    c.beginPath();
    c.arc(x, y, 9 + wr() * 12, Math.PI * 1.08, Math.PI * 1.92);
    c.stroke();
  }
  // Rocks.
  poly(c, [[150, 420], [196, 330], [268, 306], [352, 330], [392, 420]], '#4a4a55');
  poly(c, [[196, 330], [268, 306], [300, 360], [230, 386]], '#5d5d6a');
  poly(c, [[420, 420], [462, 356], [524, 366], [556, 420]], '#42424e');
  ell(c, 268, 404, 120, 16, 'rgba(246,250,252,0.5)');
  ell(c, 486, 408, 70, 12, 'rgba(246,250,252,0.45)');

  // The lighthouse: tapered tower, stripes, gallery, lamp room.
  const tx = 268;
  poly(c, [[tx - 44, 330], [tx - 30, 128], [tx + 30, 128], [tx + 44, 330]], '#f2ead8');
  const stripe = L('stripes', '#c94a3a', '#37505e');
  poly(c, [[tx - 40, 272], [tx + 40, 272], [tx + 37, 232], [tx - 37, 232]], stripe);
  poly(c, [[tx - 34, 192], [tx + 34, 192], [tx + 32, 156], [tx - 32, 156]], stripe);
  rect(c, tx - 42, 116, 84, 12, '#2c3540');
  for (let i = 0; i < 7; i++) line(c, tx - 38 + i * 13, 116, tx - 38 + i * 13, 102, '#2c3540', 3);
  rect(c, tx - 24, 76, 48, 28, '#ffd97a');
  line(c, tx, 76, tx, 104, '#2c3540', 4);
  poly(c, [[tx - 30, 78], [tx, 48], [tx + 30, 78]], '#2c3540');
  circ(c, tx, 90, 10, '#fff3c4');
  // The beam sweeps; its angle is a function of the shared clock only.
  const beamA = Math.sin(env.t * 0.45) * 0.5;
  for (const dir of [1, -1]) {
    const a = dir > 0 ? beamA : Math.PI - beamA;
    const ex = tx + Math.cos(a) * 330, ey = 90 + Math.sin(a) * 330;
    const grad = c.createLinearGradient(tx, 90, ex, ey);
    grad.addColorStop(0, 'rgba(255,240,190,0.5)');
    grad.addColorStop(1, 'rgba(255,240,190,0)');
    c.fillStyle = grad;
    c.beginPath();
    c.moveTo(tx, 90);
    c.lineTo(ex, ey - 42);
    c.lineTo(ex, ey + 42);
    c.closePath();
    c.fill();
  }
  // Tower windows and door.
  rect(c, tx - 8, 206, 16, 24, L('towerWin', '#ffd97a', '#2e3550'));
  rect(c, tx - 8, 292, 16, 24, '#ffd97a');
  rr(c, tx - 13, 330 - 44, 26, 44, 12);
  c.fillStyle = L('door', '#37505e', '#b5452f');
  c.fill();

  // Keeper's cottage on the rocks.
  house(c, 356, 300, 104, 76, '#e8e2d2', L('roof', '#8a3b34', '#37573d'), {
    cols: 2, rows: 1, lit: (i) => i === 0 ? true : L('cottage', false, true),
  });
  rect(c, 428, 272, 18, 30, '#8a6a5a');
  steam(c, 437, 266, env.t, 3, 0.8);
  // Washing line by the cottage, snapping in the wind.
  line(c, 356, 318, 300, 330, 'rgba(240,235,220,0.6)', 2);
  poly(c, [[330, 324], [352, 320], [350, 342], [328, 344]], L('washing', '#e8e2d2', '#d96a7a'));

  // A boat riding the swell; its sail lies.
  const bob = Math.sin(env.t * 1.4) * 5;
  boat(c, 104, 344 + bob, 0.95, '#5d3a2e', null, L('sail', '#f2ead8', '#e8a13c'));
  // Buoy with a bell.
  const by = 388 + Math.sin(env.t * 1.7 + 2) * 4;
  poly(c, [[500, by], [532, by], [524, by - 26], [508, by - 26]], L('buoy', '#c94a3a', '#e8b13c'));
  rect(c, 504, by - 18, 24, 6, '#f6efdd');
  circ(c, 516, by - 32, 6, '#c9a24a');
  gull(c, 150 + Math.sin(env.t * 0.6) * 22, 120, 1.1, env.t, 0);
  gull(c, 470 + Math.cos(env.t * 0.5) * 18, 96, 0.9, env.t, 2);
  sign(c, 44, 376, 132, L('sign', 'KEEP OFF ROCKS', 'KEEP OFF'), '#8a3b34', '#f6efdd', 14);
  line(c, 110, 406, 110, 420, '#5f4630', 5);
  if (L('cat', false, true)) cat(c, 330, 376, 0.9, '#14161c', 'walk');
  else cat(c, 330, 376, 0.9, '#14161c', 'sit');
  grain(c, 89);
}

export const platform = {
  id: 'platform', name: 'Night Platform', mood: 'midnight', short: 'Platform',
  paint: paintPlatform,
  diffs: [
    { id: 'sign', x: 467, y: 210, r: 52, msg: 'the platform sign lost its train' },
    { id: 'train', x: 140, y: 222, r: 52, msg: 'the train changed colour' },
    { id: 'board', x: 158, y: 266, r: 44, msg: 'the train is going the other way' },
    { id: 'cat', x: 528, y: 300, r: 34, msg: 'the cat set off down the platform' },
    { id: 'signal', x: 588, y: 264, r: 34, msg: 'the signal turned green' },
    { id: 'clock', x: 452, y: 300, r: 32, msg: 'the platform clock jumped' },
    { id: 'cases', x: 478, y: 308, r: 40, msg: 'a suitcase went missing' },
    { id: 'window', x: 497, y: 154, r: 36, msg: 'a station window went dark' },
    { id: 'coach', x: 216, y: 224, r: 34, msg: 'a coach window went dark' },
    { id: 'poster', x: 370, y: 284, r: 38, msg: 'the poster sun changed colour' },
  ],
};

export const lighthouse = {
  id: 'lighthouse', name: 'Lighthouse', mood: 'in weather', short: 'Light',
  paint: paintLighthouse,
  diffs: [
    { id: 'stripes', x: 268, y: 214, r: 52, msg: 'the lighthouse stripes changed colour' },
    { id: 'sign', x: 110, y: 390, r: 46, msg: 'the warning sign lost a word' },
    { id: 'sail', x: 122, y: 302, r: 44, msg: 'the boat sail changed colour' },
    { id: 'cat', x: 330, y: 354, r: 36, msg: 'the cat set off over the rocks' },
    { id: 'cottage', x: 428, y: 332, r: 36, msg: 'a cottage window lit up' },
    { id: 'buoy', x: 516, y: 372, r: 34, msg: 'the buoy changed colour' },
    { id: 'towerWin', x: 268, y: 218, r: 30, msg: 'a tower window went dark' },
    { id: 'washing', x: 340, y: 332, r: 30, msg: 'the washing changed colour' },
    { id: 'roof', x: 408, y: 288, r: 40, msg: 'the cottage roof changed colour' },
    { id: 'door', x: 268, y: 308, r: 30, msg: 'the tower door changed colour' },
  ],
};
