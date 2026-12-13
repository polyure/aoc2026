/** Day 12: Unfathomable Workshop — exact doorway graph composition. */
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
type Room = { template: string[]; maze: string[] };
type Matrix = (bigint | undefined)[][];
type Entry = [bigint, number];

export function parse(text: string): Map<string, Room> {
  const rooms = new Map<string, Room>();
  for (const block of text.trim().split(/(?=Room ")/)) {
    if (!block.trim()) continue;
    const match = /^Room "(.)":\s*([\s\S]*?)\s*$/.exec(block);
    if (!match) throw new Error('Invalid room header');
    const [name, body] = match.slice(1);
    const diagrams = body.trim().split(/\r?\n\s*\r?\n/);
    if (diagrams.length !== 2 || rooms.has(name)) throw new Error('Expected two diagrams and unique room names');
    rooms.set(name, {template: diagrams[0].split(/\r?\n/), maze: diagrams[1].split(/\r?\n/)});
  }
  if (!rooms.has('T')) throw new Error('Missing room T');
  const n = rooms.get('T')!.template.length, mid = Math.floor(n / 2);
  if (n < 3 || n % 2 === 0) throw new Error('Expected odd room size >= 3');
  for (const {template, maze} of rooms.values()) {
    if ([template, maze].some(g => g.length !== n || g.some(row => row.length !== n))) throw new Error('Room diagrams must be equally sized squares');
    if (template.some(row => [...row].some(ch => !rooms.has(ch)))) throw new Error('Unknown room reference');
    if (maze.some(row => /[^.#]/.test(row))) throw new Error('Invalid maze character');
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
      if (r === 0 || r === n-1 || c === 0 || c === n-1) {
        const door = ((r === 0 || r === n-1) && c === mid) || ((c === 0 || c === n-1) && r === mid);
        if ((maze[r][c] === '.') !== door) throw new Error('Expected one centered doorway per side');
      }
    }
  }
  return rooms;
}

export function mundane(maze: string[]): Matrix {
  const n = maze.length, mid = Math.floor(n / 2);
  const ports = [mid, mid*n+n-1, (n-1)*n+mid, mid*n];
  return ports.map(start => {
    const distances = new Map<number, bigint>([[start, 0n]]), queue = [start];
    for (let head = 0; head < queue.length; head++) {
      const node = queue[head], r = Math.floor(node/n), c = node%n;
      for (const [x,y] of [[r-1,c],[r+1,c],[r,c-1],[r,c+1]]) {
        const next = x*n+y;
        if (x >= 0 && x < n && y >= 0 && y < n && maze[x][y] === '.' && !distances.has(next)) {
          distances.set(next, distances.get(node)! + 1n); queue.push(next);
        }
      }
    }
    return ports.map(p => distances.get(p));
  });
}

class Heap {
  data: Entry[] = [];
  push(item: Entry): void {
    let i = this.data.length; this.data.push(item);
    while (i > 0) {
      const parent = Math.floor((i-1)/2);
      if (this.data[parent][0] <= item[0]) break;
      this.data[i] = this.data[parent]; i = parent;
    }
    this.data[i] = item;
  }
  pop(): Entry {
    const first = this.data[0], last = this.data.pop()!;
    if (this.data.length) {
      let i = 0;
      while (2*i+1 < this.data.length) {
        let child = 2*i+1;
        if (child+1 < this.data.length && this.data[child+1][0] < this.data[child][0]) child++;
        if (last[0] <= this.data[child][0]) break;
        this.data[i] = this.data[child]; i = child;
      }
      this.data[i] = last;
    }
    return first;
  }
}

export function compose(template: string[], matrices: Map<string, Matrix>): Matrix {
  const n = template.length, mid = Math.floor(n/2);
  const graph: [number, bigint][][] = Array.from({length: 4*n*n}, () => []);
  function edge(a: number, b: number, weight: bigint) {
    graph[a].push([b,weight]); graph[b].push([a,weight]);
  }
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
    const base = 4*(r*n+c), matrix = matrices.get(template[r][c])!;
    for (let a = 0; a < 4; a++) for (let b = a+1; b < 4; b++) {
      if (matrix[a][b] !== undefined) edge(base+a, base+b, matrix[a][b]!);
    }
    if (c+1 < n) edge(base+1, base+7, 1n);
    if (r+1 < n) edge(base+2, base+4*n, 1n);
  }
  const boundary = new Set<number>();
  for (let i = 0; i < n; i++) {
    boundary.add(4*i); boundary.add(4*(i*n+n-1)+1);
    boundary.add(4*((n-1)*n+i)+2); boundary.add(4*i*n+3);
  }
  const ports = [4*mid, 4*(mid*n+n-1)+1, 4*((n-1)*n+mid)+2, 4*mid*n+3];
  // Discard only exterior doorways whose component has no other exterior exit.
  const seen = new Set<number>();
  for (const start of boundary) {
    if (seen.has(start)) continue;
    seen.add(start);
    const stack = [start], exits: number[] = [];
    while (stack.length) {
      const node = stack.pop()!;
      if (boundary.has(node)) exits.push(node);
      for (const [neighbor] of graph[node]) if (!seen.has(neighbor)) {seen.add(neighbor); stack.push(neighbor);}
    }
    if (exits.length > 1 && exits.some(node => !ports.includes(node))) throw new Error('Noncentral doorways form a through route; compression unsupported');
  }
  return ports.map(start => {
    const distances = new Map<number, bigint>([[start, 0n]]), queue = new Heap();
    queue.push([0n,start]);
    while (queue.data.length) {
      const [distance, node] = queue.pop();
      if (distance !== distances.get(node)) continue;
      for (const [neighbor, weight] of graph[node]) {
        const candidate = distance+weight, old = distances.get(neighbor);
        if (old === undefined || candidate < old) {distances.set(neighbor,candidate); queue.push([candidate,neighbor]);}
      }
    }
    return ports.map(p => distances.get(p));
  });
}

export function solve(text: string, expansions = 8): bigint {
  if (!Number.isSafeInteger(expansions) || expansions < 0) throw new Error('Expansion count must be a nonnegative integer');
  const rooms = parse(text);
  let matrices = new Map([...rooms].map(([name,{maze}]) => [name,mundane(maze)]));
  for (let level = 0; level <= expansions; level++) {
    matrices = new Map([...rooms].map(([name,{template}]) => [name,compose(template,matrices)]));
  }
  const answer = matrices.get('T')![3][1];
  if (answer === undefined) throw new Error('Receiving department is unreachable');
  return answer;
}
export function part1(text: string): bigint { return solve(text,8); }
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const text = readFileSync(process.argv[2] ?? new URL('../input.txt', import.meta.url), 'utf8');
  console.log(`Part 1: ${part1(text)}`);
}
