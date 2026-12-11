import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { parse, execute, preimages, part1, part2 } from './solution.ts';
function expand(ranges: [bigint,bigint][]): bigint[] {
  const result:bigint[]=[];
  for(const [a,b] of ranges) for(let x=a;x<=b;x++) result.push(x);
  return result;
}
test('official examples including all 40 preimages',()=>{
  const text=readFileSync(new URL('../sample.txt',import.meta.url),'utf8');
  assert.equal(part1(text),3545n);assert.equal(part2(text),40n);
  const expected=[412,415,416,421,422,423,424,429,430,433,438,441,442,447,448,449,450,455,456,459,460,463,464,469,470,471,472,477,478,481,486,489,490,495,496,497,498,503,504,507];
  assert.deepEqual(expand(preimages(parse(text))),expected.map(BigInt));
});
test('exhaustive short programs against forward enumeration',()=>{
  const instructions=['acc = acc + -2','acc = 3 - acc','acc = acc + 2 if acc < 0','acc = -1 - acc if acc > 1','acc = acc + 0 if acc > 0','acc = 0 - acc if acc < -1'];
  for(const a of instructions) for(const b of instructions) for(const c of instructions) {
    const program=parse([a,b,c].join('\n'));
    for(let target=-3n;target<=3n;target++) {
      const expected:bigint[]=[];
      for(let x=-12n;x<=12n;x++) if(execute(program,x)===target) expected.push(x);
      assert.deepEqual(expand(preimages(program,target)),expected);
    }
  }
});
test('strict boundaries and exact large negative preimages',()=>{
  const p=parse('acc = acc + 10 if acc < 100');
  assert.equal(execute(p,100n),100n);
  assert.deepEqual(preimages(p,100n),[[90n,90n],[100n,100n]]);
  assert.deepEqual(preimages(parse('acc = acc + 0 if acc > 0'),1n),[[1n,1n]]);
  assert.deepEqual(preimages(parse('acc = acc + 9007199254740993'),0n),[[-9007199254740993n,-9007199254740993n]]);
  assert.throws(()=>parse('acc *= 2'));
});
