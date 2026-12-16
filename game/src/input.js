// input.js — mouse and keyboard: clicking either card, the chips and
// buttons, holding Space to blink-compare, and the arrows-plus-Enter hunt
// for players who would rather not touch the mouse.

import { VIEW_W, VIEW_H, PANEL_L, PANEL_R, BUTTONS, chipRect, albumCardAt } from './hud.js';
import { PW, PH } from './paint.js';
import {
  clickLocal, useHint, cycleSet, cycleMode, startScene, nextScene,
  togglePrinting,
} from './state.js';

function toView(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (event.clientX - rect.left) * VIEW_W / rect.width,
    y: (event.clientY - rect.top) * VIEW_H / rect.height,
  };
}

function panelAt(x, y) {
  for (const [index, panel] of [PANEL_L, PANEL_R].entries()) {
    if (x >= panel.x && x <= panel.x + panel.w && y >= panel.y && y <= panel.y + panel.h) {
      return { index, lx: x - panel.x, ly: y - panel.y };
    }
  }
  return null;
}

export function attachInput(canvas, game, hooks) {
  game.mouse = { x: -100, y: -100, inside: false };
  game.cursor.visible = false;

  canvas.addEventListener('pointermove', (event) => {
    const p = toView(canvas, event);
    game.mouse.x = p.x;
    game.mouse.y = p.y;
    game.mouse.inside = true;
  });
  canvas.addEventListener('pointerleave', () => { game.mouse.inside = false; });

  canvas.addEventListener('pointerdown', (event) => {
    hooks.unlockAudio();
    const p = toView(canvas, event);
    if (game.albumOpen) {
      const idx = albumCardAt(p.x, p.y);
      if (idx >= 0) {
        game.albumOpen = false;
        startScene(game, idx);
        hooks.ui();
      } else {
        game.albumOpen = false;
        hooks.ui();
      }
      return;
    }
    const hit = panelAt(p.x, p.y);
    if (hit) {
      game.cursor.visible = false;
      const wasPlaying = game.status === 'playing';
      const result = clickLocal(game, hit.lx, hit.ly);
      hooks.result(result, wasPlaying);
      return;
    }
    for (let i = 0; i < 16; i++) {
      const r = chipRect(i);
      if (p.x >= r.x && p.x <= r.x + r.w && p.y >= r.y && p.y <= r.y + r.h) {
        startScene(game, i);
        hooks.ui();
        return;
      }
    }
    for (const b of BUTTONS) {
      if (p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h) {
        pressButton(game, b.id, hooks);
        return;
      }
    }
    // Clicking the mode pills cycles the mode, same as D.
    if (p.x < 360 && p.y > 70 && p.y < 94) {
      cycleMode(game);
      hooks.ui();
    }
  });

  window.addEventListener('keydown', (event) => {
    const key = event.key.toLowerCase();
    if (key === ' ' || key.startsWith('arrow') || key === 'tab') event.preventDefault();
    hooks.unlockAudio();
    if (key === ' ') {
      if (!event.repeat && game.blinkMeter > 0.05 && game.status === 'playing') {
        game.blinking = true;
        hooks.blink();
      }
      return;
    }
    if (key === 'h') { hooks.result(useHint(game), true); return; }
    if (key === 'm') { game.lensOn = !game.lensOn; hooks.ui(); return; }
    if (key === 's') { cycleSet(game); hooks.ui(); return; }
    if (key === 'd') { cycleMode(game); hooks.ui(); return; }
    if (key === 'n') { togglePrinting(game); hooks.ui(); return; }
    if (key === 'c') { game.albumOpen = !game.albumOpen; hooks.ui(); return; }
    if (key === 'r') { startScene(game, game.sceneIdx); hooks.ui(); return; }
    if (key === 'tab') {
      game.cursor.visible = true;
      game.cursor.panel = game.cursor.panel === 0 ? 1 : 0;
      return;
    }
    if (key.startsWith('arrow')) {
      game.cursor.visible = true;
      const step = event.shiftKey ? 42 : 14;
      if (key === 'arrowleft') game.cursor.x -= step;
      if (key === 'arrowright') game.cursor.x += step;
      if (key === 'arrowup') game.cursor.y -= step;
      if (key === 'arrowdown') game.cursor.y += step;
      game.cursor.x = Math.max(8, Math.min(PW - 8, game.cursor.x));
      game.cursor.y = Math.max(8, Math.min(PH - 8, game.cursor.y));
      return;
    }
    if (key === 'enter') {
      if (game.status === 'cleared') { nextScene(game); hooks.ui(); return; }
      if (game.status === 'failed') { startScene(game, game.sceneIdx); hooks.ui(); return; }
      game.cursor.visible = true;
      hooks.result(clickLocal(game, game.cursor.x, game.cursor.y), true);
    }
  });

  window.addEventListener('keyup', (event) => {
    if (event.key === ' ') game.blinking = false;
  });
}

function pressButton(game, id, hooks) {
  if (id === 'set') { cycleSet(game); hooks.ui(); }
  else if (id === 'hint') hooks.result(useHint(game), true);
  else if (id === 'lens') { game.lensOn = !game.lensOn; hooks.ui(); }
  else if (id === 'printing') { togglePrinting(game); hooks.ui(); }
  else if (id === 'album') { game.albumOpen = !game.albumOpen; hooks.ui(); }
}
