# second-look-little-worlds

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/E-921/second-look-little-worlds/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/E-921/second-look-little-worlds/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

**Second Look: Little Worlds** is a spot-the-difference game about a postcard
album. Sixteen small places — a canal bridge at opening time, a bakery before
the shutters go up, a library after hours, a lighthouse in weather — are each
printed twice, side by side. The second printing is a copy, and the copy
lies: a boat cabin changes colour, a sign loses a word, a clock jumps an
hour, a window lights up before its time, and the black cat who lives in
every card has quietly moved. There are 160 lies in the album, and every
card is printed by day and by night, so the sixteen postcards make 96 hunts
across the three sets. Ring them all. Every lie you catch is named in the
ledger strip under the cards, numbered to match its ring.

## How it plays

- **Three curated sets per card.** Stroll asks for 5 broad lies, detail for 8,
  expert for every lie on the card. Clearing a set earns a stamp; the album
  (C) holds 16 thumbnails and 48 stamps.
- **Three modes.** Campaign walks the sixteen postcards in order, daily picks
  one card by the calendar, and mastery shortens the clock, bans hints,
  doubles the mistake penalty to 10 seconds, and pays 1.5× points.
- **Blink-compare.** Hold Space and the copy flashes back to the true
  printing, so lies jump out. The blink meter drains while you hold and
  refills when you find something.
- **Hints in two stages.** H first lights the quarter of the card hiding a
  lie, then draws a dashed ring around it. Each stage costs score.
- **A magnifier.** M brings up a 2.4× lens that follows the mouse, for the
  expert lies that hide in small print.
- **Scoring with streaks.** Consecutive finds pay more; a wrong click costs
  5 seconds and breaks the streak. The clock turns amber under a minute and
  red, ticking, under ten seconds.
- **Day and night printings.** N flips the card to its night printing: one
  indigo wash and the same fixed stars over both cards, and at stroll or
  detail a rotated handful of lies, so the same set hunts differently after
  dark. Expert rings every lie in either light.
- **Keyboard hunting.** Arrow keys move a crosshair, Tab switches cards,
  Enter rings. S cycles the set, D the mode, N the printing, R reprints.

Both printings share one animation clock — gulls flap, steam curls, the
lighthouse beam sweeps in step — so honest motion never gives a lie away.
Every sound is synthesised in the browser; there are no libraries, no image
files, and no network calls. The scenes are painted in code, two postcards
per file under `game/src/`.

## Running it

Open `game/index.html` in a browser, or serve the folder:

```sh
node serve.ts        # http://localhost:8137/
```

`node main.ts` packages `game/` and `screenshots/` into
`MAKEFUN_OUTPUT_DIR` (or `/output`) and writes `dossier.json` with the
make.fun kit builder. Screenshot states live at `?shot=cover`, `?shot=library`,
`?shot=aquarium`, and `?shot=album`, listed in `shots.json`.

## Layout

- `game/src/paint.js` — shared painting helpers and the lie switch
- `game/src/scenes-*.js` — two hand-painted postcards per file
- `game/src/scenes.js` — the album registry and the three sets
- `game/src/state.js` — rules, scoring, hints, stamps (no canvas, testable)
- `game/src/hud.js` — masthead, counter, chips, buttons, album
- `game/src/input.js` — mouse, keyboard, blink, lens
- `game/src/audio.js` — synthesised WebAudio sounds
- `game/src/shots.js` — deterministic screenshot states
- `game/src/main.js` — boot and frame loop
