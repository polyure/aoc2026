import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { locate, part1, part2 } from './solution.ts';
test('official sample', () => {
  assert.equal(part1(readFileSync(new URL('../sample.txt', import.meta.url), 'utf8')), '10185,13797');
});
test('constraint fixtures in either order', () => {
  const cases = JSON.parse(readFileSync(new URL('../examples.json', import.meta.url), 'utf8'));
  for (const c of cases) for (const lines of [c.text.split('\n'), c.text.split('\n').reverse()]) {
    const text = lines.join('\n');
    if (c.error) assert.throws(() => locate(text, c.target), c.name);
    else {
      assert.equal(locate(text, c.target), c.expected, c.name);
      assert.equal(part2(text), c.expected, c.name);
    }
  }
});
test('generated cyclic systems with known coordinates', () => {
  for (let x = -10; x <= 10; x++) for (let y = -3; y <= 3; y++) {
    const text = `A is between B and C\nB is between A and D\nC is at ${x-2},${y-4}\nD is at ${x+4},${y+8}\nX is +0,+0 from A`;
    assert.equal(part2(text), `${x},${y}`);
  }
});
