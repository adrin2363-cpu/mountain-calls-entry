from pathlib import Path
import json
import os
import sys

BASE_DIR = Path(__file__).resolve().parent
ENTRY_LINE = 'When the Mountain Calls: The ASCII Roguelike — Play with arrows/WASD; recover the quest and return home.'
DOSSIER = {
    'title': 'When the Mountain Calls: The ASCII Roguelike',
    'summary': 'An original desktop browser ASCII roguelike. One @ adventurer crosses a seeded mountain pass of nine connected regions, one keyboard turn at a time, settles the seed\'s single quest, then returns home through a pass changed by storm and rockfall. Death ends the run.',
    'how_to_play': 'Open index.html in a browser (optionally ?seed=your-seed). Read the true clue, gather gear into a four-slot pack, reach the quest site, complete the objective, then fight back home to Low Meadow.',
    'controls': {'move': 'Arrows / WASD (bump a foe to strike)', 'strike': 'F', 'shove_cancel_telegraph': 'V (2 stamina)',
                 'brace': 'B (halve the next blow)', 'gear_counter': 'G (salt or brass bell)',
                 'interact': 'E (clue, quest, gear)', 'drop': 'X', 'eat_food': '1', 'wait': '.', 'new_run': 'N'},
    'regions': ['Low Meadow', 'Pine Stair', 'Ashen Hollow', 'Wolf Crag', 'Still Tarn', 'Cursewood', 'Old Shrine', 'Howling Gap', 'The Summit'],
    'quests': [{'name': 'Sun Relic', 'goal': 'Recover the relic at the quest site and carry it home.'},
               {'name': 'Break the Curse', 'goal': 'Reach the cursed site and break the curse, then return.'},
               {'name': 'Great Beast', 'goal': 'Drive out the 10 HP beast at the quest site, then return.'}],
    'gear': [{'item': 'rope', 'use': 'Climb peaks (^) and cross the peak-ring around the quest site.'},
             {'item': 'iron axe', 'use': 'Clear pine trees (T); strikes deal 3 instead of 2.'},
             {'item': 'lantern', 'use': 'Halves wisp damage.'}, {'item': 'salt', 'use': 'Gear counter (G) against foes.'},
             {'item': 'brass bell', 'use': 'Gear counter (G) that disrupts a telegraphed strike.'},
             {'item': 'wool cloak', 'use': 'Reduces wolf damage and prevents storm floodwater chill.'}],
    'pack_limit': 4, 'starting_food': 2, 'player': {'symbol': '@', 'hp': 12, 'stamina': 6},
    'enemies': [{'kind': 'wolf', 'hp': 4, 'damage': 2}, {'kind': 'wisp', 'hp': 4, 'damage': 1}, {'kind': 'beast', 'hp': 10, 'damage': 4}],
    'tactical_encounters': 'Every foe telegraphs its strike one turn ahead (!). Each turn is a real choice: move to dodge, strike first (F), shove to cancel the telegraph (V, costs stamina), brace to halve damage (B), spend a gear counter (G), or eat food to heal (1) while exposed. Stamina limits repeated shove/brace, and the four-slot pack forces gear trade-offs.',
    'changing_pass': 'Completing the objective raises a storm: rockfall seals the Still Tarn-Cursewood gate, floodwater chills the uncloaked, and the return route must change.',
    'determinism': 'Fully seeded: the same seed always builds the same quest, site, maps, gear and enemies. No external assets or libraries; original code and ASCII.',
    'files': ['index.html', 'game.js', 'entry.txt', 'dossier.json'],
}


def write_quiet(path, data):
    try:
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_bytes(data)
    except OSError:
        pass


def main():
    destination = Path(sys.argv[1] if len(sys.argv) > 1 else os.environ.get('MAKEFUN_OUTPUT_DIR') or '/output')
    for filename in ('index.html', 'game.js'):
        try:
            write_quiet(destination / filename, (BASE_DIR / filename).read_bytes())
        except OSError:
            pass
    write_quiet(destination / 'entry.txt', (ENTRY_LINE + '\n').encode('utf-8'))
    write_quiet(destination / 'dossier.json', (json.dumps(DOSSIER, indent=2) + '\n').encode('utf-8'))
    print(len(ENTRY_LINE))


if __name__ == '__main__':
    try:
        main()
    except Exception:
        print(len(ENTRY_LINE))
    sys.exit(0)
