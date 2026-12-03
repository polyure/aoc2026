/** Day 2: Fulminating Farmland. */
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const COLORS = "roygbv";

function parse(text: string): string {
  const program = text.trim();
  if (/[^roygbv]/.test(program)) throw new Error("Program contains an unknown color");
  return program;
}

export function part1(text: string): number {
  let position = 0;
  for (const color of parse(text)) {
    const target = COLORS.indexOf(color);
    position += ((target - position % 6 + 6) % 6) || 6;
  }
  return position;
}

export function part2(text: string): number {
  const counts = new Map<string, number>();
  for (const color of parse(text)) counts.set(color, (counts.get(color) ?? 0) + 1);
  let position = 0;
  // Exhaust the current color (distance 6), then visit colors backwards.
  for (const color of "rvbgyo") {
    const count = counts.get(color) ?? 0;
    if (count) {
      position += ((COLORS.indexOf(color) - position % 6 + 6) % 6) || 6;
      position += 6 * (count - 1);
    }
  }
  return position;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const path = process.argv[2] ?? new URL("../input.txt", import.meta.url);
  const text = readFileSync(path, "utf8");
  console.log(`Part 1: ${part1(text)}`);
  console.log(`Part 2: ${part2(text)}`);
}
