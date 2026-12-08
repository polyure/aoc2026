/** Day 8: Word Pass. */
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export function password(seed: string, start: bigint, length: number): string {
  if (seed.length < 2 || start < 1n || !Number.isSafeInteger(length) || length < 0) throw new Error('Invalid password parameters');
  let result = '';
  for (let i = 0; i < length; i++) {
    let position = start - 1n + BigInt(i);
    while (position >= BigInt(seed.length)) {
      const offset = position - BigInt(seed.length);
      let low = 1n, high = 1n;
      while (high * (high + 1n) / 2n <= offset) high *= 2n;
      while (low < high) {
        const mid = (low + high) / 2n;
        if (mid * (mid + 1n) / 2n > offset) high = mid;
        else low = mid + 1n;
      }
      const n = low;
      position = 2n * n - 2n - (offset - n * (n - 1n) / 2n);
    }
    result += seed[Number(position)];
  }
  return result;
}
function solve(text: string, offset = 0n): string {
  const match = /^Seed: ([a-z]+)\s+Password start: (\d+)\s+Password length: (\d+)\s*$/.exec(text.trim());
  if (!match) throw new Error('Invalid password parameters');
  return password(match[1], BigInt(match[2]) + offset, Number(match[3]));
}
export function part1(text: string): string { return solve(text); }
export function part2(text: string): string { return solve(text, 100_000_000_000_000n); }
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const text = readFileSync(process.argv[2] ?? new URL('../input.txt', import.meta.url), 'utf8');
  console.log(`Part 1: ${part1(text)}`);
  console.log(`Part 2: ${part2(text)}`);
}
