/** Day 10: Icy Expanse. */
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
type Region = {graph: Map<number, number[]>; robots: number[]; shelters: Set<number>};
export function parse(text: string): Region[] {
  return text.trim().replace(/\r\n/g, '\n').split('\n\n').map(block => {
    const rows = block.split('\n'), width = rows[0].length;
    if (!width || rows.some(r => r.length !== width)) throw new Error('Expected rectangular regions');
    const paths = new Set<number>(), robots: number[] = [], shelters = new Set<number>();
    rows.forEach((row, y) => [...row].forEach((tile, x) => {
      if (!'#.@S'.includes(tile)) throw new Error('Invalid tile');
      const n = y * width + x;
      if (tile !== '#') paths.add(n);
      if (tile === '@') robots.push(n);
      if (tile === 'S') shelters.add(n);
    }));
    const graph = new Map<number, number[]>();
    for (const n of paths) {
      const x = n % width, y = Math.floor(n / width);
      graph.set(n, [[x,y-1],[x+1,y],[x,y+1],[x-1,y]].filter(([a,b]) => a>=0 && a<width && b>=0 && b<rows.length && paths.has(b*width+a)).map(([a,b]) => b*width+a));
    }
    return {graph, robots, shelters};
  });
}
export function minimumInstructions({graph, robots, shelters}: Region): number {
  const remaining = new Set(graph.keys());
  let total = 0;
  while (remaining.size) {
    const first = remaining.values().next().value!;
    remaining.delete(first);
    const component = new Set([first]), stack = [first];
    while (stack.length) for (const n of graph.get(stack.pop()!)!) if (remaining.delete(n)) { component.add(n); stack.push(n); }
    const start = robots.filter(n => component.has(n)).sort((a,b)=>a-b);
    const goals = new Set([...shelters].filter(n => component.has(n)));
    if (goals.size < start.length) throw new Error('Not enough reachable shelters');
    const queue: [number[], number][] = [[start,0]], seen = new Set([start.join(',')]);
    let found = false;
    for (let head=0;head<queue.length;head++) {
      const [state, steps] = queue[head];
      if (state.every(n=>goals.has(n))) { total += steps; found = true; break; }
      for (let i=0;i<state.length;i++) for (const neighbor of graph.get(state[i])!) if (!state.includes(neighbor)) {
        const next = [...state]; next[i] = neighbor; next.sort((a,b)=>a-b);
        const key = next.join(',');
        if (!seen.has(key)) { seen.add(key); queue.push([next,steps+1]); }
      }
    }
    if (!found) throw new Error('Shelters are unreachable');
  }
  return total;
}
export function part1(text: string): bigint {
  return parse(text).reduce((p,r)=>p*BigInt(minimumInstructions(r)),1n);
}

type Entry = {f: number; steps: number; state: number[]};
class Heap {
  data: Entry[] = [];
  less(a: Entry, b: Entry): boolean { return a.f < b.f || (a.f === b.f && a.steps > b.steps); }
  push(item: Entry): void {
    let i = this.data.length; this.data.push(item);
    while (i > 0) {
      const p = Math.floor((i-1)/2);
      if (!this.less(item,this.data[p])) break;
      this.data[i] = this.data[p]; i=p;
    }
    this.data[i]=item;
  }
  pop(): Entry {
    const result = this.data[0], last = this.data.pop()!;
    if (this.data.length) {
      let i=0;
      while (2*i+1 < this.data.length) {
        let c=2*i+1;
        if(c+1<this.data.length && this.less(this.data[c+1],this.data[c])) c++;
        if(!this.less(this.data[c],last)) break;
        this.data[i]=this.data[c]; i=c;
      }
      this.data[i]=last;
    }
    return result;
  }
}
export function minimumBroadcast(block: string): number {
  const region = parse(block)[0], {graph, robots, shelters} = region;
  const width = block.split('\n')[0].length;
  const transitions: number[][][] = [], goals: number[] = [], occupied = new Set<number>();
  for(const robot of robots) {
    const nodes=[robot], seen=new Set(nodes);
    for(let i=0;i<nodes.length;i++) for(const n of graph.get(nodes[i])!) if(!seen.has(n)) {seen.add(n);nodes.push(n);}
    if(nodes.some(n=>occupied.has(n))) throw new Error('Broadcast search requires isolated robot areas');
    nodes.forEach(n=>occupied.add(n));
    const targets=nodes.filter(n=>shelters.has(n));
    if(targets.length!==1) throw new Error('Expected one shelter per robot area');
    const index=new Map(nodes.map((n,i)=>[n,i]));
    transitions.push(nodes.map(n=>[-width,1,width,-1].map(delta=>graph.get(n)!.includes(n+delta)?index.get(n+delta)!:index.get(n)!)));
    goals.push(index.get(targets[0])!);
  }
  if(!robots.length) return 0;
  if(robots.length===1) return minimumInstructions(region);
  const tables: {a:number;b:number;size:number;dist:Int32Array}[]=[];
  for(let a=0;a<robots.length;a++) for(let b=a+1;b<robots.length;b++) {
    const ta=transitions[a],tb=transitions[b],size=tb.length;
    const reverse=[ta,tb].map(t=>{
      const rev: number[][][]=t.map(()=>Array.from({length:4},()=>[]));
      t.forEach((moves,source)=>moves.forEach((destination,d)=>rev[destination][d].push(source)));
      return rev;
    });
    const dist=new Int32Array(ta.length*size).fill(-1),goal=goals[a]*size+goals[b];
    const queue=new Int32Array(dist.length);let head=0,tail=0;queue[tail++]=goal;dist[goal]=0;
    while(head<tail) {
      const state=queue[head++],x=Math.floor(state/size),y=state%size;
      for(let d=0;d<4;d++) for(const px of reverse[0][x][d]) for(const py of reverse[1][y][d]) {
        const previous=px*size+py;
        if(dist[previous]<0) {dist[previous]=dist[state]+1;queue[tail++]=previous;}
      }
    }
    tables.push({a,b,size,dist});
  }
  const heuristic=(state:number[]):number=>{
    let result=0;
    for(const {a,b,size,dist} of tables) { const d=dist[state[a]*size+state[b]];if(d<0)return -1;result=Math.max(result,d); }
    return result;
  };
  const start=robots.map(()=>0),initial=heuristic(start),goalKey=goals.join(',');
  if(initial<0) throw new Error('No broadcast solution');
  if(robots.length===2) return initial;
  const best=new Map([[start.join(','),0]]),heap=new Heap();heap.push({f:initial,steps:0,state:start});
  while(heap.data.length) {
    const {steps,state}=heap.pop(),key=state.join(',');
    if(best.get(key)!==steps) continue;
    if(key===goalKey) return steps;
    for(let d=0;d<4;d++) {
      const next=state.map((p,i)=>transitions[i][p][d]),nk=next.join(',');
      if(steps+1<(best.get(nk)??Infinity)) {
        const h=heuristic(next);
        if(h>=0) {best.set(nk,steps+1);heap.push({f:steps+1+h,steps:steps+1,state:next});}
      }
    }
  }
  throw new Error('No broadcast solution');
}
export function part2(text: string): bigint {
  return text.trim().replace(/\r\n/g,'\n').split('\n\n').reduce((p,b)=>p*BigInt(minimumBroadcast(b)),1n);
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const text = readFileSync(process.argv[2] ?? new URL('../input.txt', import.meta.url), 'utf8');
  console.log(`Part 1: ${part1(text)}`);
  console.log(`Part 2: ${part2(text)}`);
}
