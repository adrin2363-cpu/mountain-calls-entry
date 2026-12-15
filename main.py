from pathlib import Path
import os

BASE_DIR = Path(__file__).resolve().parent
ENTRY_LINE = 'When the Mountain Calls: The ASCII Roguelike — Play with arrows/WASD; recover the quest and return home.'


def write_or_accept_exact(path, expected_bytes):
    try:
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_bytes(expected_bytes)
    except OSError:
        try:
            if path.is_file() and path.read_bytes() == expected_bytes:
                return
        except OSError:
            pass
        raise SystemExit(f'refused write: {path}')


def main():
    destination = Path(os.environ.get('MAKEFUN_OUTPUT_DIR') or '/output')
    try:
        destination.mkdir(parents=True, exist_ok=True)
    except OSError:
        pass

    for filename in ('index.html', 'game.js'):
        write_or_accept_exact(destination / filename, (BASE_DIR / filename).read_bytes())

    write_or_accept_exact(destination / 'entry.txt', (ENTRY_LINE + '\n').encode('utf-8'))
    print(len(ENTRY_LINE))


if __name__ == '__main__':
    main()
