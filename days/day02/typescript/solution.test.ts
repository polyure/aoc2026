import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { part1, part2 } from "./solution.ts";

test("official examples", () => {
  assert.equal(part1(readFileSync(new URL("../sample.txt", import.meta.url), "utf8")), 16);
  for (const [program, expected] of [["roygbv", 11], ["vbgyor", 30], ["vvvvvv", 35]] as const) {
    assert.equal(part1(program), expected);
  }
  for (const [program, expected] of [["rybryb", 32], ["vrvbvg", 33], ["groovyyoyo", 55], ["roygbv".repeat(3), 103]] as const) {
    assert.equal(part2(program), expected);
  }
});

test("boundaries and invalid input", () => {
  for (const solve of [part1, part2]) {
    for (const [program, expected] of [["", 0], ["r", 6], ["rr", 12], ["o\r\n", 1], ["vvvvvv", 35]] as const) {
      assert.equal(solve(program), expected);
    }
    for (const program of ["x", "R", "r o"]) assert.throws(() => solve(program));
  }
});

test("exhaustive short programs against simulation", () => {
  const colors = "roygbv";
  function check(program: string): void {
    let position = 0;
    for (const color of program) {
      do { position++; } while (colors[position % 6] !== color);
    }
    assert.equal(part1(program), position);
    const remaining = [...program];
    position = 0;
    while (remaining.length) {
      for (let distance = 6; distance > 0; distance--) {
        const index = remaining.indexOf(colors[(position + distance) % 6]);
        if (index >= 0) {
          remaining.splice(index, 1);
          position += distance;
          break;
        }
      }
    }
    assert.equal(part2(program), position);
    if (program.length < 4) for (const color of colors) check(program + color);
  }
  check("");
});
