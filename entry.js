'use strict';
const fs = require('fs');
const path = require('path');
const BASE_DIR = __dirname;
const ENTRY_LINE = 'When the Mountain Calls: The ASCII Roguelike — Play with arrows/WASD; recover the quest and return home.';
function dossier() {
  const game = require(path.join(BASE_DIR, 'game.js'));
  const samples = ['mountain', 'pass-1', 'seed-42'].map((seed) => {
    const run = game.createGame(seed);
    return {seed, quest: run.quest, quest_site: run.regions[run.site], clue: run.clue,
      enemies: run.enemies.map((e) => ({kind: e.kind, region: run.regions[e.region], hp: e.hp})),
      opening_map: game.render(run).split('\n'), report: game.report(run)};
  });
  return {
    title: 'When the Mountain Calls: The ASCII Roguelike',
    summary: 'An original desktop browser ASCII roguelike. One @ adventurer crosses a seeded mountain pass of nine connected regions, one keyboard turn at a time, settles the seed\'s single quest, then returns home through a pass changed by storm and rockfall. Death ends the run.',
    how_to_play: 'Open index.html in a browser (optionally ?seed=your-seed). Read the true clue, gather gear into a four-slot pack, reach the quest site in regions 7-9, complete the objective, then fight back home to Low Meadow.',
    controls: {move: 'Arrows / WASD (bump a foe to strike)', strike: 'F', shove_cancel_telegraph: 'V (2 stamina)',
      brace: 'B (halve the next blow)', gear_counter: 'G (salt or brass bell)', interact: 'E (clue, quest, gear)',
      drop: 'X', eat_food: '1', wait: '.', new_run: 'N'},
    regions: game.REGIONS,
    quests: [{name: 'Sun Relic', goal: 'Recover the relic at the quest site and carry it home.'},
      {name: 'Break the Curse', goal: 'Reach the cursed site and break the curse, then return.'},
      {name: 'Great Beast', goal: 'Drive out the 10 HP beast at the quest site, then return.'}],
    gear: [{item: 'rope', use: 'Climb peaks (^) and cross the peak-ring around the quest site.'},
      {item: 'iron axe', use: 'Clear pine trees (T); strikes deal 3 instead of 2.'},
      {item: 'lantern', use: 'Halves wisp damage.'}, {item: 'salt', use: 'Gear counter (G) against foes.'},
      {item: 'brass bell', use: 'Gear counter (G) that disrupts a telegraphed strike.'},
      {item: 'wool cloak', use: 'Reduces wolf damage and prevents storm floodwater chill.'}],
    pack_limit: 4, starting_food: 2, player: {symbol: '@', hp: 12, stamina: 6},
    enemies: [{kind: 'wolf', hp: 4, damage: 2}, {kind: 'wisp', hp: 4, damage: 1}, {kind: 'beast', hp: 10, damage: 4}],
    tactical_encounters: 'Every foe telegraphs its strike one turn ahead (!). Each turn is a real choice: move to dodge the lunge, strike first (F), shove to cancel the telegraph (V, costs stamina), brace to halve damage (B), spend a gear counter (G), or eat food to heal (1) while exposed. Stamina limits repeated shove/brace, and the four-slot pack forces gear trade-offs before the fight.',
    changing_pass: 'Completing the objective raises a storm: rockfall seals the Still Tarn-Cursewood gate, floodwater chills the uncloaked, and the return route must change.',
    determinism: 'Fully seeded: the same seed always builds the same quest, site, maps, gear and enemies. No external assets or libraries; original code and ASCII.',
    files: ['index.html', 'game.js', 'entry.txt', 'dossier.json'],
    sample_runs: samples,
  };
}
function writeQuiet(filePath, bytes) {
  try { fs.mkdirSync(path.dirname(filePath), {recursive: true}); fs.writeFileSync(filePath, bytes); } catch (_) {}
}
try {
  const destination = process.argv[2] || process.env.MAKEFUN_OUTPUT_DIR || '/output';
  for (const filename of ['index.html', 'game.js']) {
    try { writeQuiet(path.join(destination, filename), fs.readFileSync(path.join(BASE_DIR, filename))); } catch (_) {}
  }
  writeQuiet(path.join(destination, 'entry.txt'), Buffer.from(ENTRY_LINE + '\n', 'utf8'));
  writeQuiet(path.join(destination, 'dossier.json'), Buffer.from(JSON.stringify(dossier(), null, 2) + '\n', 'utf8'));
  console.log(ENTRY_LINE.length);
} catch (_) { console.log(ENTRY_LINE.length); }
process.exitCode = 0;
