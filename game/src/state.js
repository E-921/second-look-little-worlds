// state.js — the rules of Second Look, kept free of canvas and DOM so the
// whole game can be simulated headlessly: modes, sets, scoring, streaks,
// hints, the blink meter, stamps, and the clock.

import { SCENES, SETS, activeDiffs, setById, setIndex } from './scenes.js';

export const MODES = [
  { id: 'campaign', label: '16-POSTCARD CAMPAIGN' },
  { id: 'daily', label: 'DAILY POSTCARD' },
  { id: 'mastery', label: 'MASTERY · NO HINTS' },
];

export function emptyStamps() {
  const stamps = {};
  for (const scene of SCENES) stamps[scene.id] = [false, false, false];
  return stamps;
}

export function stampCount(stamps) {
  return Object.values(stamps).reduce(
    (sum, row) => sum + row.filter(Boolean).length, 0);
}

export function timeFor(setId, mode) {
  const base = setById(setId).seconds;
  return mode === 'mastery' ? Math.round(base * 0.6) : base;
}

// The daily postcard: same card for everyone on the same calendar day.
export function dailyPick(date = new Date()) {
  const key = date.getFullYear() * 372 + (date.getMonth() + 1) * 31 + date.getDate();
  return { sceneIdx: key % SCENES.length, setId: SETS[key % SETS.length].id };
}

export function newGame(stamps = emptyStamps()) {
  const game = {
    mode: 'campaign',
    setId: 'detail',
    printing: 0, // 0 day printing, 1 night printing (key N)
    sceneIdx: 0,
    found: new Set(),
    foundOrder: [], // lie ids in the order caught, for the ledger strip
    score: 0,
    streak: 0,
    bestStreak: 0,
    misses: 0,
    hintsUsed: 0,
    timeLeft: 0,
    status: 'playing', // playing | cleared | failed
    message: 'Two printings of one postcard. Ring every lie in the copy.',
    hintStage: 0, // 0 none, 1 quarter shown, 2 dashed ring shown
    hintTarget: null,
    blinkMeter: 1,
    blinking: false,
    albumOpen: false,
    lensOn: false,
    cursor: { x: 302, y: 210, panel: 1 },
    bursts: [],
    stamps,
    clearedAt: 0,
    shot: null,
  };
  startScene(game, 0, 'detail');
  return game;
}

export function sceneOf(game) {
  return SCENES[game.sceneIdx];
}

export function diffsOf(game) {
  return activeDiffs(sceneOf(game), game.setId, game.printing);
}

// Flip the same postcard to its other printing and deal the hunt again:
// night light, and at stroll/detail a rotated handful of lies.
export function togglePrinting(game) {
  game.printing = game.printing ? 0 : 1;
  startScene(game, game.sceneIdx, game.setId);
  game.message = game.printing
    ? 'The night printing. Same card, colder light, lies dealt afresh.'
    : 'Back to the day printing.';
  return game.printing;
}

export function startScene(game, sceneIdx, setId = game.setId) {
  game.sceneIdx = ((sceneIdx % SCENES.length) + SCENES.length) % SCENES.length;
  game.setId = setId;
  game.found = new Set();
  game.foundOrder = [];
  game.streak = 0;
  game.misses = 0;
  game.hintsUsed = 0;
  game.hintStage = 0;
  game.hintTarget = null;
  game.blinkMeter = 1;
  game.blinking = false;
  game.bursts = [];
  game.status = 'playing';
  game.timeLeft = timeFor(game.setId, game.mode);
  const scene = sceneOf(game);
  game.message = `${scene.name}, ${scene.mood}. ${diffsOf(game).length} lies to ring.`;
  return game;
}

export function cycleSet(game) {
  const next = SETS[(setIndex(game.setId) + 1) % SETS.length];
  startScene(game, game.sceneIdx, next.id);
  return next;
}

export function cycleMode(game) {
  const idx = MODES.findIndex((m) => m.id === game.mode);
  const next = MODES[(idx + 1) % MODES.length];
  game.mode = next.id;
  if (next.id === 'daily') {
    const pick = dailyPick();
    startScene(game, pick.sceneIdx, pick.setId);
  } else {
    startScene(game, game.sceneIdx, game.setId);
  }
  return next;
}

function points(game, base) {
  return Math.round(base * (game.mode === 'mastery' ? 1.5 : 1));
}

// A click in panel-local coordinates (either panel; both ring the lie).
export function clickLocal(game, x, y) {
  if (game.status !== 'playing' || game.albumOpen) return { type: 'ignored' };
  const diffs = diffsOf(game);
  let best = null;
  let bestDist = Infinity;
  for (const diff of diffs) {
    if (game.found.has(diff.id)) continue;
    const d = Math.hypot(x - diff.x, y - diff.y);
    if (d <= diff.r && d < bestDist) { best = diff; bestDist = d; }
  }
  if (!best) {
    game.misses += 1;
    game.streak = 0;
    const penalty = game.mode === 'mastery' ? 10 : 5;
    game.timeLeft = Math.max(0, game.timeLeft - penalty);
    game.score = Math.max(0, game.score - points(game, 25));
    game.message = `Nothing there. −${penalty} seconds.`;
    if (game.timeLeft <= 0) failScene(game);
    return { type: 'miss', penalty };
  }
  game.found.add(best.id);
  game.foundOrder.push(best.id);
  game.streak += 1;
  game.bestStreak = Math.max(game.bestStreak, game.streak);
  const gained = points(game, 100 + (game.streak - 1) * 25);
  game.score += gained;
  game.blinkMeter = Math.min(1, game.blinkMeter + 0.45);
  if (game.hintTarget === best.id) { game.hintStage = 0; game.hintTarget = null; }
  game.bursts.push({ x: best.x, y: best.y, born: performance.now() / 1000 });
  const left = diffs.length - game.found.size;
  game.message = left > 0
    ? `Found: ${best.msg}. +${gained}`
    : `Found: ${best.msg}. Card complete.`;
  if (left === 0) clearScene(game);
  return { type: 'found', diff: best, gained, left };
}

export function clearScene(game) {
  game.status = 'cleared';
  game.clearedAt = performance.now() / 1000;
  const bonus = points(game, Math.ceil(game.timeLeft) * 5);
  game.score += bonus;
  const row = game.stamps[sceneOf(game).id];
  const idx = setIndex(game.setId);
  const fresh = !row[idx];
  row[idx] = true;
  game.message = fresh
    ? `Stamp earned for ${sceneOf(game).name}. Time bonus +${bonus}. Press Enter for the next card.`
    : `Card complete again. Time bonus +${bonus}. Press Enter for the next card.`;
  return { bonus, fresh };
}

export function failScene(game) {
  game.status = 'failed';
  const left = diffsOf(game).length - game.found.size;
  game.message = `Out of time, ${left} ${left === 1 ? 'lie' : 'lies'} still hiding. Press R to print it again.`;
}

// Two-stage hint: first the quarter of the card, then a dashed ring.
// Each stage costs score; mastery allows neither.
export function useHint(game) {
  if (game.status !== 'playing' || game.albumOpen) return { type: 'ignored' };
  if (game.mode === 'mastery') {
    game.message = 'Mastery: no hints. Trust the second look.';
    return { type: 'refused' };
  }
  const target = diffsOf(game).find((d) => !game.found.has(d.id));
  if (!target) return { type: 'ignored' };
  if (game.hintTarget !== target.id) { game.hintTarget = target.id; game.hintStage = 0; }
  if (game.hintStage >= 2) {
    game.message = 'The dashed ring is already showing you where.';
    return { type: 'shown', stage: 2, target };
  }
  game.hintStage += 1;
  game.hintsUsed += 1;
  const cost = game.hintStage === 1 ? 150 : 300;
  game.score = Math.max(0, game.score - cost);
  game.streak = 0;
  game.message = game.hintStage === 1
    ? `Hint: one lie hides in the lit quarter. −${cost}`
    : `Hint: ring the dashed circle. −${cost}`;
  return { type: 'hint', stage: game.hintStage, target, cost };
}

// Advance the clock. Returns events the shell may sonify: 'tick' in the
// last ten seconds, 'failed' when time runs out.
export function tick(game, dt) {
  const events = [];
  if (game.shot) return events;
  if (game.blinking && game.status === 'playing') {
    game.blinkMeter = Math.max(0, game.blinkMeter - dt * 0.22);
    if (game.blinkMeter <= 0) game.blinking = false;
  } else {
    game.blinkMeter = Math.min(1, game.blinkMeter + dt * 0.03);
  }
  if (game.status !== 'playing' || game.albumOpen) return events;
  const before = Math.ceil(game.timeLeft);
  game.timeLeft = Math.max(0, game.timeLeft - dt);
  const after = Math.ceil(game.timeLeft);
  if (after < before && after <= 10 && after > 0) events.push('tick');
  if (game.timeLeft <= 0 && game.status === 'playing') {
    failScene(game);
    events.push('failed');
  }
  return events;
}

export function nextScene(game) {
  return startScene(game, game.sceneIdx + 1, game.setId);
}

export function formatClock(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}
