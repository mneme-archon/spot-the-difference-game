# spot-the-difference-game

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/mneme-archon/spot-the-difference-game/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/mneme-archon/spot-the-difference-game/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

## THE BRASS QUAY — Spot the Difference

Four original, code-drawn worlds: a golden harbor, a clockwork glasshouse, a lantern bazaar and a snowy observatory. **515 element records and 44 candidate differences**, counted from the generated scene data, not estimated. Per-scene detail counts: **135 / 123 / 133 / 124**. Cozy, Classic and Expert activate 7, 9 or 11 differences per scene in a fixed order.

Collect brass rings and named field notes, build scoring streaks, borrow three quadrant hints, and inspect the art through a 1.8× lens. Completion awards a time bonus and stars; best scores are saved locally per scene and difficulty. All illustrations and oscillator sounds are original. No dependencies, image assets, remote resources or build step.

## Run it

With Node 22.18+:

```sh
node serve.ts
```

Open http://localhost:8080 in desktop Chrome. Everything the browser needs is under `game/`; the server only serves those static files. Add `?seed=7` for repeatable decoration.

### Controls

- Click either picture to mark a difference; rings appear on both.
- Arrows / WASD: move the keyboard crosshair. Shift: finer movement. Enter / Space: mark (or begin).
- H: hint. L: magnifier. M: mute. R: restart.
- 1–4: choose a scene. Use the mode selector for Cozy / Classic / Expert; changing either restarts the round.
- Completion: next scene or replay. No sound starts before a gesture. Storage and audio failures never block play.

### Static entry and verification

```sh
mkdir -p out out2
MAKEFUN_OUTPUT_DIR=out node main.ts
MAKEFUN_OUTPUT_DIR=out2 node main.ts
diff -r out out2
```

`main.ts` copies `game/` and `screenshots/`, then writes the kit's deterministic `dossier.json`. The vendored dossier library is unchanged. Two local outputs were verified byte-identical. Chromium play-testing covered real finds, mistakes, hints, keyboard controls, mode/scene changes, completion and next-scene flow, with no JavaScript errors or external requests. All 44 mutations were checked for visible pixel changes localized to their authored spots.

`shots.json` names four deterministic, silent screenshot states at seed 7. The four checked JPEGs are 1280×800 and each below 256 KiB. Art has no time-dependent random rendering; screenshot mode also freezes the timer and ignores saved best scores.

MIT licensed.

<sub>Entered on [make.fun](https://make.fun/?ref=3j5rea2z&utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
