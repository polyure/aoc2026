import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { minimumPeriod, part1, part2 } from "./solution.ts";

test("official examples", () => {
  assert.equal(part1(readFileSync(new URL("../sample.txt", import.meta.url), "utf8")), 16);
  for (const [barcode, expected] of [["rgbrgbrgbr", 3], ["?rv", 2], ["o??v???y", 5], ["??bg?v??", 4], ["??b?????", 1], ["???", 1]] as const) assert.equal(minimumPeriod(barcode), expected);
});

test("wildcards do not hide conflicts", () => {
  assert.equal(minimumPeriod("r?g"), 3);
  assert.equal(minimumPeriod("r?r"), 1);
  assert.equal(part1("r\r\ng\r\n"), 2);
});

test("invalid input", () => {
  for (const barcode of ["", "x", "r g"]) assert.throws(() => minimumPeriod(barcode));
});

test("part 2 example and whitespace", () => {
  assert.equal(part2(readFileSync(new URL("../sample-part2.txt", import.meta.url), "utf8")), 16);
  assert.equal(part2("r\r\n ?\t g"), 3);
});

test("exhaustive short barcodes against printed patterns", () => {
  function check(barcode: string): void {
    if (barcode) {
      let expected = barcode.length;
      outer: for (let size = 1; size <= barcode.length; size++) {
        for (let mask = 0; mask < 2 ** size; mask++) {
          if ([...barcode].every((color, i) => color === "?" || color === ((mask & (1 << (i % size))) ? "r" : "g"))) {
            expected = size; break outer;
          }
        }
      }
      assert.equal(minimumPeriod(barcode), expected);
    }
    if (barcode.length < 5) for (const color of "rg?") check(barcode + color);
  }
  check("");
});
