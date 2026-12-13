import { strict as assert } from 'node:assert';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { compose, parse, solve } from './solution.ts';
const sample = readFileSync(new URL('../sample.txt',import.meta.url),'utf8');
function expandedDistance(text: string, expansions: number): bigint | undefined {
  const rooms = parse(text), n = rooms.get('T')!.template.length;
  let grid = rooms.get('T')!.template;
  for (let level = 0; level < expansions; level++) grid = grid.flatMap(row => Array.from({length:n}, (_,i) => [...row].map(ch=>rooms.get(ch)!.template[i]).join('')));
  grid = grid.flatMap(row => Array.from({length:n}, (_,i) => [...row].map(ch=>rooms.get(ch)!.maze[i]).join('')));
  const size = grid.length, queue: [number,number][] = [], seen = new Set<number>();
  for (let r=0;r<size;r++) if(grid[r][0]==='.') {queue.push([r*size,0]);seen.add(r*size);}
  for(let head=0;head<queue.length;head++) {
    const [node,d]=queue[head], r=Math.floor(node/size), c=node%size;
    if(c===size-1) return BigInt(d);
    for(const [x,y] of [[r-1,c],[r+1,c],[r,c-1],[r,c+1]]) {
      const next=x*size+y;
      if(x>=0 && x<size && y>=0 && y<size && grid[x][y]==='.' && !seen.has(next)) {seen.add(next);queue.push([next,d+1]);}
    }
  }
}
test('official example and independent fully expanded BFS',()=>{
  assert.equal(solve(sample),19472200n); assert.equal(solve(sample,0),40n);
  for(let depth=0;depth<3;depth++) assert.equal(solve(sample,depth),expandedDistance(sample,depth));
});
test('reject compression that discards through routes',()=>{
  const matrix=Array.from({length:4},(_,a)=>Array.from({length:4},(_,b)=>a===b?0n:2n));
  assert.throws(()=>compose(['TTT','TTT','TTT'],new Map([['T',matrix]])),/through route/);
});
test('unreachable, invalid input, and line endings',()=>{
  const isolated='Room "T":\n\nTTT\nTTT\nTTT\n\n#.#\n.#.\n#.#\n';
  assert.throws(()=>solve(isolated,0),/unreachable/);
  for(const text of ['',sample.replace('92tt9','X2tt9'),sample.replace('##.##','#####')]) assert.throws(()=>solve(text,0));
  assert.throws(()=>solve(sample,-1));
  assert.equal(solve(sample.replaceAll('\n','\r\n'),0),40n);
});
test('exact large distances and steps across room boundaries',()=>{
  const isolated: (bigint | undefined)[][] = Array.from({length:4},(_,a)=>Array.from({length:4},(_,b)=>a===b?0n:undefined));
  const horizontal = isolated.map(row=>[...row]), weight = 10n**20n;
  horizontal[1][3] = horizontal[3][1] = weight;
  const matrix = compose(['III','HHH','III'],new Map([['I',isolated],['H',horizontal]]));
  assert.equal(matrix[3][1],3n*weight+2n);
});
