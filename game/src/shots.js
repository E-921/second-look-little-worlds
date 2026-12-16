// shots.js — deterministic mid-game states for the four screenshots, reached
// with ?shot=cover|library|aquarium|album. The clock is frozen and the
// animation time is fixed, so every capture of a shot is identical.

import { SCENES } from './scenes.js';
import { startScene, diffsOf, emptyStamps } from './state.js';

function foundFirst(game, n) {
  const diffs = diffsOf(game);
  for (let i = 0; i < n; i++) game.found.add(diffs[i].id);
  return diffs[n - 1];
}

export function applyShot(game, name) {
  game.shot = name;
  game.albumOpen = false;
  game.lensOn = false;
  game.blinking = false;
  game.cursor.visible = false;
  game.bursts = [];

  if (name === 'cover') {
    game.mode = 'campaign';
    startScene(game, 0, 'detail');
    const last = foundFirst(game, 3);
    game.score = 1240;
    game.streak = 3;
    game.timeLeft = 134;
    game.blinkMeter = 0.72;
    game.message = `Found: ${last.msg}. +150`;
    game.stamps = emptyStamps();
    game.stamps.canal = [true, false, false];
    game.stamps.harbour = [true, true, false];
    game.stamps.market = [true, false, false];
  } else if (name === 'library') {
    game.mode = 'campaign';
    startScene(game, 8, 'expert');
    const last = foundFirst(game, 3);
    game.score = 1680;
    game.streak = 2;
    game.timeLeft = 182;
    game.blinkMeter = 0.55;
    game.message = `Found: ${last.msg}. +125`;
    game.stamps = emptyStamps();
    for (const scene of SCENES.slice(0, 8)) game.stamps[scene.id] = [true, true, false];
  } else if (name === 'aquarium') {
    game.mode = 'campaign';
    startScene(game, 13, 'expert');
    foundFirst(game, 2);
    const target = diffsOf(game).find((d) => !game.found.has(d.id));
    game.hintTarget = target.id;
    game.hintStage = 1;
    game.score = 940;
    game.streak = 0;
    game.timeLeft = 41;
    game.blinkMeter = 0.38;
    game.message = 'Hint: one lie hides in the lit quarter. −150';
    game.stamps = emptyStamps();
    for (const scene of SCENES.slice(0, 8)) game.stamps[scene.id] = [true, true, false];
  } else if (name === 'album') {
    game.mode = 'campaign';
    startScene(game, 0, 'detail');
    game.stamps = emptyStamps();
    for (const scene of SCENES.slice(0, 8)) game.stamps[scene.id] = [true, true, true];
    game.albumOpen = true;
    game.score = 1240;
  }
  game.status = 'playing';
  return game;
}

export const SHOT_TIME = 12.0;
