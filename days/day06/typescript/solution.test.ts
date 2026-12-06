import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { part1, part2 } from './solution.ts';
const sample = readFileSync(new URL('../sample.txt', import.meta.url), 'utf8');
test('official examples and duplicate reversed edges', () => {
  assert.equal(part1(sample), 6);
  assert.equal(part1(sample + '\n8-7\n7-8\n'), 6);
  assert.equal(part2(sample, new Map([[1, [11, 20]], [2, [10, 22]], [3, [12, 20]]]), 7), '12,22');
});
test('generated grids, every orientation and target', () => {
  for (const side of [3, 5, 9]) {
    const id = (x: number, y: number) => 100 + ((x + side * y) * 7) % (side * side);
    const edges: string[] = [];
    for (let y = 0; y < side; y++) for (let x = 0; x < side; x++) {
      if (x + 1 < side) edges.push(`${id(x + 1, y)}-${id(x, y)}`);
      if (y + 1 < side) edges.push(`${id(x, y + 1)}-${id(x, y)}`);
    }
    const text = edges.reverse().join('\n');
    assert.equal(part1(text), id(Math.floor(side / 2), Math.floor(side / 2)));
    for (const swap of [false, true]) for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
      const position = (x: number, y: number): [number, number] => swap ? [sx * y + 50, sy * x - 20] : [sx * x + 50, sy * y - 20];
      const anchors = new Map<number, [number, number]>([[id(0, 0), position(0, 0)], [id(1, 0), position(1, 0)], [id(0, 1), position(0, 1)]]);
      for (let y = 0; y < side; y++) for (let x = 0; x < side; x++) {
        assert.equal(part2(text, anchors, id(x, y)), position(x, y).join(','));
      }
    }
  }
});
test('inconsistent anchors fail', () => {
  assert.throws(() => part2(sample, new Map([[1, [0, 0]], [2, [0, 0]], [3, [0, 0]]]), 7));
});
