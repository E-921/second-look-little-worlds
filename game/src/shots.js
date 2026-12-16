// shots.js — deterministic mid-game states for the four screenshots, reached
// with ?shot=cover|library|aquarium|album. The clock is frozen and the
// animation time is fixed, so every capture of a shot is identical.

import { SCENES } from './scenes.js';
import { startScene, diffsOf, emptyStamps } from './state.js';

function foundFirst(game, n) {
  const diffs = diffsOf(game);
  for (let i = 0; i < n; i++) {
    game.found.add(diffs[i].id);
    game.foundOrder.push(diffs[i].id);
  }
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
    // The market at expert: stalls fill the card, five lies ringed and
    // named in the ledger, five still hiding, clock under pressure.
    game.mode = 'campaign';
    game.printing = 0;
    startScene(game, 2, 'expert');
    const last = foundFirst(game, 5);
    game.score = 2140;
    game.streak = 5;
    game.timeLeft = 97;
    game.blinkMeter = 0.72;
    game.message = `Found: ${last.msg}. +200`;
    game.stamps = emptyStamps();
    for (const scene of SCENES.slice(0, 8)) game.stamps[scene.id] = [true, true, false];
    game.stamps.library = [true, false, false];
    game.stamps.clockshop = [true, true, false];
  } else if (name === 'library') {
    game.mode = 'campaign';
    game.printing = 0;
    startScene(game, 8, 'expert');
    const last = foundFirst(game, 5);
    game.score = 1980;
    game.streak = 4;
    game.timeLeft = 141;
    game.blinkMeter = 0.55;
    game.message = `Found: ${last.msg}. +175`;
    game.stamps = emptyStamps();
    for (const scene of SCENES.slice(0, 8)) game.stamps[scene.id] = [true, true, false];
  } else if (name === 'aquarium') {
    // The night printing under a hint, clock nearly out: colder light,
    // the lit quarter, and time pressure you can feel in the frame.
    game.mode = 'campaign';
    game.printing = 1;
    startScene(game, 13, 'expert');
    foundFirst(game, 4);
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
    game.printing = 0;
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
