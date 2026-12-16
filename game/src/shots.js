// Screenshot states (?shot=cover|library|aquarium|album): real
// mid-hunt states, set up deterministically. Cover is the canal on
// the detail set, three found and five left, lens closed so both
// pictures read unobstructed when shrunk.

import { SCENES } from './scenes.js';
import { startScene } from './state.js';

function foundFirst(g, ids) {
  for (const id of ids) g.found.add(id);
}

function pastResults(g, count) {
  const left = [61, 38, 44, 29, 52, 47, 36, 41, 33, 39, 45, 34, 48, 31, 42];
  const stars = [3, 2, 3, 2, 3, 2, 3, 2, 3, 2, 3, 2, 3, 2, 3];
  for (let i = 0; i < count; i++) {
    g.results[i] = {
      name: SCENES[i].name, diffs: 8,
      secondsLeft: left[i], wrong: i % 3, hints: i % 2,
      stars: stars[i], bonus: 80,
    };
    g.stamps[SCENES[i].id] = i % 3 === 0
      ? { stroll: true, detail: true, expert: true }
      : i % 3 === 1 ? { stroll: true, detail: true } : { stroll: true };
  }
}

export function applyShot(g, shot) {
  g.t = 7.4;
  g.cursor.side = -1;
  g.unlocked = SCENES.length;
  if (shot === 'cover') {
    g.setName = 'detail';
    startScene(g, 0);
    foundFirst(g, ['dark-window', 'awning-colour', 'boat-cabin']);
    g.score = 940; g.streak = 3; g.timeLeft = 96; g.blinkMeter = 7.2;
    g.marks = [{ x: 227, y: 446, side: 1, at: 6.9, label: 'the boat cabin changed colour', points: 164 }];
    g.message = 'Found: the boat cabin changed colour. +164';
    g.messageUntil = 999;
  } else if (shot === 'library') {
    const index = SCENES.findIndex((s) => s.id === 'library');
    g.setName = 'expert';
    startScene(g, index);
    pastResults(g, index);
    foundFirst(g, ['portrait-hat', 'ladder-gone', 'extra-reader']);
    g.score = 7240; g.streak = 3; g.timeLeft = 118; g.blinkMeter = 6.8;
    g.marks = [{ x: 521, y: 307, side: 1, at: 6.9, label: 'the rolling ladder slid along the shelves', points: 212 }];
    g.message = 'Found: the rolling ladder slid along the shelves. +212';
    g.messageUntil = 999;
  } else if (shot === 'aquarium') {
    const index = SCENES.findIndex((s) => s.id === 'aquarium');
    g.setName = 'expert';
    startScene(g, index);
    pastResults(g, index);
    foundFirst(g, ['extra-fish', 'jellyfish-colour', 'turtle-gone', 'chest-open']);
    g.score = 13180; g.streak = 4; g.timeLeft = 41; g.blinkMeter = 7.6;
    g.hintStage = 1;
    g.hintTarget = 'extra-bubbles';
    g.marks = [{ x: 302, y: 486, side: 1, at: 6.9, label: 'the treasure chest is open', points: 318 }];
    g.message = 'Hint: look in the glowing quarter. Press H again to ring it.';
    g.messageUntil = 999;
  } else if (shot === 'album') {
    pastResults(g, 11);
    g.stamps[SCENES[11].id] = { stroll: true };
    g.scene = 0;
    g.showCollection = true;
    g.score = 7240;
  } else if (shot === 'cleared') {
    const index = SCENES.length - 1;
    g.setName = 'expert';
    startScene(g, index);
    pastResults(g, index);
    g.results[index] = {
      name: SCENES[index].name, diffs: SCENES[index].diffs.length,
      secondsLeft: 33, wrong: 1, hints: 1, stars: 3, bonus: 80,
    };
    foundFirst(g, SCENES[index].diffs.map((diff) => diff.id));
    g.score = 18940; g.streak = 6; g.timeLeft = 33;
    g.mode = 'campaign';
    g.message = 'Postcard cleared.';
    g.messageUntil = 999;
  } else {
    const index = SCENES.findIndex((s) => s.id === shot);
    if (index < 0) return;
    startScene(g, index);
    pastResults(g, index);
    foundFirst(g, SCENES[index].diffs.slice(0, 3).map((diff) => diff.id));
    g.score = 900 * (index + 1); g.streak = 3; g.timeLeft = 100;
    g.message = SCENES[index].blurb;
    g.messageUntil = 999;
  }
}
