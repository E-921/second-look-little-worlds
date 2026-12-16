// main.js — boot and the frame loop: paint both postcards from one shared
// clock (so gulls, steam and the lighthouse beam can never betray a lie),
// lay the paper HUD over them, and keep stamps between visits.

import { PW, PH, rr, circ } from './paint.js';
import { newGame, sceneOf, diffsOf, tick, emptyStamps, stampCount } from './state.js';
import { SCENES } from './scenes.js';
import {
  VIEW_W, VIEW_H, PANEL_L, PANEL_R,
  drawBackdrop, drawHeader, drawPanelFrame, drawPanelLabels, drawMarks, drawBottom, drawAlbum,
} from './hud.js';
import { attachInput } from './input.js';
import { applyShot, SHOT_TIME } from './shots.js';
import {
  ensureAudio, playFound, playMiss, playHint, playClick, playBlink,
  playTick, playClear, playFail,
} from './audio.js';

const STAMP_KEY = 'second-look-stamps-v1';

function loadStamps() {
  try {
    const raw = localStorage.getItem(STAMP_KEY);
    if (!raw) return emptyStamps();
    const parsed = JSON.parse(raw);
    const stamps = emptyStamps();
    for (const scene of SCENES) {
      if (Array.isArray(parsed[scene.id])) {
        stamps[scene.id] = [0, 1, 2].map((i) => Boolean(parsed[scene.id][i]));
      }
    }
    return stamps;
  } catch {
    return emptyStamps();
  }
}

function saveStamps(game) {
  try {
    localStorage.setItem(STAMP_KEY, JSON.stringify(game.stamps));
  } catch {
    // Private browsing and the like: stamps simply live for the session.
  }
}

const canvas = document.getElementById('game');
canvas.width = VIEW_W;
canvas.height = VIEW_H;
const c = canvas.getContext('2d');

const game = newGame(loadStamps());
const shotName = new URLSearchParams(location.search).get('shot');
if (shotName) applyShot(game, shotName);

let savedStampCount = stampCount(game.stamps);

attachInput(canvas, game, {
  unlockAudio: () => ensureAudio(),
  ui: () => playClick(),
  blink: () => playBlink(),
  result: (result) => {
    if (!result) return;
    if (result.type === 'found') {
      playFound(game.streak);
      if (game.status === 'cleared') playClear();
    } else if (result.type === 'miss') {
      playMiss();
      if (game.status === 'failed') playFail();
    } else if (result.type === 'hint') {
      playHint(result.stage);
    }
  },
});

function paintPanel(panel, variant, t) {
  const scene = sceneOf(game);
  const active = new Set(diffsOf(game).map((d) => d.id));
  c.save();
  rr(c, panel.x, panel.y, panel.w, panel.h, 4);
  c.clip();
  c.translate(panel.x, panel.y);
  scene.paint(c, { v: variant, active, t });
  if (game.printing === 1) {
    // The night printing: one indigo wash and the same fixed stars over
    // both cards, so the light changes and no lie is betrayed by it.
    c.fillStyle = 'rgba(24,32,86,0.34)';
    c.fillRect(0, 0, PW, PH);
    c.fillStyle = 'rgba(255,244,200,0.85)';
    let seed = 987654321;
    const rand = () => {
      seed = (seed * 1103515245 + 12345) & 0x7fffffff;
      return seed / 0x7fffffff;
    };
    for (let i = 0; i < 70; i++) {
      const sx = rand() * PW, sy = rand() * PH * 0.55, sr = 0.8 + rand() * 1.6;
      c.beginPath();
      c.arc(sx, sy, sr, 0, Math.PI * 2);
      c.fill();
    }
    // A printed moon in the corner of each card, identical on both.
    c.fillStyle = '#f4e3ae';
    c.beginPath();
    c.arc(PW - 52, 48, 21, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = 'rgba(24,32,86,0.55)';
    c.beginPath();
    c.arc(PW - 42, 42, 18, 0, Math.PI * 2);
    c.fill();
  }
  c.restore();
}

const lensCanvas = document.createElement('canvas');
lensCanvas.width = VIEW_W;
lensCanvas.height = VIEW_H;

function drawLens() {
  if (!game.lensOn || !game.mouse || !game.mouse.inside || game.albumOpen) return;
  const { x, y } = game.mouse;
  const radius = 92;
  const zoom = 2.4;
  const lctx = lensCanvas.getContext('2d');
  lctx.clearRect(0, 0, VIEW_W, VIEW_H);
  lctx.drawImage(canvas, 0, 0);
  c.save();
  c.beginPath();
  c.arc(x, y, radius, 0, Math.PI * 2);
  c.clip();
  const src = (radius * 2) / zoom;
  c.drawImage(lensCanvas, x - src / 2, y - src / 2, src, src,
    x - radius, y - radius, radius * 2, radius * 2);
  c.restore();
  c.strokeStyle = '#274b4b';
  c.lineWidth = 5;
  c.beginPath();
  c.arc(x, y, radius, 0, Math.PI * 2);
  c.stroke();
  c.strokeStyle = '#b5452f';
  c.lineWidth = 2;
  c.beginPath();
  c.arc(x, y, radius - 5, 0, Math.PI * 2);
  c.stroke();
  circ(c, x, y, 3, 'rgba(181,69,47,0.8)');
}

function render(t) {
  drawBackdrop(c);
  if (game.albumOpen) {
    drawAlbum(c, game, t);
    return;
  }
  drawHeader(c, game);
  drawPanelFrame(c, PANEL_L, '#274b4b');
  drawPanelFrame(c, PANEL_R, '#b5452f');
  paintPanel(PANEL_L, 0, t);
  // Blink-compare: the copy flashes back to the true printing, so lies
  // jump. Both panels share t, so honest motion never jumps.
  const blinkPhase = game.blinking && Math.floor(t / 0.28) % 2 === 1;
  paintPanel(PANEL_R, blinkPhase ? 0 : 1, t);
  drawMarks(c, game, t);
  drawPanelLabels(c);
  drawBottom(c, game, t);
  drawLens();
}

let last = performance.now() / 1000;
function frame(nowMs) {
  const now = nowMs / 1000;
  const dt = Math.min(0.1, now - last);
  last = now;
  const events = tick(game, dt);
  for (const event of events) {
    if (event === 'tick') playTick();
    if (event === 'failed') playFail();
  }
  const count = stampCount(game.stamps);
  if (count !== savedStampCount) {
    savedStampCount = count;
    if (!game.shot) saveStamps(game);
  }
  game.bursts = game.bursts.filter((b) => now - b.born < 0.6);
  render(game.shot ? SHOT_TIME : now);
  requestAnimationFrame(frame);
}

void PW;
void PH;
requestAnimationFrame(frame);
