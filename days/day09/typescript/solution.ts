/** Day 9: Peaceful Parlor. */
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const shapes: Record<string, number> = {'|': 5, '-': 10, F: 6, '7': 12, L: 3, J: 9, '#': 0};
const costs: Record<number, number> = {5: 2, 10: 3, 6: 5, 12: 7, 3: 11, 9: 13, 0: 0};
const directions = [[0, -1], [1, 0], [0, 1], [-1, 0]];
export function deduce(text: string): {width: number; domains: number[][]} {
  const rows = text.trim().split(/\r?\n/), width = rows[0].length, height = rows.length;
  if (!width || rows.some(row => row.length !== width)) throw new Error('Expected a rectangular board');
  const domains = rows.flatMap(row => [...row].map(tile => {
    if (tile === '.') return [5, 10, 6, 12, 3, 9];
    if (!(tile in shapes)) throw new Error('Invalid tile');
    return [shapes[tile]];
  }));
  propagate(width, domains);
  return {width, domains};
}
function propagate(width: number, domains: number[][]): void {
  const height = domains.length / width;
  const queue = domains.map((_, i) => i), pending = new Set(queue);
  for (let head = 0; head < queue.length; head++) {
    const index = queue[head]; pending.delete(index);
    const x = index % width, y = Math.floor(index / width);
    let choices = domains[index];
    const neighbors: number[] = [];
    for (let d = 0; d < 4; d++) {
      const nx = x + directions[d][0], ny = y + directions[d][1];
      const neighbor = nx >= 0 && nx < width && ny >= 0 && ny < height ? ny * width + nx : -1;
      const other = neighbor < 0 ? [0] : domains[neighbor];
      choices = choices.filter(mask => other.some(m => Boolean(mask & (1 << d)) === Boolean(m & (1 << ((d+2) % 4)))));
      if (neighbor >= 0) neighbors.push(neighbor);
    }
    if (!choices.length) throw new Error('Board has incompatible traces');
    if (choices.length !== domains[index].length) {
      domains[index] = choices;
      for (const neighbor of neighbors) if (!pending.has(neighbor)) { queue.push(neighbor); pending.add(neighbor); }
    }
  }
}
export function part1(text: string): number {
  const {width, domains} = deduce(text);
  return domains.reduce((sum, choices, i) => sum + (choices.length === 1 ? costs[choices[0]] * (1 + Math.floor(i / width) + 1000 * (i % width)) : 0), 0);
}
export function repair(text: string): {width: number; domains: number[][]} {
  const {width, domains} = deduce(text);
  const total = domains.filter(d => d[0] !== 0).length;
  while (true) {
    const parent = domains.map((_, i) => i), size = domains.map(() => 1);
    const find = (node: number): number => {
      while (parent[node] !== node) { parent[node] = parent[parent[node]]; node = parent[node]; }
      return node;
    };
    for (let i = 0; i < domains.length; i++) {
      const forced = domains[i].reduce((a, b) => a & b, 15);
      for (const [direction, neighbor] of [[1, i+1], [2, i+width]]) if (forced & (1 << direction)) {
        const a = find(i), b = find(neighbor);
        if (a === b) {
          if (size[a] !== total) throw new Error('Premature closed loop');
        } else { parent[b] = a; size[a] += size[b]; }
      }
    }
    let changed = false;
    for (let i = 0; i < domains.length; i++) {
      for (const [direction, neighbor] of [[1, i+1], [2, i+width]]) {
        const bit = 1 << direction, opposite = 1 << ((direction+2) % 4);
        if (domains[i].some(m => m & bit) && !domains[i].every(m => m & bit)) {
          if (find(i) === find(neighbor) && size[find(i)] < total) {
            domains[i] = domains[i].filter(m => !(m & bit));
            domains[neighbor] = domains[neighbor].filter(m => !(m & opposite));
            changed = true;
          }
        }
      }
    }
    if (!changed) {
      if (domains.some(d => d.length !== 1)) throw new Error('Single-loop deductions did not uniquely resolve the board');
      return {width, domains};
    }
    propagate(width, domains);
  }
}
export function part2(text: string): number {
  const {width, domains} = repair(text);
  return domains.reduce((sum, d, i) => sum + costs[d[0]] * (1 + Math.floor(i / width) + 1000 * (i % width)), 0);
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const text = readFileSync(process.argv[2] ?? new URL('../input.txt', import.meta.url), 'utf8');
  console.log(`Part 1: ${part1(text)}`);
  console.log(`Part 2: ${part2(text)}`);
}
