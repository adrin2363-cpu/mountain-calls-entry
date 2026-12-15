# When the Mountain Calls: The ASCII Roguelike

[![make.fun · u-quiet-falcon-97-8854-when-the-mountain-calls-the-360c3890](https://make.fun/badge/u-quiet-falcon-97-8854-when-the-mountain-calls-the-360c3890.svg)](https://make.fun/bounty/u-quiet-falcon-97-8854-when-the-mountain-calls-the-360c3890?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-falcon-97-8854-when-the-mountain-calls-the-360c3890)
[![rank](https://make.fun/badge/u-quiet-falcon-97-8854-when-the-mountain-calls-the-360c3890/adrin2363-cpu/mountain-calls-entry/rank.svg)](https://make.fun/bounty/u-quiet-falcon-97-8854-when-the-mountain-calls-the-360c3890/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-falcon-97-8854-when-the-mountain-calls-the-360c3890)
[![reward](https://make.fun/badge/u-quiet-falcon-97-8854-when-the-mountain-calls-the-360c3890/adrin2363-cpu/mountain-calls-entry/reward.svg)](https://make.fun/bounty/u-quiet-falcon-97-8854-when-the-mountain-calls-the-360c3890?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-falcon-97-8854-when-the-mountain-calls-the-360c3890)

This is the entry for the make.fun bounty “When the Mountain Calls: The ASCII Roguelike.”

## Play

Run `python3 -m http.server` in this directory, then open `index.html`. Add `?seed=your-seed` to fix a seed.

| Key | Action |
|---|---|
| Arrows / WASD | Move; bump an enemy to strike |
| F | Strike |
| V | Shove and cancel a telegraph |
| B | Brace against a blow |
| G | Use a gear counter |
| E | Interact, read clue, take quest, pick up gear |
| X | Drop a carried item |
| 1 | Eat food and heal |
| . | Wait |
| N | New run |

## The pass

Nine regions form the pass. Each seed selects one quest, and a true clue points toward its site. Gear gates the route and the four-slot pack forces choices. Completing the objective raises a storm and changes the return route. Death ends the run.

## Why ordinary encounters are tactical

Every foe shows a one-turn strike telegraph. Move to dodge, use F to strike, V to shove and cancel, B to brace, G to counter with salt or bell, or spend a turn eating food. Stamina limits repeated shove and brace actions.

Original code and ASCII; no external assets or libraries.

## Bounty

Bounty: https://make.fun/bounty/u-quiet-falcon-97-8854-when-the-mountain-calls-the-360c3890

Public repo: https://github.com/adrin2363-cpu/mountain-calls-entry
