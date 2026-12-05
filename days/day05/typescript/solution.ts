/** Day 5: Rhythmic Factory. */
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

export function parse(text: string): string[] {
  const tokens = text.trim().split(/\s+/);
  if (tokens.some(t => !/^\[(?:[0-9]+|\*[0-9]+|\/[1-9][0-9]*|[0-9]+->[0-9]+|oct|bksp)\]$/.test(t))) throw new Error("Invalid microwave buttons");
  return tokens.map(t => t.slice(1, -1));
}

export function press(value: bigint, button: string): bigint {
  if (button === "oct") return BigInt(value.toString(8));
  if (button === "bksp") return value / 10n;
  if (button.startsWith("*")) return value * BigInt(button.slice(1));
  if (button.startsWith("/")) return value / BigInt(button.slice(1));
  if (button.includes("->")) {
    const [old, replacement] = button.split("->");
    return BigInt(value.toString().split(old).join(replacement));
  }
  return BigInt(value.toString() + button);
}

export function reachable(text: string, limit: number): Set<bigint> {
  const buttons = parse(text);
  const seen = new Set([0n]);
  let frontier = new Set([0n]);
  for (let depth = 0; depth < limit; depth++) {
    const next = new Set<bigint>();
    for (const value of frontier) for (const button of buttons) {
      const result = press(value, button);
      if (!seen.has(result)) { seen.add(result); next.add(result); }
    }
    frontier = next;
  }
  return seen;
}

export function part1(text: string): bigint {
  return [...reachable(text, 3)].reduce((sum, value) => sum + value, 0n);
}

export function part2(text: string): bigint {
  const buttons = parse(text);
  const seen = new Set([0n]);
  const queue = [0n];
  for (let index = 0; index < queue.length; index++) {
    for (const button of buttons) {
      const result = press(queue[index], button);
      // Overflow is a self-loop, so it cannot discover a new state.
      if (result <= 9999n && !seen.has(result)) { seen.add(result); queue.push(result); }
    }
  }
  return [...seen].reduce((sum, value) => sum + value, 0n);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const path = process.argv[2] ?? new URL("../input.txt", import.meta.url);
  const text = readFileSync(path, "utf8");
  console.log(`Part 1: ${part1(text)}`);
  console.log(`Part 2: ${part2(text)}`);
}
