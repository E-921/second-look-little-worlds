// Frame, panels, markers and overlays. The cover shot has to read at a
// glance when shrunk, so the counter, the rings and the clock are big.

import { SCENES, TOTAL_DIFFS } from './scenes.js';
import { sceneOf, remaining, hintDiff, sceneSeconds, activeDiffs } from './state.js';

export const W = 1280, H = 800;
export const PANEL_W = 600, PANEL_H = 560;
export const PANELS = [
  { x: 24, y: 104, label: 'THE POSTCARD' },
  { x: 656, y: 104, label: 'THE COPY' },
];

const INK = '#342f36', DIM = '#7a6a58', BG = '#f2e8d5', CARD = '#fffaf0';
const GOLD = '#b8741e', GREEN = '#1e7a52', RED = '#c0392b';

export function modeLabel(g) {
  if (g.playMode === 'daily') return 'DAILY POSTCARD';
  if (g.playMode === 'mastery') return 'MASTERY · NO HINTS · ×1.5';
  return '16-POSTCARD CAMPAIGN';
}

export function buttons(g) {
  const list = [
    { id: 'set', x: 634, y: 696, w: 148, h: 74, label: `SET: ${g.setName.toUpperCase()}` },
    { id: 'hint', x: 790, y: 696, w: 148, h: 74, label: g.playMode === 'mastery' ? 'NO HINTS' : 'HINT (H)' },
    { id: 'lens', x: 946, y: 696, w: 148, h: 74, label: g.magnifier ? 'LENS ON' : 'LENS (M)' },
    { id: 'album', x: 1102, y: 696, w: 154, h: 74, label: 'ALBUM · 16' },
  ];
  SCENES.forEach((s, i) => {
    list.push({ id: `scene-${i}`, x: 24 + (i % 8) * 74, y: 696 + Math.floor(i / 8) * 40, w: 68, h: 34, label: `${i + 1}` });
  });
  if (g.mode === 'cleared') list.push({ id: 'next', x: 520, y: 560, w: 240, h: 58, label: 'NEXT POSTCARD' });
  if (g.mode === 'timedout') list.push({ id: 'retry', x: 520, y: 560, w: 240, h: 58, label: 'HUNT AGAIN' });
  if (g.mode === 'campaign') list.push({ id: 'again', x: 520, y: 620, w: 240, h: 58, label: 'PLAY AGAIN' });
  if (g.mode === 'dailyDone') list.push({ id: 'again', x: 520, y: 560, w: 240, h: 58, label: 'CAMPAIGN' });
  return list;
}

function roundRect(c, x, y, w, h, r, fill, stroke) {
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  if (fill) { c.fillStyle = fill; c.fill(); }
  if (stroke) { c.strokeStyle = stroke; c.lineWidth = 2; c.stroke(); }
}

function text(c, str, x, y, size, col, align = 'left', bold = true) {
  c.fillStyle = col;
  c.font = `${bold ? 'bold ' : ''}${size}px Georgia, serif`;
  c.textAlign = align; c.textBaseline = 'middle';
  c.fillText(str, x, y);
}

function clockText(seconds) {
  const s = Math.ceil(seconds);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

export function drawFrame(c, g, panelCanvases) {
  c.fillStyle = BG;
  c.fillRect(0, 0, W, H);
  if (g.showCollection) { drawCollection(c, g); return; }
  // header
  text(c, 'SECOND LOOK', 24, 26, 32, INK);
  text(c, `${g.scene + 1} of ${SCENES.length} · ${sceneOf(g).name} · ${sceneOf(g).grade}`, 24, 56, 20, DIM);
  text(c, `${modeLabel(g)} · ${g.setName.toUpperCase()} SET`, 24, 79, 15, GOLD);
  const left = remaining(g);
  roundRect(c, 446, 8, 388, 76, 14, CARD, GOLD);
  text(c, `${g.found.size} FOUND · ${left} LEFT`, 640, 38, 38, GOLD, 'center');
  const total = activeDiffs(g).length;
  for (let i = 0; i < total; i++) {
    c.beginPath();
    c.arc(640 - (total - 1) * 16 + i * 32, 67, 9, 0, Math.PI * 2);
    c.fillStyle = i < g.found.size ? GREEN : 'rgba(52,47,54,0.20)';
    c.fill();
  }
  text(c, `SCORE ${g.score}`, 1256, 28, 27, INK, 'right');
  const urgent = g.timeLeft <= 15 && g.mode === 'hunt';
  const warming = g.timeLeft <= 45 && g.mode === 'hunt';
  text(c, clockText(g.timeLeft), 1256, 57, 32, urgent ? RED : warming ? GOLD : INK, 'right');
  text(c, `${TOTAL_DIFFS} LIES · 16 POSTCARDS`, 1256, 80, 17, GOLD, 'right');
  // time bar across the top of the panels
  const frac = Math.max(0, g.timeLeft / sceneSeconds(g));
  roundRect(c, 24, 92, 1232, 7, 4, 'rgba(52,47,54,0.16)');
  roundRect(c, 24, 92, 1232 * frac, 7, 4, urgent ? RED : GOLD);
  // panels
  PANELS.forEach((panel, side) => {
    c.save();
    roundRect(c, panel.x - 4, panel.y - 4, PANEL_W + 8, PANEL_H + 8, 12, '#fffaf0', 'rgba(52,47,54,0.35)');
    c.beginPath();
    c.roundRect(panel.x, panel.y, PANEL_W, PANEL_H, 8);
    c.clip();
    c.drawImage(panelCanvases[side], panel.x, panel.y);
    drawMarkers(c, g, panel, side);
    c.restore();
    roundRect(c, panel.x + 10, panel.y + 10, 122, 25, 7, 'rgba(20,16,12,0.62)');
    text(c, panel.label, panel.x + 71, panel.y + 23, 13.5, '#f4ead2', 'center');
  });
  if (g.blinking && g.blinkMeter > 0) {
    roundRect(c, 540, 122, 200, 38, 10, 'rgba(20,16,12,0.85)', GOLD);
    text(c, 'BLINK COMPARE', 640, 142, 19, GOLD, 'center');
  }
  drawMagnifier(c, g, panelCanvases);
  drawBottom(c, g);
  if (g.mode !== 'hunt') drawOverlay(c, g);
}

function drawMarkers(c, g, panel, side) {
  const scene = sceneOf(g);
  // hint quadrant glow, then the dashed ring
  const hint = hintDiff(g);
  if (hint && g.hintStage >= 1 && g.mode === 'hunt') {
    const qx = hint.x < PANEL_W / 2 ? 0 : PANEL_W / 2;
    const qy = hint.y < PANEL_H / 2 ? 0 : PANEL_H / 2;
    c.fillStyle = 'rgba(232,163,61,0.24)';
    c.fillRect(panel.x + qx, panel.y + qy, PANEL_W / 2, PANEL_H / 2);
    c.strokeStyle = 'rgba(184,116,30,0.95)'; c.lineWidth = 5;
    c.strokeRect(panel.x + qx + 3, panel.y + qy + 3, PANEL_W / 2 - 6, PANEL_H / 2 - 6);
  }
  if (hint && g.hintStage >= 2 && g.mode === 'hunt') {
    c.strokeStyle = GOLD; c.lineWidth = 4;
    c.setLineDash([12, 9]);
    c.beginPath();
    c.arc(panel.x + hint.x, panel.y + hint.y, hint.r + 14 + Math.sin(g.t * 5) * 4, 0, Math.PI * 2);
    c.stroke();
    c.setLineDash([]);
  }
  // found rings on both pictures
  for (const diff of activeDiffs(g)) {
    const found = g.found.has(diff.id);
    if (!found && g.mode !== 'timedout') continue;
    const x = panel.x + diff.x, y = panel.y + diff.y;
    const rr = Math.max(19, Math.min(27, diff.r * 0.48));
    if (found) {
      c.strokeStyle = 'rgba(255,250,240,0.95)'; c.lineWidth = 6.5;
      c.beginPath(); c.arc(x, y, rr, 0, Math.PI * 2); c.stroke();
      c.strokeStyle = GREEN; c.lineWidth = 3.5;
      c.beginPath(); c.arc(x, y, rr, 0, Math.PI * 2); c.stroke();
      // tiny check riding the ring edge, so the find reads at a glance
      const cx = x + rr * 0.72, cy = y - rr * 0.72;
      c.fillStyle = GREEN;
      c.beginPath(); c.arc(cx, cy, 8, 0, Math.PI * 2); c.fill();
      c.strokeStyle = '#fffaf0'; c.lineWidth = 2.4; c.lineCap = 'round';
      c.beginPath();
      c.moveTo(cx - 4, cy); c.lineTo(cx - 1, cy + 3.4); c.lineTo(cx + 4.4, cy - 3.6);
      c.stroke();
    } else {
      c.strokeStyle = RED; c.lineWidth = 3.5;
      c.setLineDash([9, 7]);
      c.beginPath(); c.arc(x, y, rr, 0, Math.PI * 2); c.stroke();
      c.setLineDash([]);
    }
  }
  // find burst and miss ripple
  for (const m of g.marks) {
    const age = g.t - m.at;
    const x = panel.x + m.x, y = panel.y + m.y;
    c.globalAlpha = Math.max(0, 1 - age / 0.75);
    c.strokeStyle = '#ffe9a8'; c.lineWidth = 4;
    c.beginPath(); c.arc(x, y, Math.min(34, 22 + age * 30), 0, Math.PI * 2); c.stroke();
    if (age < 0.5) { // eight-ray burst, gone before it can hide the lie
      c.strokeStyle = GOLD; c.lineWidth = 3; c.lineCap = 'round';
      for (let k = 0; k < 8; k++) {
        const a = k * Math.PI / 4 + 0.4, r0 = Math.min(36, 28 + age * 26);
        c.beginPath();
        c.moveTo(x + Math.cos(a) * r0, y + Math.sin(a) * r0);
        c.lineTo(x + Math.cos(a) * (r0 + 11), y + Math.sin(a) * (r0 + 11));
        c.stroke();
      }
    }
    if (side === m.side) {
      roundRect(c, x - 42, y - 62 - age * 26, 84, 34, 9, 'rgba(20,16,12,0.88)', GOLD);
      text(c, `+${m.points}`, x, y - 44 - age * 26, 25, '#ffe9a8', 'center');
    }
    c.globalAlpha = 1;
  }
  for (const m of g.misses) {
    if (m.side !== side) continue;
    const age = g.t - m.at;
    const x = panel.x + m.x, y = panel.y + m.y;
    c.globalAlpha = Math.max(0, 1 - age / 0.9);
    c.strokeStyle = RED; c.lineWidth = 5; c.lineCap = 'round';
    c.beginPath();
    c.moveTo(x - 14, y - 14); c.lineTo(x + 14, y + 14);
    c.moveTo(x + 14, y - 14); c.lineTo(x - 14, y + 14);
    c.stroke();
    c.globalAlpha = 1;
  }
  // keyboard crosshair
  if (g.cursor.side === side && g.mode === 'hunt' && !g.mouse) {
    const x = panel.x + g.cursor.x, y = panel.y + g.cursor.y;
    c.strokeStyle = GOLD; c.lineWidth = 3;
    c.beginPath(); c.arc(x, y, 22, 0, Math.PI * 2); c.stroke();
    c.beginPath();
    c.moveTo(x - 30, y); c.lineTo(x - 10, y);
    c.moveTo(x + 10, y); c.lineTo(x + 30, y);
    c.moveTo(x, y - 30); c.lineTo(x, y - 10);
    c.moveTo(x, y + 10); c.lineTo(x, y + 30);
    c.stroke();
  }
}

function drawMagnifier(c, g, panelCanvases) {
  if (!g.magnifier || !g.mouse || g.mode !== 'hunt') return;
  const { x, y } = g.mouse;
  const side = x >= PANELS[1].x ? 1 : 0;
  const panel = PANELS[side];
  const px = x - panel.x, py = y - panel.y;
  if (px < 0 || py < 0 || px > PANEL_W || py > PANEL_H) return;
  const R = 72, zoom = 2.4;
  c.save();
  c.beginPath(); c.arc(x, y, R, 0, Math.PI * 2); c.clip();
  c.fillStyle = '#efe3c8';
  c.fillRect(x - R, y - R, R * 2, R * 2);
  c.drawImage(panelCanvases[side],
    px - R / zoom, py - R / zoom, (R * 2) / zoom, (R * 2) / zoom,
    x - R, y - R, R * 2, R * 2);
  c.restore();
  c.strokeStyle = '#1c1611'; c.lineWidth = 7;
  c.beginPath(); c.arc(x, y, R, 0, Math.PI * 2); c.stroke();
  c.strokeStyle = GOLD; c.lineWidth = 4;
  c.beginPath(); c.arc(x, y, R, 0, Math.PI * 2); c.stroke();
  c.strokeStyle = '#8a6238'; c.lineWidth = 10; c.lineCap = 'round';
  c.beginPath();
  c.moveTo(x + R * 0.74, y + R * 0.74);
  c.lineTo(x + R * 1.08, y + R * 1.08);
  c.stroke();
  roundRect(c, x - R - 6, y + R - 14, 52, 26, 8, 'rgba(20,16,12,0.88)', GOLD);
  text(c, '2.4×', x - R + 20, y + R, 16, GOLD, 'center');
}

function drawStars(c, x, y, earned, size = 7) {
  for (let i = 0; i < 3; i++) {
    const cx = x + i * (size * 2 + 3);
    c.beginPath();
    for (let k = 0; k < 10; k++) {
      const a = -Math.PI / 2 + k * Math.PI / 5;
      const rad = k % 2 === 0 ? size : size * 0.45;
      const px = cx + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
      if (k === 0) c.moveTo(px, py); else c.lineTo(px, py);
    }
    c.closePath();
    if (i < earned) { c.fillStyle = GOLD; c.fill(); }
    else { c.strokeStyle = 'rgba(122,106,88,0.6)'; c.lineWidth = 1.2; c.stroke(); }
  }
}

function drawBottom(c, g) {
  const msg = g.t < g.messageUntil ? g.message : sceneOf(g).blurb;
  text(c, msg, 24, 682, 20, INK);
  if (g.streak >= 2) text(c, `STREAK ×${g.streak}`, 1256, 682, 20, GOLD, 'right');
  // blink meter
  text(c, 'BLINK', 1000, 682, 16, DIM, 'right');
  roundRect(c, 1010, 675, 86, 14, 7, 'rgba(52,47,54,0.16)');
  roundRect(c, 1010, 675, 86 * Math.min(1, g.blinkMeter / 8), 14, 7, GOLD);
  for (const b of buttons(g)) {
    if (b.id === 'next' || b.id === 'retry' || b.id === 'again') continue;
    const sceneIndex = b.id.startsWith('scene-') ? Number(b.id.slice(6)) : -1;
    const locked = sceneIndex >= g.unlocked;
    const active = sceneIndex === g.scene;
    roundRect(c, b.x, b.y, b.w, b.h, 10, active ? '#f2d9ae' : CARD, active ? GOLD : 'rgba(52,47,54,0.30)');
    if (sceneIndex >= 0) {
      const stars = g.results[sceneIndex]?.stars || 0;
      text(c, `${sceneIndex + 1}`, b.x + 13, b.y + b.h / 2 + 1, 19, locked ? DIM : INK, 'center');
      if (locked) text(c, '—', b.x + 46, b.y + b.h / 2 + 1, 14, DIM, 'center');
      else if (stars) drawStars(c, b.x + 29, b.y + b.h / 2, stars, 6);
      else text(c, `${SCENES[sceneIndex].diffs.length} lies`, b.x + 47, b.y + b.h / 2 + 1, 11.5, DIM, 'center');
    } else {
      const sub = { set: 'stroll · detail · expert', hint: 'quarter, then the ring',
        lens: '2.4× magnifier', album: '48 set stamps' }[b.id];
      text(c, b.label, b.x + b.w / 2, b.y + 27, 18, INK, 'center');
      if (sub) text(c, sub, b.x + b.w / 2, b.y + 52, 12.5, DIM, 'center', false);
    }
  }
  text(c, 'Click either picture to ring a lie · hold SPACE to blink-compare · H hint · M lens · S set (stroll/detail/expert) · D mode · C album · arrows + Enter',
    640, 786, 14.5, DIM, 'center', false);
}

function drawOverlay(c, g) {
  c.fillStyle = 'rgba(16,12,9,0.62)';
  c.fillRect(0, 100, W, 590);
  const tall = g.mode === 'campaign';
  roundRect(c, tall ? 230 : 340, tall ? 130 : 210, tall ? 820 : 600, tall ? 560 : 430, 18, CARD, GOLD);
  if (g.mode === 'cleared') {
    const r = g.results[g.scene];
    text(c, 'POSTCARD CLEARED', 640, 262, 38, GOLD, 'center');
    drawStars(c, 603, 312, r.stars, 17);
    text(c, `${r.diffs} differences · ${clockText(r.secondsLeft)} to spare · ${r.wrong} wrong · ${r.hints} hints`,
      640, 362, 22, INK, 'center');
    text(c, `Time bonus +${r.bonus} · Score ${g.score}`, 640, 402, 22, DIM, 'center');
    text(c, `Next: ${SCENES[g.scene + 1].name}, ${SCENES[g.scene + 1].diffs.length} differences.`,
      640, 452, 21, INK, 'center');
  } else if (g.mode === 'timedout') {
    text(c, 'TIME', 640, 262, 44, RED, 'center');
    text(c, `${remaining(g)} still hiding, ringed in red.`, 640, 322, 24, INK, 'center');
    text(c, 'Study them a second. They will move house, not town.', 640, 368, 20, DIM, 'center', false);
    text(c, `Score ${g.score} · best streak ×${Math.max(g.bestStreak, 1)}`, 640, 420, 21, INK, 'center');
  } else if (g.mode === 'dailyDone') {
    const r = g.results[g.scene];
    text(c, 'DAILY POSTCARD DONE', 640, 262, 38, GOLD, 'center');
    drawStars(c, 603, 312, r.stars, 17);
    text(c, `${r.name} · ${r.diffs} differences · ${clockText(r.secondsLeft)} to spare`,
      640, 362, 22, INK, 'center');
    text(c, `Time bonus +${r.bonus} · Score ${g.score} · a new postcard tomorrow`,
      640, 402, 21, DIM, 'center');
  } else {
    text(c, 'ALL SIXTEEN POSTCARDS', 640, 182, 38, GOLD, 'center');
    text(c, `${TOTAL_DIFFS} differences found · score ${g.score}`, 640, 226, 23, INK, 'center');
    g.results.forEach((r, i) => {
      if (!r) return;
      const colX = i < 8 ? 272 : 662;
      const rowY = 262 + (i % 8) * 38;
      text(c, `${i + 1}. ${r.name}`, colX, rowY, 19, INK);
      drawStars(c, colX + 232, rowY, r.stars, 8);
      text(c, `${clockText(r.secondsLeft)} left`, colX + 360, rowY, 17, DIM, 'right');
    });
    const stars = g.results.reduce((n, r) => n + (r?.stars || 0), 0);
    text(c, stars >= 32 ? 'Eyes like a lighthouse keeper.' : stars >= 22 ? 'Sharp. The cat is impressed.' : 'Cleared, with the cat\'s help.',
      640, 566, 22, GOLD, 'center');
  }
  for (const b of buttons(g)) {
    if (!['next', 'retry', 'again'].includes(b.id)) continue;
    roundRect(c, b.x, b.y, b.w, b.h, 12, GOLD);
    text(c, b.label, b.x + b.w / 2, b.y + b.h / 2, 21, '#241a10', 'center');
  }
}

// The album: every postcard as a real thumbnail with its three set
// stamps (Stroll / Detail / Expert), so depth is shown, not claimed.
function drawCollection(c, g) {
  text(c, 'THE ALBUM', 24, 36, 36, INK);
  text(c, `${TOTAL_DIFFS} lies across sixteen postcards · stamps for stroll, detail and expert sets`,
    24, 70, 19, DIM, 'left', false);
  const earned = Object.values(g.stamps).reduce((n, s) => n + Object.keys(s).length, 0);
  text(c, `${earned} / 48 STAMPS`, 1256, 40, 26, GOLD, 'right');
  SCENES.forEach((scene, i) => {
    const col = i % 4, row = Math.floor(i / 4);
    const x = 24 + col * 312, y = 92 + row * 162, w = 296, h = 118;
    c.save();
    c.beginPath(); c.roundRect(x, y, w, h, 10); c.clip();
    c.translate(x, y - 62);
    c.scale(w / 600, w / 600);
    scene.paint(c, new Set(), 7.4);
    c.restore();
    roundRect(c, x, y, w, h, 10, null, i === g.scene ? GOLD : 'rgba(52,47,54,0.35)');
    text(c, `${i + 1}. ${scene.name}`, x + 4, y + h + 18, scene.name.length > 18 ? 14.5 : 17, INK);
    text(c, `${scene.diffs.length} lies`, x + w - 62, y + h + 18, 14, DIM, 'right', false);
    const stamps = g.stamps[scene.id] || {};
    ['stroll', 'detail', 'expert'].forEach((set, j) => {
      const sx = x + w - 46 + j * 17, sy = y + h + 18;
      c.beginPath(); c.arc(sx, sy, 8, 0, Math.PI * 2);
      c.fillStyle = stamps[set] ? GREEN : 'rgba(52,47,54,0.14)'; c.fill();
      text(c, set[0].toUpperCase(), sx, sy + 1, 10, stamps[set] ? '#fffaf0' : DIM, 'center');
    });
  });
  text(c, 'C or ALBUM to return to the hunt · S changes the set · every postcard hides stroll, detail and expert lies',
    640, 768, 16, DIM, 'center', false);
}
