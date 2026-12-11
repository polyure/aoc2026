/** Day 11: Sprawling Warehouse. */
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
type Instruction = {sign: bigint; value: bigint; comparison?: string; threshold?: bigint};
export function parse(text: string): Instruction[] {
  if (!text.trim()) return [];
  return text.trim().split(/\r?\n/).map(line => {
    const m=/^acc = (?:acc \+ (-?\d+)|(-?\d+) - acc)(?: if acc ([<>]) (-?\d+))?$/.exec(line);
    if(!m) throw new Error('Invalid instruction');
    return {sign:m[1]!==undefined?1n:-1n,value:BigInt(m[1]??m[2]),comparison:m[3],threshold:m[4]===undefined?undefined:BigInt(m[4])};
  });
}
export function execute(program: Instruction[], acc: bigint): bigint {
  for(const {sign,value,comparison,threshold} of program) {
    if(comparison===undefined || (comparison==='<'?acc<threshold!:acc>threshold!)) acc=sign*acc+value;
  }
  return acc;
}
export function part1(text: string): bigint { return execute(parse(text),2026n); }

export function preimages(program: Instruction[], target=2026n): [bigint,bigint][] {
  let intervals: [bigint,bigint][]=[[target,target]];
  for(const {sign,value,comparison,threshold} of [...program].reverse()) {
    const candidates: [bigint,bigint][]=[];
    for(let [lo,hi] of intervals) {
      let [a,b]=sign===1n?[lo-value,hi-value]:[value-hi,value-lo];
      if(comparison===undefined) {candidates.push([a,b]);continue;}
      if(comparison==='<') {
        if(b>=threshold!) b=threshold!-1n;
        if(lo<threshold!) lo=threshold!;
      } else {
        if(a<=threshold!) a=threshold!+1n;
        if(hi>threshold!) hi=threshold!;
      }
      if(a<=b) candidates.push([a,b]);
      if(lo<=hi) candidates.push([lo,hi]);
    }
    candidates.sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:0);
    intervals=[];
    for(const [lo,hi] of candidates) {
      const last=intervals.at(-1);
      if(last && lo<=last[1]+1n) {if(hi>last[1]) last[1]=hi;}
      else intervals.push([lo,hi]);
    }
  }
  return intervals;
}
export function part2(text: string): bigint {
  return preimages(parse(text)).reduce((sum,[lo,hi])=>sum+hi-lo+1n,0n);
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const text = readFileSync(process.argv[2] ?? new URL('../input.txt', import.meta.url), 'utf8');
  console.log(`Part 1: ${part1(text)}`);
  console.log(`Part 2: ${part2(text)}`);
}
