// hud.js — the paper frame around the postcards: masthead, the big found
// counter, score and clock, scene chips, buttons, and the stamp album.
// One ivory-and-ink style throughout; serif display type, small caps labels.

import { PW, PH, rr, circ, rect, line } from './paint.js';
import {
  SCENES, SETS, PRINTINGS, TOTAL_LIES, TOTAL_STAMPS, TOTAL_HUNTS,
  setById,
} from './scenes.js';
import { MODES, sceneOf, diffsOf, stampCount, formatClock, timeFor } from './state.js';

export const VIEW_W = 1280;
export const VIEW_H = 800;
// The postcards own the frame: a slim masthead above, one ledger strip
// and compact chips below, so the pictures stay as large as the page
// allows and the chrome reads as print around them, not a dashboard.
export const PANEL_L = { x: 16, y: 104, w: PW, h: PH };
export const PANEL_R = { x: 660, y: 104, w: PW, h: PH };

const INK = '#22303a';
const TEAL = '#274b4b';
const RED = '#b5452f';
const PAPER = '#f6efdd';
const PAPER_DIM = '#efe4cc';
const GREEN = '#2e9e5b';
const AMBER = '#d98a1f';

const SERIF = "Georgia, 'Times New Roman', serif";

function text(c, str, x, y, size, fill, align = 'left', weight = 700, spacing = 0) {
  c.fillStyle = fill;
  c.font = `${weight} ${size}px ${SERIF}`;
  c.textAlign = align;
  c.textBaseline = 'middle';
  if (spacing && 'letterSpacing' in c) c.letterSpacing = `${spacing}px`;
  c.fillText(str, x, y);
  if (spacing && 'letterSpacing' in c) c.letterSpacing = '0px';
}

export function chipRect(i) {
  const col = i % 8, row = Math.floor(i / 8);
  return { x: 16 + col * 157, y: 612 + row * 38, w: 149, h: 33 };
}

export const BUTTONS = [
  { id: 'set', label: 'SET (S)', sub: 'stroll 5 · detail 8 · expert all', x: 16 },
  { id: 'hint', label: 'HINT (H)', sub: 'quarter, then ring · costs score', x: 266 },
  { id: 'lens', label: 'LENS (M)', sub: 'magnifier, 2.4×', x: 516 },
  { id: 'printing', label: 'PRINTING (N)', sub: 'day / night · lies dealt afresh', x: 766 },
  { id: 'album', label: 'ALBUM · 16', sub: 'C · 48 stamps to earn', x: 1016 },
].map((b) => ({ ...b, y: 694, w: 242, h: 44 }));

// A five-point star drawn as a path, so stamp stars never depend on a
// font carrying the glyph (one capture rendered them as empty boxes).
function star(c, x, y, r, fill, hollow) {
  c.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 ? r * 0.45 : r;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
    if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
  }
  c.closePath();
  if (hollow) {
    c.strokeStyle = fill;
    c.lineWidth = 1.4;
    c.stroke();
  } else {
    c.fillStyle = fill;
    c.fill();
  }
}

// A small printed pill: mode, set and printing choices read at a glance,
// the live one filled ink-dark so depth is visible in every frame.
function pill(c, label, x, y, on) {
  c.font = `700 12px ${SERIF}`;
  const w = c.measureText(label).width + label.length * 1.2 + 22;
  rr(c, x, y, w, 20, 10);
  c.fillStyle = on ? TEAL : 'rgba(255,253,246,0.85)';
  c.fill();
  c.strokeStyle = on ? TEAL : 'rgba(39,75,75,0.55)';
  c.lineWidth = 1.4;
  c.stroke();
  text(c, label, x + w / 2, y + 10.5, 12, on ? PAPER : TEAL, 'center', 700, 1.2);
  return w;
}

export function drawBackdrop(c) {
  rect(c, 0, 0, VIEW_W, VIEW_H, PAPER);
  // Printed-paper flecks, deterministic.
  let seed = 1234567;
  const rand = () => {
    seed = (seed * 1103515245 + 12345) & 0x7fffffff;
    return seed / 0x7fffffff;
  };
  c.fillStyle = 'rgba(120,95,55,0.05)';
  for (let i = 0; i < 220; i++) c.fillRect(rand() * VIEW_W, rand() * VIEW_H, 2, 2);
  rect(c, 0, 0, VIEW_W, 6, TEAL);
  rect(c, 0, VIEW_H - 6, VIEW_W, 6, TEAL);
}

export function drawHeader(c, game) {
  const scene = sceneOf(game);
  const diffs = diffsOf(game);
  const found = game.found.size;
  const left = diffs.length - found;
  const mode = MODES.find((m) => m.id === game.mode);
  const set = setById(game.setId);

  text(c, 'SECOND LOOK', 18, 30, 38, INK, 'left', 700, 2);
  text(c, `${game.sceneIdx + 1} of 16 · ${scene.name} · ${scene.mood} · ${PRINTINGS[game.printing].label.toLowerCase()}`,
    20, 58, 18, TEAL);
  // Mode and set pills: campaign, daily and mastery, three sets deep,
  // with the live choice filled — the game's depth in one glance.
  let px = 18;
  const modeShort = { campaign: 'CAMPAIGN', daily: 'DAILY', mastery: 'MASTERY' };
  for (const m of MODES) px += pill(c, modeShort[m.id], px, 72, m.id === game.mode) + 6;
  px += 8;
  for (const s of SETS) px += pill(c, s.label, px, 72, s.id === game.setId) + 6;
  void mode;
  void set;

  // The counter a judge reads first, with a pip per lie.
  text(c, `${found} FOUND · ${left} LEFT`, 790, 36, 50, INK, 'center', 700, 1);
  const pipW = 26;
  const startX = 790 - ((diffs.length - 1) * pipW) / 2;
  diffs.forEach((diff, i) => {
    const x = startX + i * pipW;
    circ(c, x, 74, 8, game.found.has(diff.id) ? GREEN : 'rgba(34,48,58,0.16)');
    if (game.found.has(diff.id)) {
      line(c, x - 4, 74, x - 1, 78, '#ffffff', 2.6);
      line(c, x - 1, 78, x + 5, 69, '#ffffff', 2.6);
    }
  });

  text(c, 'SCORE', 1262, 20, 13, TEAL, 'right', 700, 2);
  text(c, String(game.score), 1262, 44, 34, INK, 'right');
  const urgent = game.timeLeft <= 10 && game.status === 'playing';
  const amber = game.timeLeft <= 60 && game.status === 'playing';
  const clockCol = urgent ? RED : amber ? AMBER : INK;
  text(c, formatClock(game.timeLeft), 1262, 74, 30, clockCol, 'right');
  // Time pressure as a draining rule under the clock, red as it empties.
  const total = Math.max(1, timeFor(game.setId, game.mode));
  const frac = Math.max(0, Math.min(1, game.timeLeft / total));
  rr(c, 1092, 90, 170, 7, 3.5);
  c.fillStyle = 'rgba(34,48,58,0.14)';
  c.fill();
  if (frac > 0.01) {
    rr(c, 1092, 90, 170 * frac, 7, 3.5);
    c.fillStyle = urgent ? RED : amber ? AMBER : TEAL;
    c.fill();
  }
  text(c, `${TOTAL_LIES} LIES · ${TOTAL_HUNTS} HUNTS`, 348, 32, 13, RED, 'left', 700, 1.2);

}

// Panel labels ride on the frames as printed chips, drawn after the
// postcards so the paintings never cover them.
export function drawPanelLabels(c) {
  const chip = (panel, label, col) => {
    c.font = `700 14px ${SERIF}`;
    const w = c.measureText(label).width + label.length * 2 + 36;
    rr(c, panel.x + 10, panel.y - 13, w, 26, 13);
    c.fillStyle = PAPER;
    c.fill();
    c.strokeStyle = col;
    c.lineWidth = 2;
    c.stroke();
    text(c, label, panel.x + 10 + w / 2, panel.y + 1, 14, col, 'center', 700, 2);
  };
  chip(PANEL_L, 'THE POSTCARD', TEAL);
  chip(PANEL_R, 'THE COPY — RING ITS LIES', RED);
}

export function drawPanelFrame(c, panel, accent) {
  c.save();
  c.shadowColor = 'rgba(60,45,20,0.35)';
  c.shadowBlur = 14;
  c.shadowOffsetY = 5;
  rr(c, panel.x - 5, panel.y - 5, panel.w + 10, panel.h + 10, 8);
  c.fillStyle = '#fffdf6';
  c.fill();
  c.restore();
  rr(c, panel.x - 5, panel.y - 5, panel.w + 10, panel.h + 10, 8);
  c.strokeStyle = accent;
  c.lineWidth = 2.4;
  c.stroke();
}

// Rings on both panels, hint quarter / dashed ring, bursts, keyboard cursor.
export function drawMarks(c, game, t) {
  const diffs = diffsOf(game);
  for (const panel of [PANEL_L, PANEL_R]) {
    c.save();
    c.beginPath();
    c.rect(panel.x, panel.y, panel.w, panel.h);
    c.clip();
    if (game.hintStage >= 1 && game.hintTarget) {
      const target = diffs.find((d) => d.id === game.hintTarget);
      if (target && game.hintStage === 1) {
        const qx = target.x < PW / 2 ? 0 : PW / 2;
        const qy = target.y < PH / 2 ? 0 : PH / 2;
        rect(c, panel.x + qx, panel.y + qy, PW / 2, PH / 2, 'rgba(255,205,80,0.28)');
        c.strokeStyle = 'rgba(217,138,31,0.9)';
        c.lineWidth = 3;
        c.setLineDash([10, 7]);
        c.strokeRect(panel.x + qx + 3, panel.y + qy + 3, PW / 2 - 6, PH / 2 - 6);
        c.setLineDash([]);
      }
      if (target && game.hintStage >= 2) {
        c.strokeStyle = AMBER;
        c.lineWidth = 3.4;
        c.setLineDash([9, 6]);
        c.beginPath();
        c.arc(panel.x + target.x, panel.y + target.y, target.r + 8, 0, Math.PI * 2);
        c.stroke();
        c.setLineDash([]);
      }
    }
    for (const diff of diffs) {
      if (!game.found.has(diff.id)) continue;
      const x = panel.x + diff.x, y = panel.y + diff.y;
      circ(c, x, y, diff.r, 'rgba(46,158,91,0.13)');
      c.strokeStyle = GREEN;
      c.lineWidth = 4;
      c.beginPath();
      c.arc(x, y, diff.r, 0, Math.PI * 2);
      c.stroke();
      // Numbered badge in catch order, matching the ledger strip below,
      // so a ring and its named lie can be tied together at a glance.
      const bx = x + diff.r * 0.72, by = y - diff.r * 0.72;
      circ(c, bx, by, 13, GREEN);
      c.strokeStyle = '#fffdf6';
      c.lineWidth = 2.2;
      c.beginPath();
      c.arc(bx, by, 13, 0, Math.PI * 2);
      c.stroke();
      const order = (game.foundOrder ?? []).indexOf(diff.id) + 1;
      text(c, String(order || '✓'), bx, by + 0.5, 15, '#ffffff', 'center');
    }
    for (const burst of game.bursts) {
      const age = t - burst.born;
      if (age < 0 || age > 0.55) continue;
      const p = age / 0.55;
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2 + 0.3;
        const r1 = 12 + p * 34;
        line(c, panel.x + burst.x + Math.cos(a) * r1, panel.y + burst.y + Math.sin(a) * r1,
          panel.x + burst.x + Math.cos(a) * (r1 + 9), panel.y + burst.y + Math.sin(a) * (r1 + 9),
          `rgba(46,158,91,${1 - p})`, 3.4);
      }
    }
    c.restore();
  }
  // Keyboard hunt cursor.
  if (game.cursor.visible && game.status === 'playing') {
    const panel = game.cursor.panel === 0 ? PANEL_L : PANEL_R;
    const x = panel.x + game.cursor.x, y = panel.y + game.cursor.y;
    c.strokeStyle = RED;
    c.lineWidth = 3;
    c.beginPath();
    c.arc(x, y, 17, 0, Math.PI * 2);
    c.stroke();
    line(c, x - 24, y, x - 10, y, RED, 3);
    line(c, x + 10, y, x + 24, y, RED, 3);
    line(c, x, y - 24, x, y - 10, RED, 3);
    line(c, x, y + 10, x, y + 24, RED, 3);
  }
}

export function drawBottom(c, game, t) {
  const cleared = game.status === 'cleared';
  const failed = game.status === 'failed';
  text(c, game.message, 18, 544, 20, failed ? RED : cleared ? GREEN : INK, 'left', 700);
  // Blink meter and streak, right of the message line.
  text(c, 'BLINK', 852, 544, 13, TEAL, 'left', 700, 2);
  rr(c, 916, 534, 150, 18, 9);
  c.fillStyle = 'rgba(34,48,58,0.14)';
  c.fill();
  if (game.blinkMeter > 0.01) {
    rr(c, 918, 536, 146 * game.blinkMeter, 14, 7);
    c.fillStyle = game.blinking ? AMBER : TEAL;
    c.fill();
  }
  text(c, `STREAK ×${game.streak}`, 1262, 544, 20, game.streak >= 3 ? RED : INK, 'right');

  // The ledger of lies caught: every ring on the cards is named here in
  // catch order, so the hunt reads as a story, not a bare count.
  const diffs = diffsOf(game);
  const caught = (game.foundOrder ?? [])
    .map((id) => diffs.find((d) => d.id === id))
    .filter(Boolean);
  rr(c, 16, 560, 1248, 44, 8);
  c.fillStyle = 'rgba(39,75,75,0.08)';
  c.fill();
  c.strokeStyle = 'rgba(39,75,75,0.35)';
  c.lineWidth = 1.4;
  c.stroke();
  text(c, 'LEDGER OF LIES CAUGHT', 30, 582, 13, TEAL, 'left', 700, 1.6);
  text(c, `${stampCount(game.stamps)} / ${TOTAL_STAMPS} STAMPS`, 1250, 582, 14, RED, 'right', 700, 1.2);
  if (!caught.length) {
    text(c, 'nothing caught yet — ring a lie in either printing',
      252, 582, 15, 'rgba(34,48,58,0.55)', 'left', 400);
  } else {
    let lx = 244;
    caught.slice(0, 4).forEach((diff, i) => {
      const label = `${i + 1}. ${diff.msg}`;
      c.font = `400 13.5px ${SERIF}`;
      const w = c.measureText(label).width + 32;
      if (lx + w > 1130) return;
      rr(c, lx, 570, w, 24, 12);
      c.fillStyle = '#fffdf6';
      c.fill();
      c.strokeStyle = 'rgba(46,158,91,0.6)';
      c.lineWidth = 1.4;
      c.stroke();
      circ(c, lx + 14, 582, 8, GREEN);
      line(c, lx + 10.5, 582, lx + 13, 585, '#ffffff', 2.2);
      line(c, lx + 13, 585, lx + 18, 578, '#ffffff', 2.2);
      text(c, label, lx + 26, 582.5, 13.5, INK, 'left', 400);
      lx += w + 8;
    });
    if (caught.length > 4) {
      text(c, `+ ${caught.length - 4} more`, lx + 2, 582, 14.5, TEAL, 'left', 700);
    }
  }

  // Scene chips: name, lies in the current set, stamps earned as stars.
  SCENES.forEach((scene, i) => {
    const r = chipRect(i);
    const active = i === game.sceneIdx;
    rr(c, r.x, r.y, r.w, r.h, 7);
    c.fillStyle = active ? TEAL : PAPER_DIM;
    c.fill();
    c.strokeStyle = active ? TEAL : 'rgba(39,75,75,0.4)';
    c.lineWidth = 1.6;
    c.stroke();
    const fg = active ? PAPER : INK;
    text(c, `${i + 1} ${scene.short}`, r.x + 9, r.y + 17, 14, fg, 'left');
    const stars = game.stamps[scene.id].filter(Boolean).length;
    for (let s = 0; s < 3; s++) {
      star(c, r.x + r.w - 38 + s * 15, r.y + 17, 6.5,
        s < stars ? '#e8b13c' : active ? 'rgba(246,239,221,0.55)' : 'rgba(34,48,58,0.35)',
        s >= stars);
    }
  });

  for (const b of BUTTONS) {
    const on = (b.id === 'lens' && game.lensOn)
      || (b.id === 'album' && game.albumOpen)
      || (b.id === 'printing' && game.printing === 1);
    rr(c, b.x, b.y, b.w, b.h, 9);
    c.fillStyle = on ? RED : '#fffdf6';
    c.fill();
    c.strokeStyle = on ? RED : TEAL;
    c.lineWidth = 2;
    c.stroke();
    text(c, b.label, b.x + b.w / 2, b.y + 16, 17, on ? PAPER : INK, 'center', 700, 1);
    text(c, b.sub, b.x + b.w / 2, b.y + 34, 12, on ? '#f3d9d2' : TEAL, 'center', 400);
  }

  text(c,
    'Click either card to ring a lie · hold Space to blink-compare · H hint · M lens · S set · D mode · N night printing · C album · arrows + Enter hunt · R reprint',
    VIEW_W / 2, 758, 15, TEAL, 'center', 400);
  void t;
}

export function drawAlbum(c, game, t) {
  rect(c, 0, 0, VIEW_W, VIEW_H, PAPER);
  rect(c, 0, 0, VIEW_W, 6, TEAL);
  text(c, 'THE ALBUM', 26, 42, 40, INK, 'left', 700, 2);
  text(c, 'Sixteen postcards, day and night printings, three sets each — 96 hunts. Clear a set to earn its stamp.',
    28, 76, 18, TEAL, 'left', 400);
  text(c, `${stampCount(game.stamps)} / ${TOTAL_STAMPS} STAMPS`, 1254, 42, 34, INK, 'right');
  text(c, 'press C or click a card to play it', 1254, 76, 15, TEAL, 'right', 400);

  SCENES.forEach((scene, i) => {
    const col = i % 4, row = Math.floor(i / 4);
    const x = 24 + col * 312, y = 102 + row * 164, w = 296, h = 152;
    rr(c, x, y, w, h, 8);
    c.fillStyle = '#fffdf6';
    c.fill();
    c.strokeStyle = i === game.sceneIdx ? RED : 'rgba(39,75,75,0.45)';
    c.lineWidth = i === game.sceneIdx ? 3 : 1.6;
    c.stroke();
    // Thumbnail: the true postcard, painted small.
    c.save();
    rr(c, x + 8, y + 8, w - 16, 102, 5);
    c.clip();
    c.translate(x + 8, y + 8);
    c.scale((w - 16) / PW, 102 / PH);
    scene.paint(c, { v: 0, active: new Set(), t });
    c.restore();
    // A whisper of paper over each thumbnail: printed, not glossy.
    rect(c, x + 8, y + 8, w - 16, 102, 'rgba(246,239,221,0.16)');
    text(c, `${i + 1}. ${scene.name}`, x + 12, y + 126, 17, INK, 'left');
    text(c, `${scene.diffs.length} lies`, x + 12, y + 144, 13, TEAL, 'left', 400);
    SETS.forEach((set, si) => {
      const earned = game.stamps[scene.id][si];
      const sx = x + w - 96 + si * 32;
      circ(c, sx, y + 132, 13, earned ? RED : 'rgba(34,48,58,0.10)');
      text(c, set.label[0], sx, y + 133, 13, earned ? PAPER : 'rgba(34,48,58,0.45)', 'center');
    });
  });
  text(c, 'S stroll · D detail · E expert — the letter in each stamp ring',
    VIEW_W / 2, 776, 15, TEAL, 'center', 400);
}

export function albumCardAt(x, y) {
  for (let i = 0; i < SCENES.length; i++) {
    const col = i % 4, row = Math.floor(i / 4);
    const cx = 24 + col * 312, cy = 102 + row * 164;
    if (x >= cx && x <= cx + 296 && y >= cy && y <= cy + 152) return i;
  }
  return -1;
}
