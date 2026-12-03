/** Day 3: Foggy Forest. */
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

function parse(text: string): string[] {
  const rows = text.trim().split(/\r?\n/);
  if (!rows[0] || rows.some(row => row.length !== rows[0].length || /[^.#]/.test(row))) {
    throw new Error("Expected a nonempty rectangular grid of . and #");
  }
  return rows;
}

export function part1(text: string): number {
  const rows = parse(text);
  const height = rows.length, width = rows[0].length;
  let total = 0;
  for (let size = 1; size < Math.min(height, width); size++) {
    for (let y = 0; y + size < height; y++) {
      for (let x = 0; x + size < width; x++) {
        if (rows[y][x] === "#" && rows[y][x + size] === "#" &&
            rows[y + size][x] === "#" && rows[y + size][x + size] === "#") total++;
      }
    }
  }
  return total;
}

export function part2(text: string): number {
  const rows = parse(text);
  const trees: [number, number][] = [];
  const occupied = new Set<string>();
  rows.forEach((row, y) => [...row].forEach((cell, x) => {
    if (cell === "#") { trees.push([x, y]); occupied.add(`${x},${y}`); }
  }));
  let total = 0;
  for (const [x, y] of trees) {
    for (const [bx, by] of trees) {
      const dx = bx - x, dy = by - y;
      // Unique topmost corner (leftmost for grid-aligned squares).
      if (dx > 0 && dy >= 0 && occupied.has(`${x - dy},${y + dx}`) &&
          occupied.has(`${bx - dy},${by + dx}`)) total++;
    }
  }
  return total;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const path = process.argv[2] ?? new URL("../input.txt", import.meta.url);
  const text = readFileSync(path, "utf8");
  console.log(`Part 1: ${part1(text)}`);
  console.log(`Part 2: ${part2(text)}`);
}
