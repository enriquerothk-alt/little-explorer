const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const c = require('../js/content.js');
const { drawings } = require('../js/art.js');

const everything = [...Object.values(c.things).flat(), ...c.body];

test('every thing has a name in every language', () => {
  for (const thing of everything) {
    assert.strictEqual(thing.names.length, c.LANGS.length, thing.id);
    assert.ok(thing.names.every(Boolean), thing.id);
    if (thing.sounds) assert.strictEqual(thing.sounds.length, c.LANGS.length, thing.id);
  }
});

test('ids are unique and drawings exist', () => {
  assert.strictEqual(new Set(everything.map(t => t.id)).size, everything.length);
  for (const t of everything) if (t.art && t.art.startsWith('svg:')) assert.ok(drawings[t.art.slice(4)], t.art);
});

test('menu text and tips are complete in every language', () => {
  for (const lang of c.LANGS) {
    assert.deepStrictEqual(Object.keys(c.ui[lang]).sort(), Object.keys(c.ui.en).sort(), lang);
    assert.deepStrictEqual(Object.keys(c.tips[lang]).sort(), Object.keys(c.tips.en).sort(), lang);
  }
});

test('the game makes no network requests', () => {
  for (const f of fs.readdirSync(path.join(__dirname, '../js'))) {
    const src = fs.readFileSync(path.join(__dirname, '../js', f), 'utf8');
    assert.doesNotMatch(src, /fetch\(|XMLHttpRequest|WebSocket|https?:\/\//, f);
  }
});
