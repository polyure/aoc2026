/** Day 6: Obscured Airfield. */
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export function parse(text: string): Map<number, Set<number>> {
  const graph = new Map<number, Set<number>>();
  for (const line of text.trim().split(/\r?\n/)) {
    if (!line.trim()) continue;
    const [source, targets] = line.split('-');
    const a = Number(source);
    if (!graph.has(a)) graph.set(a, new Set());
    for (const target of targets.split(',')) {
      const b = Number(target);
      if (!graph.has(b)) graph.set(b, new Set());
      graph.get(a)!.add(b);
      graph.get(b)!.add(a);
    }
  }
  return graph;
}

export function distances(graph: Map<number, Set<number>>, start: number): Map<number, number> {
  const result = new Map([[start, 0]]);
  const queue = [start];
  for (let index = 0; index < queue.length; index++) {
    const node = queue[index];
    for (const neighbor of graph.get(node)!) {
      if (!result.has(neighbor)) {
        result.set(neighbor, result.get(node)! + 1);
        queue.push(neighbor);
      }
    }
  }
  return result;
}

export function part1(text: string): number {
  const graph = parse(text);
  const side = Math.sqrt(graph.size);
  const corners = [...graph.keys()].filter(node => graph.get(node)!.size === 2);
  if (!Number.isInteger(side) || side % 2 !== 1 || corners.length !== 4) throw new Error('Expected an odd square grid');
  const maps = corners.map(corner => distances(graph, corner));
  const centers = [...graph.keys()].filter(node => maps.every(d => d.get(node) === side - 1));
  if (centers.length !== 1) throw new Error('Expected a unique grid center');
  return centers[0];
}

export function part2(text: string, anchors: Map<number, [number, number]> = new Map([
  [1, [47, 30]], [2, [29, 59]], [3, [56, 35]],
]), target = 2026): string {
  const graph = parse(text);
  const side = Math.sqrt(graph.size);
  const corners = [...graph.keys()].filter(n => graph.get(n)!.size === 2);
  const a = distances(graph, corners[0]);
  const adjacent = corners.find(n => a.get(n) === side - 1)!;
  const b = distances(graph, adjacent);
  const coords = new Map<number, [number, number]>();
  for (const n of graph.keys()) {
    const x = (a.get(n)! - b.get(n)! + side - 1) / 2;
    coords.set(n, [x, a.get(n)! - x]);
  }
  const matches = new Set<string>();
  for (const swap of [false, true]) for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
    const transform = (n: number): [number, number] => {
      const [x, y] = coords.get(n)!;
      return swap ? [sx * y, sy * x] : [sx * x, sy * y];
    };
    const [first, point] = [...anchors][0];
    const [x, y] = transform(first);
    const dx = point[0] - x, dy = point[1] - y;
    if ([...anchors].every(([n, p]) => {
      const [u, v] = transform(n);
      return u + dx === p[0] && v + dy === p[1];
    })) {
      const [u, v] = transform(target);
      matches.add(`${u + dx},${v + dy}`);
    }
  }
  if (matches.size !== 1) throw new Error('Anchors do not determine unique target coordinates');
  return [...matches][0];
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const text = readFileSync(process.argv[2] ?? new URL('../input.txt', import.meta.url), 'utf8');
  console.log(`Part 1: ${part1(text)}`);
  console.log(`Part 2: ${part2(text)}`);
}
