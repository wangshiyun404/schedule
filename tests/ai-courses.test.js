const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '../public');
const read = name => fs.readFileSync(path.join(root, name), 'utf8');
const course = 'ai-courses/cs329z/';

test('home and AI resources offer analysis first, then courses', () => {
  for (const file of ['index.html', 'builders.html']) {
    const html = read(file);
    const analysis = html.indexOf('id="ai-analysis"');
    assert.ok(analysis >= 0 && html.indexOf('id="ai-courses"') > analysis);
    assert.ok(html.includes('href="https://artificialanalysis.ai/"'));
    assert.ok(html.includes('href="' + course + '"'));
    assert.doesNotMatch(html, /AI Builders|AI Videos|builders\.js|筛选原则|关注名单/);
  }
});

test('CS329Z search entries resolve to 1491 translated pages and two talks', () => {
  const index = JSON.parse(read(course + 'search-index.json'));
  const pages = new Map();
  const catalog = read(course + 'index.html');
  for (const [id, page, title, text] of index) {
    if (!pages.has(id)) {
      assert.ok(catalog.includes('href="lecture-' + id + '.html"'));
      pages.set(id, read(course + 'lecture-' + id + '.html'));
    }
    assert.ok(text && pages.get(id).includes(title));
    if (page) assert.ok(pages.get(id).includes('id="p' + page + '"'));
  }
  assert.equal(pages.size, 19);
  assert.equal(index.filter(row => row[1]).length, 1491);
  assert.deepEqual(index.filter(row => !row[1]).map(row => row[0]), ['14','16']);
  assert.equal((read(course + 'readings.html').match(/<details>/g) || []).length, 57);
});
