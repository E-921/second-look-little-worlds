// Second Look: sixteen living postcards, each printed twice with a
// few quiet lies in the copy. Ring every difference before the clock
// runs out, through the campaign, the daily postcard or mastery.
// Hold Space and the two pictures blink against each other, so the
// lies flicker; a find refills the blink meter.

import { W, H, PANEL_W, PANEL_H, drawFrame } from './hud.js';
import { newGame, startScene, tick, sceneOf, activeDiffs } from './state.js';
import { attachInput } from './input.js';
import { applyShot } from './shots.js';
import { soundTick } from './audio.js';
import { postcardFinish } from './paint.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const g = newGame();
startScene(g, 0);

const shot = new URLSearchParams(location.search).get('shot');
if (shot) applyShot(g, shot);

// Each picture renders to its own offscreen postcard every frame, so
// the magnifier can lift a true enlarged crop of the same painting.
const panelCanvases = [0, 1].map(() => {
  const c = document.createElement('canvas');
  c.width = PANEL_W; c.height = PANEL_H;
  return c;
});

function paintPanels() {
  const scene = sceneOf(g);
  const all = new Set(activeDiffs(g).map((diff) => diff.id));
  const none = new Set();
  // Blink-compare: both pictures show the same version, swapping fast,
  // so only the differences move.
  let left = none, right = all;
  if (g.blinking && g.blinkMeter > 0 && g.mode === 'hunt') {
    const phase = Math.floor(g.t * 2.6) % 2 === 0;
    left = phase ? none : all;
    right = phase ? none : all;
  }
  scene.paint(panelCanvases[0].getContext('2d'), left, g.t);
  scene.paint(panelCanvases[1].getContext('2d'), right, g.t);
  for (const panel of panelCanvases) {
    postcardFinish(panel.getContext('2d'), PANEL_W, PANEL_H, 900 + g.scene * 37);
  }
}

let scale = 1, offsetX = 0, offsetY = 0;
function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.floor(window.innerWidth * dpr);
  canvas.height = Math.floor(window.innerHeight * dpr);
  scale = Math.min(canvas.width / W, canvas.height / H);
  offsetX = (canvas.width - W * scale) / 2;
  offsetY = (canvas.height - H * scale) / 2;
}
window.addEventListener('resize', resize);
resize();

attachInput(canvas, g, (e) => {
  const rect = canvas.getBoundingClientRect();
  const px = (e.clientX - rect.left) * (canvas.width / rect.width);
  const py = (e.clientY - rect.top) * (canvas.height / rect.height);
  return { x: (px - offsetX) / scale, y: (py - offsetY) / scale };
});

let last = performance.now();
let lastWholeSecond = -1;
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (!shot) tick(g, dt);
  else g.t += dt * 0.25;
  if (g.mode === 'hunt' && g.timeLeft <= 10.5) {
    const whole = Math.ceil(g.timeLeft);
    if (whole !== lastWholeSecond) { lastWholeSecond = whole; soundTick(g.muted); }
  }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = '#f2e8d5';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.setTransform(scale, 0, 0, scale, offsetX, offsetY);
  paintPanels();
  drawFrame(ctx, g, panelCanvases);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
