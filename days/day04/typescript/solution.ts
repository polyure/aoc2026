/** Day 4: Perilous Pier. */
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

export function minimumPeriod(barcode: string): number {
  if (!barcode || /[^roygbv?]/.test(barcode)) throw new Error("Expected a nonempty barcode of colors and ?");
  for (let period = 1; period <= barcode.length; period++) {
    const slots = new Map<number, string>();
    let valid = true;
    for (let index = 0; index < barcode.length; index++) {
      const color = barcode[index];
      if (color === "?") continue;
      const residue = index % period;
      if (slots.has(residue) && slots.get(residue) !== color) { valid = false; break; }
      slots.set(residue, color);
    }
    if (valid) return period;
  }
  throw new Error("Full barcode length is always a valid period");
}

export function part1(text: string): number {
  return text.trim() ? text.trim().split(/\r?\n/).reduce((sum, line) => sum + minimumPeriod(line), 0) : 0;
}

export function part2(text: string): number {
  return minimumPeriod(text.replace(/\s/g, ""));
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const path = process.argv[2] ?? new URL("../input.txt", import.meta.url);
  const text = readFileSync(path, "utf8");
  console.log(`Part 1: ${part1(text)}`);
  console.log(`Part 2: ${part2(text)}`);
}
