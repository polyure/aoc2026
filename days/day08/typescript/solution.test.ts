import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { password, part1, part2 } from './solution.ts';
test('official examples', () => {
  const text = readFileSync(new URL('../sample.txt', import.meta.url), 'utf8');
  assert.equal(part1(text), 'dceacbed');
  assert.equal(part2(text), 'edebcaac');
});
test('compare all positions with literal expansion', () => {
  for (const seed of ['ab', 'abc', 'abcde', 'spwrnjck']) {
    let expanded = seed;
    for (let n = 1; n <= 100; n++) expanded += [...expanded.slice(n-1, 2*n-1)].reverse().join('');
    assert.equal(password(seed, 1n, expanded.length), expanded);
    for (let start = 1; start < 200; start += 3) assert.equal(password(seed, BigInt(start), 17), expanded.slice(start-1, start+16));
  }
});
test('huge exact step boundaries', () => {
  const seed = 'abcde', n = 10n ** 30n;
  const start = BigInt(seed.length) + n * (n-1n) / 2n + 1n;
  assert.equal(password(seed, start, 1), password(seed, 2n*n-1n, 1));
  assert.equal(password(seed, start+n-1n, 1), password(seed, n, 1));
});
test('validation', () => {
  assert.equal(password('ab', 1n, 0), '');
  assert.throws(() => password('a', 1n, 2));
  assert.throws(() => password('ab', 0n, 2));
  assert.throws(() => password('ab', 1n, -1));
  assert.throws(() => part1('bad input'));
});
