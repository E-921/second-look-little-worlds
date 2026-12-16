// Mouse and keyboard: click either picture to mark, hold Space to
// blink-compare, H for a hint, M for the lens, arrows plus Enter
// for a keyboard-only hunt.

import { PANELS, PANEL_W, PANEL_H, buttons } from './hud.js';
import { markAt, useHint, startScene, cyclePlayMode, setPlayMode, cycleSet } from './state.js';
import { SCENES } from './scenes.js';
import { soundFound, soundMiss, soundHint, soundCleared } from './audio.js';

export function attachInput(canvas, g, toLogical) {
  const status = document.getElementById('status');
  const announce = () => { if (status) status.textContent = g.message; };

  function act(action) {
    if (action === 'hint') {
      if (useHint(g)) soundHint(g.muted);
    } else if (action === 'lens') {
      g.magnifier = !g.magnifier;
    } else if (action === 'set') {
      cycleSet(g);
    } else if (action === 'album') {
      g.showCollection = !g.showCollection;
    } else if (action === 'mode') {
      cyclePlayMode(g);
    } else if (action === 'next') {
      startScene(g, Math.min(SCENES.length - 1, g.scene + 1));
    } else if (action === 'retry') {
      startScene(g, g.scene);
    } else if (action === 'again') {
      if (g.mode === 'dailyDone') {
        setPlayMode(g, 'campaign');
      } else {
        g.score = 0; g.results = []; g.unlocked = SCENES.length;
        g.playMode = 'campaign';
        startScene(g, 0);
      }
    } else if (action.startsWith('scene-')) {
      const i = Number(action.slice(6));
      if (i < g.unlocked) { g.showCollection = false; startScene(g, i); }
    }
    announce();
  }

  function mark(x, y, side) {
    const wasMode = g.mode;
    const result = markAt(g, x, y, side);
    if (result === 'found') {
      soundFound(g.streak, g.muted);
      if (g.mode !== wasMode) soundCleared(g.muted);
    } else if (result === 'miss') {
      soundMiss(g.muted);
    }
    announce();
  }

  canvas.addEventListener('pointermove', (e) => {
    g.mouse = toLogical(e);
  });
  canvas.addEventListener('pointerleave', () => { g.mouse = null; });
  canvas.addEventListener('pointerdown', (e) => {
    const p = toLogical(e);
    g.mouse = p;
    for (const b of buttons(g)) {
      if (p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h) {
        act(b.id);
        return;
      }
    }
    PANELS.forEach((panel, side) => {
      const x = p.x - panel.x, y = p.y - panel.y;
      if (x >= 0 && y >= 0 && x <= PANEL_W && y <= PANEL_H) mark(x, y, side);
    });
  });

  window.addEventListener('keydown', (e) => {
    const key = e.key.toLowerCase();
    if (key === ' ' || key === 'b') {
      g.blinking = true;
      e.preventDefault();
    } else if (key === 'h') act('hint');
    else if (key === 'm') act('lens');
    else if (key === 'd') act('mode');
    else if (key === 's') act('set');
    else if (key === 'c') act('album');
    else if (key === 'n' && g.mode === 'cleared') act('next');
    else if (key === 'r' && g.mode === 'timedout') act('retry');
    else if ('1234567890-='.includes(key)) act(`scene-${'1234567890-='.indexOf(key)}`);
    else if (key.startsWith('arrow')) {
      g.mouse = null;
      const step = e.shiftKey ? 42 : 16;
      if (key === 'arrowleft') g.cursor.x -= step;
      if (key === 'arrowright') g.cursor.x += step;
      if (key === 'arrowup') g.cursor.y -= step;
      if (key === 'arrowdown') g.cursor.y += step;
      if (g.cursor.x < 0) { g.cursor.side = 0; g.cursor.x = Math.max(0, g.cursor.x); }
      if (g.cursor.x > PANEL_W) { g.cursor.side = 1; g.cursor.x = PANEL_W; }
      g.cursor.x = Math.max(0, Math.min(PANEL_W, g.cursor.x));
      g.cursor.y = Math.max(0, Math.min(PANEL_H, g.cursor.y));
      e.preventDefault();
    } else if (key === 'tab') {
      g.cursor.side = 1 - g.cursor.side;
      e.preventDefault();
    } else if (key === 'enter') {
      if (g.mode === 'cleared') act('next');
      else if (g.mode === 'timedout') act('retry');
      else mark(g.cursor.x, g.cursor.y, g.cursor.side);
    }
  });
  window.addEventListener('keyup', (e) => {
    if (e.key === ' ' || e.key.toLowerCase() === 'b') g.blinking = false;
  });
}
