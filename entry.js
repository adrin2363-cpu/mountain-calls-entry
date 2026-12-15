'use strict';
const fs = require('fs');
const path = require('path');
const BASE_DIR = __dirname;
const ENTRY_LINE = 'When the Mountain Calls: The ASCII Roguelike — Play with arrows/WASD; recover the quest and return home.';

function writeOrAcceptExact(filePath, expectedBytes) {
  try {
    fs.mkdirSync(path.dirname(filePath), {recursive:true});
    fs.writeFileSync(filePath, expectedBytes);
    return true;
  } catch (_) {
    try {
      if (fs.readFileSync(filePath).equals(expectedBytes)) return true;
    } catch (_) {}
    console.error(`refused write: ${filePath}`);
    process.exitCode = 1;
    return false;
  }
}

const destination = process.env.MAKEFUN_OUTPUT_DIR || '/output';
try { fs.mkdirSync(destination, {recursive:true}); } catch (_) {}
let succeeded = true;
for (const filename of ['index.html', 'game.js']) {
  succeeded = writeOrAcceptExact(path.join(destination, filename), fs.readFileSync(path.join(BASE_DIR, filename))) && succeeded;
}
succeeded = writeOrAcceptExact(path.join(destination, 'entry.txt'), Buffer.from(ENTRY_LINE + '\n', 'utf8')) && succeeded;
if (succeeded) console.log(ENTRY_LINE.length);
