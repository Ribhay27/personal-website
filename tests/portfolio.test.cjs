const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
const markup = html.split('<body')[1].split('<script>')[0];
const ids = text => Array.from(text.matchAll(/\bid="([^"]+)"/g), match => match[1]);

test('navigation and dialog targets exist', () => {
  const targets = new Set(ids(markup));
  for (const [, id] of markup.matchAll(/(?:href="#|aria-controls=")([^"]+)"/g)) {
    assert.ok(targets.has(id), 'Missing target ' + id);
  }
});

test('all project entries have a source link and a summary', () => {
  const work = markup.match(/<section id="work">([\s\S]*?)<\/section>/)[1];
  const projects = work.match(/<details[^>]*>[\s\S]*?<\/details>/g);
  assert.ok(projects.length > 0);
  for (const project of projects) {
    assert.match(project, /<summary>/);
    assert.match(project, /href="https:\/\/github.com\/Ribhay27\/[^"]+"/);
  }
});

// Run the actual SVG generators without the browser's layout or animation APIs.
const generators = script.slice(script.indexOf('function scenery('), script.indexOf('const art='))
  + script.slice(script.indexOf('const order='), script.indexOf('const root='))
  + script.slice(script.indexOf('const repeat='), script.indexOf('function sculpture('))
  + script.slice(script.indexOf('function folioArt('), script.indexOf('function paint('));
const art = vm.runInNewContext(generators + '\n;({scenery, illustration, folioArt})');

for (const mobile of [false, true]) {
  test('SVG references resolve without duplicate IDs on ' + (mobile ? 'mobile' : 'desktop'), () => {
    for (const svg of [art.scenery(mobile), art.illustration(2, mobile), art.folioArt()]) {
      assert.doesNotMatch(svg, /NaN|Infinity/);
      const generated = ids(svg);
      const all = [...ids(markup), ...generated];
      assert.equal(new Set(all).size, all.length, 'An SVG ID collides with another element');
      for (const [, id] of svg.matchAll(/url\(#([^)]+)\)/g)) {
        assert.ok(generated.includes(id), 'Missing SVG definition ' + id);
      }
    }
  });
}

test('project count and displayed numbers match the project list', () => {
  const section = markup.match(/<section id="work">([\s\S]*?)<\/section>/)[1];
  const total = Number(section.match(/<sup>(\d+)<\/sup>/)[1]);
  const numbers = Array.from(section.matchAll(/<summary><small>(\d+)<\/small>/g), m => Number(m[1]));
  assert.equal(total, section.match(/<details\b/g).length);
  assert.deepEqual(numbers, Array.from({length: total}, (_, i) => i + 1));
});

test('Sunset opens on startup and browser history restore', () => {
  const init = script.slice(script.indexOf('selectLook(0)'), script.indexOf('mobile.onchange='));
  const handlers = {};
  const state = {
    location: {search: '?theme=graphite'},
    current: 7,
    selectLook(id) { state.current = id; },
    window: {addEventListener(name, handler) { handlers[name] = handler; }}
  };
  vm.runInNewContext(init, state);
  assert.equal(state.current, 0);
  state.current = 8;
  handlers.pageshow({persisted: false});
  assert.equal(state.current, 8);
  handlers.pageshow({persisted: true});
  assert.equal(state.current, 0);
});
