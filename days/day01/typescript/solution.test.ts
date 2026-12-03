import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { part1, part2 } from "./solution.ts";

test("official sample", () => {
  assert.equal(part1(readFileSync(new URL("../sample.txt", import.meta.url), "utf8")), 186276n);
});

test("frequency, not numeric order", () => {
  assert.equal(part1("2 2 2 3 3 5 5 999"), 30n);
});

test("large IDs and whitespace", () => {
  assert.equal(part1("9007199254740993\r\n2\t3\n"), 54043195528445958n);
});

test("invalid or ambiguous input", () => {
  for (const text of ["", "1 1 2", "1 2 nope", "1 2 3 4"]) {
    assert.throws(() => part1(text));
  }
});

test("part 2 official sample", () => {
  assert.equal(part2(readFileSync(new URL("../sample.txt", import.meta.url), "utf8")), 193050n);
});

test("part 2 frequency, not numeric order", () => {
  assert.equal(part2("2 2 2 3 3 5 5 999"), 14985n);
});

test("part 2 large IDs and whitespace", () => {
  assert.equal(part2("9007199254740993\r\n2\t3\n"), 54043195528445958n);
});

test("part 2 invalid or ambiguous input", () => {
  for (const text of ["", "1 1 2", "1 2 nope", "1 2 3 4"]) {
    assert.throws(() => part2(text));
  }
});
