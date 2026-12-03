/** Day 1: Dusty Shed. */
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

function frequencyProduct(text: string, mostCommon: boolean): bigint {
  const counts = new Map<bigint, number>();
  for (const token of text.trim().split(/\s+/).filter(Boolean)) {
    if (!/^[0-9]+$/.test(token)) {
      throw new Error("IDs must be non-negative integers");
    }
    const id = BigInt(token);
    counts.set(id, (counts.get(id) ?? 0) + 1);
  }
  const ranked = [...counts].sort((a, b) => mostCommon ? b[1] - a[1] : a[1] - b[1]);
  if (ranked.length < 3) {
    throw new Error("At least three distinct IDs are required");
  }
  if (ranked.length > 3 && ranked[2][1] === ranked[3][1]) {
    throw new Error("Tie at the third-place frequency cutoff");
  }
  return ranked.slice(0, 3).reduce((product, [id]) => product * id, 1n);
}

export function part1(text: string): bigint {
  return frequencyProduct(text, true);
}

export function part2(text: string): bigint {
  return frequencyProduct(text, false);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const path = process.argv[2] ?? new URL("../input.txt", import.meta.url);
  const text = readFileSync(path, "utf8");
  console.log(`Part 1: ${part1(text)}`);
  console.log(`Part 2: ${part2(text)}`);
}
