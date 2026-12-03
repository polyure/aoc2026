import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { part1, part2 } from "./solution.ts";

test("all official examples", () => {
  for (const e of JSON.parse(readFileSync(new URL("../examples.json", import.meta.url), "utf8"))) assert.equal(part1(e.grid), e.part1);
  for (const e of JSON.parse(readFileSync(new URL("../examples-part2.json", import.meta.url), "utf8"))) assert.equal(part2(e.grid), e.part2);
});

test("boundaries and malformed grids", () => {
  for (const solve of [part1, part2]) {
    for (const grid of ["#", "###", "...\n..."]) assert.equal(solve(grid), 0);
    assert.equal(solve("##.\r\n##.\r\n"), 1);
    for (const grid of ["", "##\n#", "#x"]) assert.throws(() => solve(grid));
  }
});

test("all 3 by 3 grids against a distance oracle", () => {
  for (let mask = 0; mask < 512; mask++) {
    const points: [number, number][] = [];
    for (let i = 0; i < 9; i++) if (mask & (1 << i)) points.push([i % 3, Math.floor(i / 3)]);
    let aligned = 0, rotated = 0;
    for (let a = 0; a < points.length; a++) for (let b = a + 1; b < points.length; b++)
      for (let c = b + 1; c < points.length; c++) for (let d = c + 1; d < points.length; d++) {
        const corners = [points[a], points[b], points[c], points[d]];
        const distances: number[] = [];
        for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) {
          distances.push((corners[i][0] - corners[j][0]) ** 2 + (corners[i][1] - corners[j][1]) ** 2);
        }
        distances.sort((x, y) => x - y);
        if (distances[0] > 0 && distances.slice(0, 4).every(x => x === distances[0]) &&
            distances.slice(4).every(x => x === 2 * distances[0])) {
          rotated++;
          if (new Set(corners.map(p => p[0])).size === 2 && new Set(corners.map(p => p[1])).size === 2) aligned++;
        }
      }
    const grid = Array.from({length: 3}, (_, y) => Array.from({length: 3}, (_, x) => mask & (1 << (y * 3 + x)) ? "#" : ".").join("")).join("\n");
    assert.equal(part1(grid), aligned);
    assert.equal(part2(grid), rotated);
  }
});
