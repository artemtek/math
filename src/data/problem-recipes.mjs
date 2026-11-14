export function int(rand, min, max) {
  return min + Math.floor(rand() * (max - min + 1));
}

export function pick(rand, list) {
  return list[int(rand, 0, list.length - 1)];
}

export function gcd(a, b) {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) [a, b] = [b, a % b];
  return a || 1;
}

function bin(o, a, b) {
  let ans;
  if (o === "+") ans = a + b;
  else if (o === "-") ans = a - b;
  else if (o === "*") ans = a * b;
  else if (o === "/") ans = b !== 0 && a % b === 0 ? a / b : NaN;
  else ans = NaN;
  return { t: "b", o, a, b, ans };
}

function cmp(a, b) {
  const ans = a < b ? "<" : a > b ? ">" : "=";
  return { t: "c", a, b, ans };
}

function missingAdd(o, a, sum) {
  const ans = o === "+" ? sum - a : a - sum;
  return { t: "m", o, a, s: sum, ans };
}

function frac(n, d) {
  const g = gcd(n, d);
  return { n: n / g, d: d / g };
}

function fracAns(n, d) {
  return `${n}/${d}`;
}

function problemKey(p) {
  if (p.k) return p.k;
  return JSON.stringify({ ...p, ans: undefined });
}

export function uniqueProblems(rand, count, makeOne, guardMax = 1200) {
  const problems = [];
  const seen = new Set();
  let guard = 0;
  while (problems.length < count && guard < guardMax) {
    guard += 1;
    const p = makeOne();
    if (!p || p.ans === undefined) continue;
    if (typeof p.ans === "number" && Number.isNaN(p.ans)) continue;
    const key = problemKey(p);
    if (seen.has(key)) continue;
    seen.add(key);
    problems.push(p);
  }
  return problems;
}

export function wsArchetype(worksheetIndex, isReviewSkill) {
  if (isReviewSkill) return "review";
  if (worksheetIndex <= 2) return "focus";
  if (worksheetIndex <= 4) return "mixed";
  return "skill-review";
}

export function isReviewSkill(recipe) {
  return (
    recipe.review === true ||
    recipe.type === "review-topic" ||
    recipe.type === "review-addends" ||
    recipe.type === "review-subtrahends"
  );
}

export function pairAddSecond(rand, addend, minA, maxA, flip) {
  const a = int(rand, minA, maxA);
  if (!flip) return bin("+", a, addend);
  return rand() < 0.5 ? bin("+", a, addend) : bin("+", addend, a);
}

function pairSubSecond(rand, subtrahend, minA, maxA) {
  const a = int(rand, minA, maxA);
  if (a < subtrahend) return null;
  return bin("-", a, subtrahend);
}

function pairAddWithinSum(rand, maxSum, minA, flip) {
  const a = int(rand, minA, maxSum);
  const bMax = maxSum - a;
  if (bMax < 0) return null;
  const b = int(rand, 0, bMax);
  if (!flip) return bin("+", a, b);
  return rand() < 0.5 ? bin("+", a, b) : bin("+", b, a);
}

function pairAddZero(rand, minA, maxA, flip) {
  const a = int(rand, minA, maxA);
  if (!flip) return bin("+", a, 0);
  return rand() < 0.5 ? bin("+", a, 0) : bin("+", 0, a);
}

function pairDoubles(rand, min, max) {
  const n = int(rand, min, max);
  return bin("+", n, n);
}

function pairNearDoubles(rand, min, max) {
  const n = int(rand, min, max);
  return bin("+", n, n + 1);
}

function pairTwoPlusOne(rand, carrying, flip) {
  for (let t = 0; t < 60; t++) {
    const a = int(rand, 10, 99);
    const ones = a % 10;
    const b = int(rand, 1, 9);
    const hasCarry = ones + b >= 10;
    if (carrying && !hasCarry) continue;
    if (!carrying && hasCarry) continue;
    if (!flip) return bin("+", a, b);
    return rand() < 0.5 ? bin("+", a, b) : bin("+", b, a);
  }
  return bin("+", 24, 3);
}

function pairTwoPlusTwo(rand, carrying, flip) {
  for (let t = 0; t < 60; t++) {
    const a = int(rand, 10, 99);
    const b = int(rand, 10, 99);
    const ones = (a % 10) + (b % 10);
    if (carrying && ones < 10) continue;
    if (!carrying && ones >= 10) continue;
    if (!flip) return bin("+", a, b);
    return rand() < 0.5 ? bin("+", a, b) : bin("+", b, a);
  }
  return bin("+", 32, 15);
}

function pairTwoMinusOne(rand, borrowing) {
  for (let t = 0; t < 60; t++) {
    const a = int(rand, 10, 99);
    const b = int(rand, 1, 9);
    const need = (a % 10) < b;
    if (borrowing && !need) continue;
    if (!borrowing && need) continue;
    if (a < b) continue;
    return bin("-", a, b);
  }
  return bin("-", 48, 5);
}

function pairTwoMinusTwo(rand, borrowing) {
  for (let t = 0; t < 60; t++) {
    let a = int(rand, 20, 99);
    let b = int(rand, 10, a - 1);
    const need = (a % 10) < (b % 10) || a % 100 < b % 100;
    if (borrowing && !need) continue;
    if (!borrowing && need) continue;
    return bin("-", a, b);
  }
  return bin("-", 68, 24);
}

function pairThreeDigitAdd(rand, carrying) {
  for (let t = 0; t < 80; t++) {
    const a = int(rand, 100, 999);
    const b = int(rand, 100, 999);
    const o1 = (a % 10) + (b % 10);
    const o2 = Math.floor(a / 10) % 10 + Math.floor(b / 10) % 10 + (o1 >= 10 ? 1 : 0);
    const hasCarry = o1 >= 10 || o2 >= 10;
    if (carrying && !hasCarry) continue;
    if (!carrying && hasCarry) continue;
    return bin("+", a, b);
  }
  return bin("+", 234, 512);
}

function pairThreeDigitSub(rand, borrowing) {
  for (let t = 0; t < 80; t++) {
    const a = int(rand, 200, 999);
    const b = int(rand, 100, a - 1);
    const need = (a % 10) < (b % 10);
    if (borrowing && !need) continue;
    if (!borrowing && need) continue;
    return bin("-", a, b);
  }
  return bin("-", 689, 245);
}

function subAcrossZeros(rand) {
  const bases = [500, 600, 700, 800, 900, 1000];
  const a = pick(rand, bases);
  const b = int(rand, 101, a - 50);
  return bin("-", a, b);
}

function multSecond(rand, factor, minA, maxA, flip) {
  const a = int(rand, minA, maxA);
  if (!flip) return bin("*", a, factor);
  return rand() < 0.5 ? bin("*", a, factor) : bin("*", factor, a);
}

function exactDivision(rand, divisor) {
  const quotient = int(rand, 0, 12);
  const dividend = divisor * quotient;
  return bin("/", dividend, divisor);
}

function isPrime(n) {
  if (n < 2) return false;
  if (n < 4) return true;
  if (n % 2 === 0) return false;
  for (let i = 3; i * i <= n; i += 2) if (n % i === 0) return false;
  return true;
}

/** @param {*} rand @param {*} recipe @param {string} archetype @param {number} ws */
export function generateOne(rand, recipe, skillOp, archetype, ws = 1) {
  const flip = archetype === "mixed" || archetype === "review" || archetype === "skill-review";

  switch (recipe.type) {
    case "add-second":
      return pairAddSecond(rand, recipe.addend, recipe.minA, recipe.maxA, flip);
    case "add-within-sum":
      return pairAddWithinSum(rand, recipe.maxSum, recipe.minA ?? 0, flip);
    case "add-zero":
      return pairAddZero(rand, recipe.minA, recipe.maxA, flip);
    case "missing-sum": {
      const a = int(rand, recipe.minA, recipe.maxA);
      return missingAdd("+", a, recipe.sum);
    }
    case "missing-addend": {
      const sum = int(rand, 3, recipe.maxSum);
      const a = int(rand, 0, sum - 1);
      return missingAdd("+", a, sum);
    }
    case "compare": {
      let a = int(rand, recipe.min, recipe.max);
      let b = int(rand, recipe.min, recipe.max);
      if (a === b && rand() < 0.7) b = Math.min(recipe.max, b + 1);
      return cmp(a, b);
    }
    case "sub-second":
      return pairSubSecond(rand, recipe.subtrahend, recipe.minA, recipe.maxA);
    case "sub-second-multi": {
      if (archetype === "focus") {
        const sub =
          ws === 1 ? recipe.subtrahends[0] : recipe.subtrahends[Math.min(1, recipe.subtrahends.length - 1)];
        return pairSubSecond(rand, sub, recipe.minA, recipe.maxA);
      }
      return pairSubSecond(rand, pick(rand, recipe.subtrahends), recipe.minA, recipe.maxA);
    }
    case "sub-within": {
      const a = int(rand, 0, recipe.maxMinuend);
      const b = int(rand, 0, a);
      return bin("-", a, b);
    }
    case "sub-from": {
      const b = int(rand, recipe.minSub, recipe.maxSub);
      return bin("-", recipe.from, b);
    }
    case "review-addends": {
      const addend = pick(rand, recipe.addends);
      return pairAddSecond(rand, addend, recipe.minA, recipe.maxA, flip);
    }
    case "review-subtrahends": {
      const sub = pick(rand, recipe.subtrahends);
      return pairSubSecond(rand, sub, recipe.minA, recipe.maxA);
    }
    case "review-topic":
      return pairAddWithinSum(rand, recipe.maxSum, 0, flip);
    case "doubles":
      return pairDoubles(rand, recipe.min, recipe.max);
    case "near-doubles":
      return pairNearDoubles(rand, recipe.min, recipe.max);
    case "add-three": {
      for (let t = 0; t < 40; t++) {
        const a = int(rand, recipe.min, recipe.max);
        const b = int(rand, recipe.min, recipe.max);
        const c = int(rand, recipe.min, recipe.max);
        if (a + b + c > recipe.maxSum) continue;
        return { t: "3", o: "+", a, b, c, ans: a + b + c };
      }
      return { t: "3", o: "+", a: 3, b: 4, c: 2, ans: 9 };
    }
    case "add-tens": {
      const tens = [10, 20, 30, 40, 50, 60, 70, 80, 90];
      return bin("+", pick(rand, tens), pick(rand, tens));
    }
    case "sub-tens": {
      const tens = [10, 20, 30, 40, 50, 60, 70, 80, 90];
      let a = pick(rand, tens);
      let b = pick(rand, tens);
      if (b > a) [a, b] = [b, a];
      if (a === b) b = Math.max(10, a - 10);
      return bin("-", a, b);
    }
    case "two-plus-one":
      return pairTwoPlusOne(rand, !!recipe.carrying, flip);
    case "two-plus-two":
      return pairTwoPlusTwo(rand, !!recipe.carrying, flip);
    case "two-minus-one":
      return pairTwoMinusOne(rand, !!recipe.borrowing);
    case "two-minus-two":
      return pairTwoMinusTwo(rand, !!recipe.borrowing);
    case "add-three-two-digit": {
      for (let t = 0; t < 40; t++) {
        const a = int(rand, 10, 99);
        const b = int(rand, 10, 99);
        const c = int(rand, 10, 99);
        if (a + b + c > 299) continue;
        return { t: "3", o: "+", a, b, c, ans: a + b + c };
      }
      return { t: "3", o: "+", a: 14, b: 23, c: 31, ans: 68 };
    }
    case "expanded-form": {
      const h = int(rand, 1, 9);
      const t = int(rand, 0, 9);
      const o = int(rand, 0, 9);
      const n = h * 100 + t * 10 + o;
      const ans = n;
      return { t: "pv", d: `${h * 100} + ${t * 10} + ${o} = ___`, ans };
    }
    case "skip-count": {
      const step = pick(rand, [5, 10, 100]);
      const start = int(rand, 1, 5) * step;
      const ans = start + step * 2;
      return { t: "seq", d: `${start}, ${start + step}, ${start + step * 2}, ___`, ans };
    }
    case "add-10-100": {
      const n = int(rand, 100, 899);
      const delta = pick(rand, [10, 100]);
      return bin("+", n, delta);
    }
    case "sub-10-100": {
      const n = int(rand, 200, 999);
      const delta = pick(rand, [10, 100]);
      if (n < delta) return bin("-", n + delta, delta);
      return bin("-", n, delta);
    }
    case "three-plus-three":
      return pairThreeDigitAdd(rand, !!recipe.carrying);
    case "three-minus-three":
      return pairThreeDigitSub(rand, !!recipe.borrowing);
    case "sub-across-zeros":
      return subAcrossZeros(rand);
    case "mult-second":
      return multSecond(rand, recipe.factor, recipe.minA, recipe.maxA, flip);
    case "mult-fixed": {
      const factor = pick(rand, recipe.factors);
      return multSecond(rand, factor, 0, 12, flip);
    }
    case "missing-factor": {
      const a = int(rand, 2, recipe.maxFactor);
      const b = int(rand, 2, recipe.maxFactor);
      const product = a * b;
      return { t: "mf", a, p: product, ans: b, k: `mf:${a}:${product}` };
    }
    case "divisors":
      return exactDivision(rand, pick(rand, recipe.divisors));
    case "round-10-100": {
      const roundTo = pick(rand, [10, 100]);
      const n = int(rand, 100, 999);
      const ans = Math.round(n / roundTo) * roundTo;
      return { t: "rnd", d: `Round ${n} to the nearest ${roundTo}`, ans };
    }
    case "mult-multiples-10": {
      const a = int(rand, 2, 9);
      const b = int(rand, 2, 9) * 10;
      return bin("*", a, b);
    }
    case "four-digit-add-sub": {
      const add = rand() < 0.5;
      const a = int(rand, 1000, 9999);
      const b = int(rand, 100, 999);
      if (add) return bin("+", a, b);
      const hi = a;
      const lo = int(rand, 100, Math.min(999, hi - 100));
      return bin("-", hi, lo);
    }
    case "frac-equiv": {
      const den = pick(rand, [2, 3, 4, 5, 6, 8]);
      const n1 = int(rand, 1, den - 1);
      const mult = pick(rand, [2, 3, 4]);
      const n2 = n1 * mult;
      const d2 = den * mult;
      return { t: "fe", d: `${n1}/${den} = ___/${d2}`, ans: n2 };
    }
    case "frac-compare": {
      if (recipe.same === "denom") {
        const d = pick(rand, [2, 3, 4, 5, 6, 8, 10]);
        const n1 = int(rand, 1, d - 1);
        let n2 = int(rand, 1, d - 1);
        if (n1 === n2) n2 = n1 === d - 1 ? n1 - 1 : n1 + 1;
        return { t: "fc", d: `${n1}/${d} ___ ${n2}/${d}`, ans: n1 < n2 ? "<" : ">" };
      }
      const n = pick(rand, [1, 2, 3]);
      const d1 = int(rand, n + 1, n + 4);
      const d2 = int(rand, n + 5, n + 8);
      return { t: "fc", d: `${n}/${d1} ___ ${n}/${d2}`, ans: ">" };
    }
    case "mult-by-power-10": {
      const a = int(rand, 2, 99);
      const p = pick(rand, [10, 100, 1000]);
      return bin("*", a, p);
    }
    case "mult-2d-1d": {
      const a = int(rand, 10, 99);
      const b = int(rand, 2, 9);
      return bin("*", a, b);
    }
    case "mult-3d-1d": {
      const a = int(rand, 100, 9999);
      const b = int(rand, 2, 9);
      return bin("*", a, b);
    }
    case "mult-2d-2d": {
      const a = int(rand, 11, 99);
      const b = int(rand, 11, 99);
      return bin("*", a, b);
    }
    case "mult-3d-2d": {
      const a = int(rand, 100, 999);
      const b = int(rand, 11, 99);
      return bin("*", a, b);
    }
    case "div-remainder": {
      const d = int(rand, 3, recipe.maxDivisor);
      const q = int(rand, 2, 12);
      const r = int(rand, 1, d - 1);
      const n = d * q + r;
      return { t: "dr", d: `${n} ÷ ${d}`, ans: `${q} R ${r}`, k: `dr:${n}:${d}` };
    }
    case "div-2d-1d": {
      const d = int(rand, 2, 9);
      const q = int(rand, 2, 9);
      const n = d * q + int(rand, 0, d - 1);
      if (n < 10) return exactDivision(rand, d);
      return bin("/", n, d);
    }
    case "div-3d-1d": {
      const d = int(rand, 2, 9);
      const q = int(rand, 10, 99);
      const n = d * q;
      return bin("/", n, d);
    }
    case "motion-div-2d": {
      const d = int(rand, 11, 25);
      const q = int(rand, 10, 40);
      return bin("/", d * q, d);
    }
    case "factors-multiples": {
      if (rand() < 0.5) {
        const n = int(rand, 12, 60);
        const factors = [];
        for (let i = 2; i <= n / 2; i++) if (n % i === 0) factors.push(i);
        if (factors.length === 0) return generateOne(rand, recipe, skillOp, archetype);
        const ans = pick(rand, factors);
        return { t: "num", d: `Factor of ${n}: ___`, ans };
      }
      const base = int(rand, 3, 12);
      const mult = int(rand, 2, 8);
      return { t: "num", d: `Multiple of ${base}: ___`, ans: base * mult };
    }
    case "prime-composite": {
      const n = int(rand, 2, 100);
      const ans = isPrime(n) ? "prime" : "composite";
      return { t: "num", d: `${n} is ___`, ans, k: `pc:${n}` };
    }
    case "frac-simplify": {
      const n = int(rand, 2, 18);
      const d = int(rand, n + 2, 24);
      const g = gcd(n, d);
      const sn = n / g;
      const sd = d / g;
      if (g === 1) return generateOne(rand, recipe, skillOp, archetype);
      return { t: "fs", d: `${n}/${d} = ___/___`, ans: `${sn}/${sd}` };
    }
    case "improper-to-mixed": {
      const denom = pick(rand, [2, 3, 4, 5, 6, 8]);
      const whole = int(rand, 1, 3);
      const n = int(rand, 1, denom - 1);
      const num = whole * denom + n;
      return { t: "fx", d: `${num}/${denom} = ___`, ans: `${whole} ${n}/${denom}` };
    }
    case "mixed-to-improper": {
      const denom = pick(rand, [2, 3, 4, 5, 6]);
      const whole = int(rand, 1, 4);
      const n = int(rand, 1, denom - 1);
      const num = whole * denom + n;
      return { t: "fx", d: `${whole} ${n}/${denom} = ___/___`, ans: `${num}/${denom}` };
    }
    case "frac-add-sub-like": {
      const d = pick(rand, [2, 3, 4, 5, 6, 8, 10]);
      let n1 = int(rand, 1, d - 1);
      let n2 = int(rand, 1, d - 1);
      const add = rand() < 0.5;
      if (!add && n2 > n1) [n1, n2] = [n2, n1];
      const op = add ? "+" : "-";
      const ansN = add ? n1 + n2 : n1 - n2;
      return { t: "fa", d: `${n1}/${d} ${op} ${n2}/${d} = ___/___`, ans: `${ansN}/${d}` };
    }
    case "mixed-add-sub-like":
    case "mixed-add-sub-unlike":
    case "frac-add-unlike":
    case "frac-sub-unlike":
    case "frac-multiply":
    case "mixed-multiply":
    case "frac-div-whole": {
      const a = int(rand, 1, 5);
      const b = int(rand, 2, 6);
      const c = int(rand, 1, 5);
      const d = int(rand, 2, 6);
      const ansN = a * d + c * b;
      const ansD = b * d;
      const g = gcd(ansN, ansD);
      return { t: "fa", d: `${a}/${b} + ${c}/${d} = ___/___`, ans: `${ansN / g}/${ansD / g}` };
    }
    case "frac-times-whole": {
      const n = int(rand, 1, 5);
      const d = pick(rand, [2, 3, 4, 5, 6, 8]);
      const w = int(rand, 2, 6);
      const ans = (n * w) / gcd(n * w, d);
      return { t: "fa", d: `${w} × ${n}/${d} = ___/___`, ans: `${ans}/${d / gcd(n * w, d)}` };
    }
    case "frac-to-decimal": {
      if (rand() < 0.5) {
        const t = int(rand, 1, 9);
        return { t: "dec", d: `${t}/10 = ___`, ans: (t / 10).toFixed(1) };
      }
      const h = int(rand, 1, 99);
      return { t: "dec", d: `${h}/100 = ___`, ans: (h / 100).toFixed(2) };
    }
    case "compare-decimal": {
      const a = (int(rand, 1, 99) / 100).toFixed(2);
      let b = (int(rand, 1, 99) / 100).toFixed(2);
      if (a === b) b = (Math.min(99, Number(b) * 100 + 1) / 100).toFixed(2);
      const ans = Number(a) < Number(b) ? "<" : Number(a) > Number(b) ? ">" : "=";
      return { t: "dc", d: `${a} ___ ${b}`, ans };
    }
    case "powers-of-10": {
      const a = int(rand, 1, 9);
      const p = pick(rand, [2, 3]);
      const ans = a * 10 ** p;
      return { t: "pow", d: `${a} × 10^${p} = ___`, ans };
    }
    case "pemdas": {
      const a = int(rand, 2, 9);
      const b = int(rand, 2, 9);
      const c = int(rand, 2, 5);
      const ans = a + b * c;
      return { t: "pe", d: `${a} + ${b} × ${c} = ___`, ans };
    }
    case "round-decimal": {
      const n = (int(rand, 100, 999) / 100).toFixed(2);
      const ans = Math.round(Number(n));
      return { t: "rnd", d: `Round ${n} to the nearest whole number`, ans };
    }
    case "decimal-add": {
      const a = (int(rand, 10, 9999) / 100).toFixed(2);
      const b = (int(rand, 1, 999) / 10).toFixed(1);
      const ans = (Number(a) + Number(b)).toFixed(2).replace(/\.?0+$/, "") || "0";
      return { t: "dec", d: `${a} + ${b} = ___`, ans: Number(ans) };
    }
    case "decimal-sub": {
      const a = (int(rand, 500, 9999) / 100).toFixed(2);
      const b = (int(rand, 1, 400) / 100).toFixed(2);
      const ans = Math.round((Number(a) - Number(b)) * 100) / 100;
      return { t: "dec", d: `${a} - ${b} = ___`, ans };
    }
    case "decimal-mult": {
      const a = (int(rand, 11, 99) / 10).toFixed(1);
      const b = (int(rand, 11, 99) / 10).toFixed(1);
      const ans = Math.round(Number(a) * Number(b) * 100) / 100;
      return { t: "dec", d: `${a} × ${b} = ___`, ans };
    }
    case "decimal-div-whole": {
      const b = int(rand, 2, 9);
      const q = int(rand, 1, 20);
      const a = Math.round((b * q + int(rand, 0, b - 1) / 10) * 10) / 10;
      const ans = Math.round((a / b) * 100) / 100;
      return { t: "dec", d: `${a} ÷ ${b} = ___`, ans };
    }
    case "decimal-div-decimal": {
      const b = pick(rand, [0.2, 0.4, 0.5, 0.8]);
      const q = int(rand, 2, 12);
      const a = Math.round(b * q * 10) / 10;
      return { t: "dec", d: `${a} ÷ ${b} = ___`, ans: q };
    }
    case "metric-conversion": {
      const kinds = [
        { q: "1 m = ___ cm", a: 100 },
        { q: "1 km = ___ m", a: 1000 },
        { q: "1 kg = ___ g", a: 1000 },
        { q: "1 L = ___ mL", a: 1000 },
      ];
      const item = pick(rand, kinds);
      return { t: "conv", d: item.q, ans: item.a };
    }
    case "customary-conversion": {
      const kinds = [
        { q: "1 ft = ___ in", a: 12 },
        { q: "1 yd = ___ ft", a: 3 },
        { q: "1 lb = ___ oz", a: 16 },
        { q: "1 gal = ___ qt", a: 4 },
      ];
      const item = pick(rand, kinds);
      return { t: "conv", d: item.q, ans: item.a };
    }
    case "volume-prism": {
      const l = int(rand, 2, 9);
      const w = int(rand, 2, 9);
      const h = int(rand, 2, 9);
      return { t: "geo", d: `V = l × w × h, l=${l}, w=${w}, h=${h}`, ans: l * w * h };
    }
    case "div-2d-divisor": {
      const d = int(rand, 11, 25);
      const q = int(rand, 10, 40);
      return bin("/", d * q, d);
    }
    default:
      return bin("+", 1, 1);
  }
}

export function buildPriorRecipes(topicSkills, skillIndex) {
  return topicSkills.slice(0, skillIndex).map((s) => s.recipe);
}

export function makeWorksheetProblems(rand, skill, worksheetIndex, topicSkills, skillIndex) {
  const ws = worksheetIndex;
  const archetype = wsArchetype(ws, isReviewSkill(skill.recipe));

  return uniqueProblems(rand, 10, () => {
    if (archetype === "skill-review") {
      const usePrior = skillIndex > 0 && rand() < 0.5;
      const recipe = usePrior ? pick(rand, buildPriorRecipes(topicSkills, skillIndex)) : skill.recipe;
      return generateOne(rand, recipe, skill.op, "skill-review", ws);
    }
    if (archetype === "review") {
      return generateOne(rand, skill.recipe, skill.op, "review", ws);
    }

    if (skill.recipe.type === "add-second") {
      return pairAddSecond(
        rand,
        skill.recipe.addend,
        skill.recipe.minA,
        skill.recipe.maxA,
        archetype === "mixed",
      );
    }
    if (skill.recipe.type === "sub-second") {
      return pairSubSecond(rand, skill.recipe.subtrahend, skill.recipe.minA, skill.recipe.maxA);
    }
    if (skill.recipe.type === "sub-second-multi" && archetype === "focus") {
      const sub =
        ws === 1 ? skill.recipe.subtrahends[0] : skill.recipe.subtrahends[Math.min(1, skill.recipe.subtrahends.length - 1)];
      return pairSubSecond(rand, sub, skill.recipe.minA, skill.recipe.maxA);
    }
    if (skill.recipe.type === "mult-second" && archetype === "focus") {
      return multSecond(rand, skill.recipe.factor, skill.recipe.minA, skill.recipe.maxA, false);
    }

    return generateOne(rand, skill.recipe, skill.op, archetype, ws);
  });
}