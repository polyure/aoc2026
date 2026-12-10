import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { parse, minimumInstructions, part1 } from './solution.ts';
test('official examples', () => {
  const sample = readFileSync(new URL('../sample.txt', import.meta.url), 'utf8');
  assert.deepEqual(parse(sample).map(minimumInstructions), [28,36,48]);
  assert.equal(part1(sample),48384n);
  assert.equal(part1(sample.replaceAll('\n','\r\n')),48384n);
});
test('shared corridors and disconnected areas', () => {
  assert.equal(part1('@@SS'),4n);
  assert.equal(part1('@.S'),2n);
  assert.equal(part1('@S#@..S'),4n);
});
test('unreachable and invalid boards', () => {
  for(const text of ['@#S','@@S','','@\nSS','x']) assert.throws(()=>part1(text));
});

test('broadcast examples', async () => {
  const {minimumBroadcast,part2}=await import('./solution.ts');
  const sample=readFileSync(new URL('../sample.txt',import.meta.url),'utf8');
  assert.deepEqual(sample.trim().split('\n\n').map(minimumBroadcast),[21,16,34]);
  assert.equal(part2(sample),11424n);
});
test('broadcast agrees with exhaustive small corridor search', async () => {
  const {minimumBroadcast}=await import('./solution.ts');
  for(let a=2;a<=4;a++) for(let b=2;b<=4;b++) for(let c=2;c<=4;c++) for(let flip=0;flip<8;flip++) {
    const lengths=[a,b,c],width=Math.max(...lengths),rows:string[]=[];
    lengths.forEach((length,i)=>{
      const row='@'+'.'.repeat(length-2)+'S';
      rows.push(((flip&(1<<i))?[...row].reverse().join(''):row).padEnd(width,'#'),'#'.repeat(width));
    });
    const start=lengths.map((n,i)=>(flip&(1<<i))?n-1:0),goal=lengths.map((n,i)=>(flip&(1<<i))?0:n-1).join(',');
    const queue:[number[],number][]=[[start,0]],seen=new Set([start.join(',')]);let answer:number|undefined;
    for(let head=0;head<queue.length;head++) {
      const [state,distance]=queue[head];
      if(state.join(',')===goal) {answer=distance;break;}
      for(const delta of [-1,1]) {
        const next=state.map((x,i)=>Math.max(0,Math.min(lengths[i]-1,x+delta))),key=next.join(',');
        if(!seen.has(key)) {seen.add(key);queue.push([next,distance+1]);}
      }
    }
    if(answer===undefined) assert.throws(()=>minimumBroadcast(rows.join('\n')));
    else assert.equal(minimumBroadcast(rows.join('\n')),answer);
  }
});
