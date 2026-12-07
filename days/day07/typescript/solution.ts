/** Day 7: Lava Flows. */
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

class Rational {
  readonly n: bigint;
  readonly d: bigint;
  constructor(n: bigint | string | number, d = 1n) {
    let a = BigInt(n), b = d;
    if (!b) throw new Error('Zero denominator');
    if (b < 0n) { a = -a; b = -b; }
    let x = a < 0n ? -a : a, y = b;
    while (y) { const r = x % y; x = y; y = r; }
    this.n = a / x; this.d = b / x;
  }
  sub(b: Rational): Rational { return new Rational(this.n * b.d - b.n * this.d, this.d * b.d); }
  mul(b: Rational): Rational { return new Rational(this.n * b.n, this.d * b.d); }
  div(b: Rational): Rational { return new Rational(this.n * b.d, this.d * b.n); }
  toString(): string {
    if (this.d === 1n) return String(this.n);
    // Format dyadic fractions as exact decimals; retain other fractions.
    let d = this.d, places = 0;
    while (d % 2n === 0n) { d /= 2n; places++; }
    if (d !== 1n) return `${this.n}/${this.d}`;
    const scaled = (this.n < 0n ? -this.n : this.n) * 5n ** BigInt(places);
    const digits = String(scaled).padStart(places + 1, '0');
    return `${this.n < 0n ? '-' : ''}${digits.slice(0, -places)}.${digits.slice(-places)}`;
  }
}
const zero = new Rational(0);

export function locate(text: string, target: string): string {
  const equations: { terms: Map<string, number>; rhs: Rational[] }[] = [];
  for (const line of text.split(/\r?\n/).filter(line => line.trim())) {
    let terms: [string, number][], rhs: Rational[], m;
    if ((m = /^([A-Z]+) is at ([+-]?\d+),([+-]?\d+)$/.exec(line))) {
      terms = [[m[1], 1]]; rhs = [new Rational(m[2]), new Rational(m[3])];
    } else if ((m = /^([A-Z]+) is ([+-]?\d+),([+-]?\d+) from ([A-Z]+)$/.exec(line))) {
      terms = [[m[1], 1], [m[4], -1]]; rhs = [new Rational(m[2]), new Rational(m[3])];
    } else if ((m = /^([A-Z]+) is between ([A-Z]+) and ([A-Z]+)$/.exec(line))) {
      terms = [[m[1], 2], [m[2], -1], [m[3], -1]]; rhs = [zero, zero];
    } else throw new Error(`Invalid instruction: ${line}`);
    const coefficients = new Map<string, number>();
    for (const [name, c] of terms) coefficients.set(name, (coefficients.get(name) ?? 0) + c);
    equations.push({ terms: new Map([...coefficients].filter(([, c]) => c)), rhs });
  }
  const known = new Map<string, Rational[]>();
  let progress = true;
  while (progress) {
    progress = false;
    for (const { terms, rhs } of equations) {
      const unknown = [...terms.keys()].filter(n => !known.has(n));
      const residual = [...rhs];
      for (const [n, c] of terms) if (known.has(n)) {
        for (let i = 0; i < 2; i++) residual[i] = residual[i].sub(new Rational(c).mul(known.get(n)![i]));
      }
      if (!unknown.length && residual.some(v => v.n !== 0n)) throw new Error('Contradictory coordinates');
      if (unknown.length === 1) {
        const n = unknown[0];
        known.set(n, residual.map(r => r.div(new Rational(terms.get(n)!))));
        progress = true;
      }
    }
  }
  if (!known.has(target)) {
    type Row = { terms: Map<string, Rational>; value: Rational[] };
    const basis = new Map<string, Row>();
    for (const equation of equations) {
      const row = new Map([...equation.terms].filter(([n]) => !known.has(n)).map(([n, c]) => [n, new Rational(c)]));
      let value = [...equation.rhs];
      for (const [n, c] of equation.terms) if (known.has(n)) {
        value = value.map((v, i) => v.sub(new Rational(c).mul(known.get(n)![i])));
      }
      for (const [pivot, other] of basis) {
        const factor = row.get(pivot);
        if (!factor?.n) continue;
        for (const [n, c] of other.terms) {
          const next = (row.get(n) ?? zero).sub(factor.mul(c));
          if (next.n) row.set(n, next); else row.delete(n);
        }
        value = value.map((v, i) => v.sub(factor.mul(other.value[i])));
      }
      if (row.size) {
        const [pivot, factor] = [...row][0];
        basis.set(pivot, { terms: new Map([...row].map(([n, c]) => [n, c.div(factor)])), value: value.map(v => v.div(factor)) });
      } else if (value.some(v => v.n)) throw new Error('Contradictory coordinates');
    }
    const expressions = new Map<string, Row>();
    for (const [pivot, row] of [...basis].reverse()) {
      const free = new Map<string, Rational>();
      let value = [...row.value];
      for (const [n, c] of row.terms) {
        if (n === pivot) continue;
        const other = expressions.get(n) ?? { terms: new Map([[n, new Rational(1)]]), value: [zero, zero] };
        for (const [name, coefficient] of other.terms) {
          const next = (free.get(name) ?? zero).sub(c.mul(coefficient));
          if (next.n) free.set(name, next); else free.delete(name);
        }
        value = value.map((v, i) => v.sub(c.mul(other.value[i])));
      }
      expressions.set(pivot, { terms: free, value });
    }
    const result = expressions.get(target);
    if (!result || result.terms.size) throw new Error(`Coordinates of ${target} are not uniquely determined`);
    known.set(target, result.value);
  }
  return known.get(target)!.join(',');
}
export function part1(text: string): string { return locate(text, 'SHOVEL'); }
export function part2(text: string): string { return locate(text, 'X'); }
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const text = readFileSync(process.argv[2] ?? new URL('../input.txt', import.meta.url), 'utf8');
  console.log(`Part 1: ${part1(text)}`);
  console.log(`Part 2: ${part2(text)}`);
}
