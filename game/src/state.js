// Hunt state and rules: marking, streaks, hints, the blink meter,
// scene unlocks and the campaign ledger. Three ways to play share the
// same postcards: the twelve-postcard campaign, one daily postcard
// picked by the date, and mastery (short clock, no hints, half again
// the points, every postcard open for practice).

import { SCENES } from './scenes.js';

export function dailyIndex(date = new Date()) {
  const days = Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000);
  return ((days % SCENES.length) + SCENES.length) % SCENES.length;
}

export function newGame() {
  return {
    mode: 'hunt',            // hunt | cleared | timedout | campaign | dailyDone
    playMode: 'campaign',    // campaign | daily | mastery
    setName: 'detail',       // stroll (5) | detail (8) | expert (all)
    stamps: {},              // scene id -> {stroll, detail, expert} cleared
    showCollection: false,
    scene: 0,
    unlocked: 1,
    found: new Set(),
    score: 0,
    streak: 0,
    bestStreak: 0,
    wrong: 0,
    hintsUsed: 0,
    hintStage: 0,            // 0 none, 1 quadrant, 2 ring
    hintTarget: null,
    timeLeft: SCENES[0].seconds,
    blinkMeter: 6,           // seconds of blink-compare in hand
    blinking: false,
    magnifier: false,
    cursor: { x: 300, y: 280, side: 0 },
    mouse: null,
    marks: [],               // find animations {x,y,side,at}
    misses: [],              // wrong-click ripples {x,y,side,at}
    message: '',
    messageUntil: 0,
    t: 0,
    results: [],             // per-scene ledger rows
    muted: false,
  };
}

export function sceneOf(g) { return SCENES[g.scene]; }
export const SET_SIZES = { stroll: 5, detail: 8, expert: Infinity };
// The curated difference set in play: five broad lies on a stroll,
// eight mixed on detail, every lie on expert. Inactive differences
// render identically on both postcards.
export function activeDiffs(g) {
  return sceneOf(g).diffs.slice(0, SET_SIZES[g.setName]);
}
export function remaining(g) { return activeDiffs(g).length - g.found.size; }
export function cycleSet(g) {
  const order = ['stroll', 'detail', 'expert'];
  g.setName = order[(order.indexOf(g.setName) + 1) % order.length];
  startScene(g, g.scene);
  say(g, `${g.setName[0].toUpperCase() + g.setName.slice(1)} set: ${activeDiffs(g).length} differences on this postcard.`, 3.5);
}

// The clock a postcard actually gets in the current way of playing.
export function sceneSeconds(g, index = g.scene) {
  const base = SCENES[index].seconds;
  const setScale = g.setName === 'stroll' ? 1.4 : g.setName === 'expert' ? 0.85 : 1;
  return Math.round(base * setScale * (g.playMode === 'mastery' ? 0.6 : 1));
}

// Switch way of playing. Daily jumps to today's postcard; mastery
// restarts the current one on the short clock with all sixteen open;
// campaign goes back to the hunt in progress.
export function setPlayMode(g, playMode) {
  g.playMode = playMode;
  if (playMode === 'daily') {
    g.unlocked = Math.max(g.unlocked, dailyIndex() + 1);
    startScene(g, dailyIndex());
    say(g, `Daily postcard: ${sceneOf(g).name}. ${sceneOf(g).blurb}`, 5);
  } else if (playMode === 'mastery') {
    g.unlocked = SCENES.length;
    startScene(g, g.scene);
    say(g, 'Mastery: short clock, no hints, points ×1.5. All sixteen open.', 5);
  } else {
    startScene(g, g.scene);
    say(g, `Campaign: sixteen postcards, ${sceneOf(g).name} first.`, 4);
  }
}

export function cyclePlayMode(g) {
  const order = ['campaign', 'daily', 'mastery'];
  setPlayMode(g, order[(order.indexOf(g.playMode) + 1) % order.length]);
}

export function startScene(g, index) {
  g.scene = index;
  g.mode = 'hunt';
  g.found = new Set();
  g.streak = 0;
  g.wrong = 0;
  g.hintsUsed = 0;
  g.hintStage = 0;
  g.hintTarget = null;
  g.timeLeft = sceneSeconds(g, index);
  g.blinkMeter = 6;
  g.marks = [];
  g.misses = [];
  say(g, SCENES[index].blurb, 4.5);
}

export function say(g, text, seconds = 3) {
  g.message = text;
  g.messageUntil = g.t + seconds;
}

// A click at panel coordinates. Returns 'found' | 'again' | 'miss'.
export function markAt(g, x, y, side) {
  if (g.mode !== 'hunt') return 'miss';
  const diffs = activeDiffs(g);
  let best = null, bestDist = 1e9;
  for (const diff of diffs) {
    const dist = Math.hypot(x - diff.x, y - diff.y);
    if (dist < diff.r && dist < bestDist) { best = diff; bestDist = dist; }
  }
  if (best && !g.found.has(best.id)) {
    g.found.add(best.id);
    g.streak += 1;
    g.bestStreak = Math.max(g.bestStreak, g.streak);
    const base = 100 + (g.streak - 1) * 25 + Math.round(g.timeLeft / 3);
    const points = g.playMode === 'mastery' ? Math.round(base * 1.5) : base;
    g.score += points;
    g.blinkMeter = Math.min(8, g.blinkMeter + 1.2);
    g.marks.push({ x: best.x, y: best.y, side, at: g.t, label: best.label, points });
    if (g.hintTarget === best.id) { g.hintStage = 0; g.hintTarget = null; }
    say(g, `Found: ${best.label}. +${points}`, 3.2);
    if (remaining(g) === 0) clearScene(g);
    return 'found';
  }
  if (best) {
    say(g, 'Already ringed. The rest are still hiding.', 2);
    return 'again';
  }
  g.wrong += 1;
  g.streak = 0;
  const penalty = g.playMode === 'mastery' ? 10 : 5;
  g.timeLeft = Math.max(0, g.timeLeft - penalty);
  g.misses.push({ x, y, side, at: g.t });
  say(g, `Nothing changed there. ${penalty === 10 ? 'Ten' : 'Five'} seconds gone.`, 2.2);
  return 'miss';
}

// First hint narrows to a quadrant, second rings the spot. Each costs.
export function useHint(g) {
  if (g.mode !== 'hunt') return null;
  if (g.playMode === 'mastery') {
    say(g, 'Mastery allows no hints. Trust the second look.', 2.6);
    return null;
  }
  const left = activeDiffs(g).filter((diff) => !g.found.has(diff.id));
  if (!left.length) return null;
  if (g.hintStage === 0 || !g.hintTarget) {
    g.hintTarget = left[0].id;
    g.hintStage = 1;
    g.hintsUsed += 1;
    g.score = Math.max(0, g.score - 40);
    say(g, 'Hint: look in the glowing quarter. Press H again to ring it.', 3.5);
  } else if (g.hintStage === 1) {
    g.hintStage = 2;
    g.hintsUsed += 1;
    g.score = Math.max(0, g.score - 80);
    say(g, 'Hint: the dashed ring is warm. Click inside it.', 3.5);
  }
  return g.hintTarget;
}

export function hintDiff(g) {
  return activeDiffs(g).find((diff) => diff.id === g.hintTarget) || null;
}

export function starsFor(g) {
  if (g.wrong <= 1 && g.hintsUsed === 0) return 3;
  if (g.wrong <= 4 && g.hintsUsed <= 2) return 2;
  return 1;
}

function clearScene(g) {
  const bonus = Math.round(g.timeLeft) * 2;
  g.score += bonus;
  if (g.playMode === 'daily') g.mode = 'dailyDone';
  else g.mode = g.scene === SCENES.length - 1 ? 'campaign' : 'cleared';
  g.unlocked = Math.max(g.unlocked, Math.min(SCENES.length, g.scene + 2));
  g.results[g.scene] = {
    name: sceneOf(g).name,
    diffs: activeDiffs(g).length,
    secondsLeft: Math.round(g.timeLeft),
    wrong: g.wrong,
    hints: g.hintsUsed,
    stars: starsFor(g),
    bonus,
  };
  const id = sceneOf(g).id;
  g.stamps[id] = { ...(g.stamps[id] || {}), [g.setName]: true };
  say(g, `Postcard cleared (${g.setName} stamp earned). Time bonus +${bonus}.`, 6);
}

export function tick(g, dt) {
  g.t += dt;
  if (g.mode !== 'hunt') return;
  g.timeLeft = Math.max(0, g.timeLeft - dt);
  if (g.blinking && g.blinkMeter > 0) {
    g.blinkMeter = Math.max(0, g.blinkMeter - dt);
    if (g.blinkMeter === 0) say(g, 'Blink meter empty. A find refills it.', 2.4);
  }
  if (g.timeLeft === 0 && remaining(g) > 0) {
    g.mode = 'timedout';
    say(g, 'Time. The dashed rings are the ones that got away.', 6);
  }
  g.marks = g.marks.filter((m) => g.t - m.at < 1.6);
  g.misses = g.misses.filter((m) => g.t - m.at < 0.9);
}
