// scenes.js — the postcard album registry: sixteen scenes in campaign
// order, and the three curated sets each one can be played at. A set is a
// prefix of the scene's lie list, broadest lies first, so the stroll set
// (5) sits inside detail (8) inside expert (every lie on the card).

import { canal, rooftops } from './scenes-canal-rooftops.js';
import { harbour, market } from './scenes-harbour-market.js';
import { bakery, garden } from './scenes-bakery-garden.js';
import { observatory, greenhouse } from './scenes-observatory-greenhouse.js';
import { library, fairground } from './scenes-library-fairground.js';
import { clockshop, oasis } from './scenes-clockshop-oasis.js';
import { platform, lighthouse } from './scenes-platform-lighthouse.js';
import { snow, aquarium } from './scenes-snow-aquarium.js';

export const SCENES = [
  canal, harbour, market, bakery,
  garden, rooftops, observatory, greenhouse,
  library, clockshop, fairground, platform,
  snow, aquarium, oasis, lighthouse,
];

export const SETS = [
  { id: 'stroll', label: 'STROLL', n: 5, seconds: 130, blurb: '5 broad lies' },
  { id: 'detail', label: 'DETAIL', n: 8, seconds: 190, blurb: '8 lies, closer in' },
  { id: 'expert', label: 'EXPERT', n: Infinity, seconds: 260, blurb: 'every lie on the card' },
];

export const TOTAL_LIES = SCENES.reduce((sum, s) => sum + s.diffs.length, 0);
export const TOTAL_STAMPS = SCENES.length * SETS.length;
// Every postcard is printed twice, by day and by night, and each printing
// can be hunted at three sets: 16 cards x 2 printings x 3 sets of hunts.
export const PRINTINGS = [
  { id: 'day', label: 'DAY PRINTING' },
  { id: 'night', label: 'NIGHT PRINTING' },
];
export const TOTAL_HUNTS = SCENES.length * PRINTINGS.length * SETS.length;

export function setById(id) {
  return SETS.find((s) => s.id === id) ?? SETS[1];
}

export function setIndex(id) {
  return Math.max(0, SETS.findIndex((s) => s.id === id));
}

// The lies in play for one scene at one set, in curated order. The night
// printing rotates the lie list before the set is cut, so a stroll or
// detail hunt at night rings a different handful than the same set by
// day; expert always rings every lie on the card, in either light.
export function activeDiffs(scene, setId, printing = 0) {
  const set = setById(setId);
  const n = Math.min(set.n, scene.diffs.length);
  if (!printing || n >= scene.diffs.length) return scene.diffs.slice(0, n);
  const cut = 3 % scene.diffs.length;
  const rotated = [...scene.diffs.slice(cut), ...scene.diffs.slice(0, cut)];
  return rotated.slice(0, n);
}

export function sceneById(id) {
  return SCENES.find((s) => s.id === id) ?? SCENES[0];
}
