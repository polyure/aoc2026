import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { deduce, repair, part1, part2 } from './solution.ts';
const cases = JSON.parse(readFileSync(new URL('../examples.json', import.meta.url), 'utf8'));
function render({width, domains}: ReturnType<typeof repair>): string {
  const names: Record<number, string> = {5:'|',10:'-',6:'F',12:'7',3:'L',9:'J',0:'#'};
  const tiles = domains.map(d => d.length === 1 ? names[d[0]] : '.');
  const rows = [];
  for (let i=0; i<tiles.length; i+=width) rows.push(tiles.slice(i,i+width).join(''));
  return rows.join('\n') + '\n';
}
function checkLoop({width, domains}: ReturnType<typeof repair>): void {
  const masks = domains.map(d => { assert.equal(d.length,1); return d[0]; });
  const active = masks.flatMap((m,i) => m ? [i] : []), seen = new Set<number>(), stack = [active[0]];
  while (stack.length) {
    const i = stack.pop()!;
    if (seen.has(i)) continue;
    seen.add(i);
    for (const [d,step] of [-width,1,width,-1].entries()) if (masks[i] & (1<<d)) {
      const j = i+step;
      assert.ok(j>=0 && j<masks.length);
      assert.ok(masks[j] & (1<<((d+2)%4)));
      stack.push(j);
    }
  }
  assert.deepEqual(seen, new Set(active));
}
test('all official totals and repaired boards', () => {
  for (const c of cases) {
    assert.equal(part1(c.input), c.part1); assert.equal(part2(c.input), c.part2);
    assert.equal(render(deduce(c.input)),c.partial); assert.equal(render(repair(c.input)),c.full);
    checkLoop(repair(c.input));
  }
});
test('damaged rectangular loops', () => {
  for(let w=2;w<10;w++) for(let h=2;h<10;h++) {
    const text = ['.'.repeat(w), ...Array(h-2).fill('.'+'#'.repeat(w-2)+'.'), '.'.repeat(w)].join('\n');
    checkLoop(repair(text));
    const full = ['F'+'-'.repeat(w-2)+'7', ...Array(h-2).fill('|'+'#'.repeat(w-2)+'|'), 'L'+'-'.repeat(w-2)+'J'].join('\n')+'\n';
    assert.equal(render(repair(text)),full);
  }
});
test('invalid boards and premature loops', () => {
  for(const text of ['', '.', '..\n.', 'x', 'FJ\nLJ']) assert.throws(()=>part1(text));
  assert.throws(()=>part2('F7F7\nLJLJ'));
  assert.equal(part1('##\n##'),0);
});
