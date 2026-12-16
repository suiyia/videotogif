const test = require('node:test');
const assert = require('node:assert/strict');
const run = require('./calculator.js');
test('all included examples return a complete table', () => {
  for (const sample of ['3, 8, 12, 18', '4.5, 10, 15, 24', '2, 6, 8, 12']) {
    const result = run(sample);
    assert.ok(result.value && result.caption && result.rows.length);
    assert.ok(result.rows.every((row) => row.length === result.columns.length));
    assert.deepEqual(JSON.parse(JSON.stringify(result)), result);
  }
});
test('invalid input cannot reuse a previous result', () => {
  for (const sample of ['', null, '   ', '1'.repeat(501), '4'])
    assert.throws(() => run(sample));
});
test('Video frame budget boundaries', () => {
  assert.equal(run('1.25, 10').rows[0][1], '13');
  assert.equal(run('0.14, 100').rows[0][1], '14');
});
