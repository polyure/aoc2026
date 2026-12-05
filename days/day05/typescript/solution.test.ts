import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { parse, press, reachable, part1, part2 } from "./solution.ts";

test("official examples", () => {
  const text = readFileSync(new URL("../sample.txt", import.meta.url), "utf8");
  assert.equal(part1(text), 4268n);
  assert.equal(part2(text), 35332647n);
});

test("button semantics and exact integers", () => {
  for (const [value, button, expected] of [[0n,"3",3n], [3n,"3",33n], [123n,"*11",1353n], [118n,"/7",16n], [101n,"1->8",808n], [0n,"0->8",8n], [123n,"oct",173n], [173n,"oct",255n], [26n,"bksp",2n], [0n,"bksp",0n], [101n,"1->0",0n], [9007199254740993n,"*11",99079191802150923n]] as const) assert.equal(press(value, button), expected);
});

test("four-digit cap and cycles", () => {
  assert.equal(part2("[1]"), 1234n);
  assert.equal(part2("[9999] [*2]"), 9999n);
  assert.equal(part2("[0] [*8] [bksp]"), 0n);
  assert.ok(reachable("[1]", 5).has(11111n));
});

test("search agrees with exhaustive button sequences", () => {
  const text = "[3] [/2] [0->7] [bksp]";
  const expected = new Set<bigint>();
  const buttons = parse(text);
  function visit(value: bigint, depth: number): void {
    expected.add(value);
    if (depth) for (const button of buttons) visit(press(value, button), depth - 1);
  }
  visit(0n, 3);
  assert.deepEqual(reachable(text, 3), expected);
});

test("invalid buttons", () => {
  for (const text of ["", "[wat]", "[/0]", "[3]garbage"]) assert.throws(() => parse(text));
});
