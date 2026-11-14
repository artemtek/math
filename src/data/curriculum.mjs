/** @type {import('./curriculum-types.d.ts').Curriculum} */
export const curriculum = {
  grades: [
    {
      id: "kindergarten",
      name: "Kindergarten",
      topics: [
        {
          id: "counting-number-sense",
          name: "Counting & Number Sense",
          skills: [
            { id: "counting-plus-1", name: "Adding 1 within 10", op: "+", recipe: { type: "add-second", addend: 1, minA: 1, maxA: 9 } },
            { id: "adding-zero", name: "Adding 0 within 10", op: "+", recipe: { type: "add-zero", minA: 1, maxA: 9 } },
            { id: "making-5", name: "Making 5", op: "+", recipe: { type: "missing-sum", sum: 5, minA: 0, maxA: 5 } },
            { id: "making-10", name: "Making 10", op: "+", recipe: { type: "missing-sum", sum: 10, minA: 0, maxA: 10 } },
            { id: "comparing-numbers-to-10", name: "Comparing Numbers to 10", op: "cmp", recipe: { type: "compare", min: 0, max: 10 } },
          ],
        },
        {
          id: "early-add-sub",
          name: "Early Addition & Subtraction (Within 5 & 10)",
          skills: [
            { id: "adding-within-5", name: "Addition within 5", op: "+", recipe: { type: "add-within-sum", maxSum: 5, minA: 0 } },
            { id: "subtracting-1-within-5", name: "Subtracting 1 within 5", op: "-", recipe: { type: "sub-second", subtrahend: 1, minA: 1, maxA: 5 } },
            { id: "subtracting-within-5", name: "Subtraction within 5", op: "-", recipe: { type: "sub-within", maxMinuend: 5 } },
            { id: "adding-within-10", name: "Addition within 10", op: "+", recipe: { type: "add-within-sum", maxSum: 10, minA: 0 } },
            { id: "subtracting-within-10", name: "Subtraction within 10", op: "-", recipe: { type: "sub-within", maxMinuend: 10 } },
            { id: "review-k-math", name: "Master Review: Kindergarten Math", op: "mix", recipe: { type: "review-topic", maxSum: 10, review: true } },
          ],
        },
      ],
    },
    {
      id: "grade-1",
      name: "Grade 1",
      topics: [
        {
          id: "single-digit-addition",
          name: "Single-Digit Addition (+1 to +10)",
          skills: [
            { id: "adding-1", name: "Adding 1", op: "+", recipe: { type: "add-second", addend: 1, minA: 0, maxA: 9 } },
            { id: "adding-2", name: "Adding 2", op: "+", recipe: { type: "add-second", addend: 2, minA: 0, maxA: 9 } },
            { id: "adding-3", name: "Adding 3", op: "+", recipe: { type: "add-second", addend: 3, minA: 0, maxA: 9 } },
            { id: "review-add-1-to-3", name: "Review: +1 to +3", op: "+", recipe: { type: "review-addends", addends: [1, 2, 3], minA: 0, maxA: 9, review: true } },
            { id: "adding-4", name: "Adding 4", op: "+", recipe: { type: "add-second", addend: 4, minA: 0, maxA: 9 } },
            { id: "adding-5", name: "Adding 5", op: "+", recipe: { type: "add-second", addend: 5, minA: 0, maxA: 9 } },
            { id: "review-add-1-to-5", name: "Review: +1 to +5", op: "+", recipe: { type: "review-addends", addends: [1, 2, 3, 4, 5], minA: 0, maxA: 9, review: true } },
            { id: "doubles", name: "Doubles", op: "+", recipe: { type: "doubles", min: 1, max: 10 } },
            { id: "doubles-plus-1", name: "Near Doubles", op: "+", recipe: { type: "near-doubles", min: 1, max: 9 } },
            { id: "adding-6", name: "Adding 6", op: "+", recipe: { type: "add-second", addend: 6, minA: 0, maxA: 9 } },
            { id: "adding-7", name: "Adding 7", op: "+", recipe: { type: "add-second", addend: 7, minA: 0, maxA: 9 } },
            { id: "adding-8", name: "Adding 8", op: "+", recipe: { type: "add-second", addend: 8, minA: 0, maxA: 9 } },
            { id: "adding-9", name: "Adding 9", op: "+", recipe: { type: "add-second", addend: 9, minA: 0, maxA: 9 } },
            { id: "adding-10", name: "Adding 10", op: "+", recipe: { type: "add-second", addend: 10, minA: 0, maxA: 9 } },
            { id: "addition-within-20", name: "Addition Facts within 20", op: "+", recipe: { type: "add-within-sum", maxSum: 20, minA: 0 } },
          ],
        },
        {
          id: "single-digit-subtraction",
          name: "Single-Digit Subtraction (-1 to -10)",
          skills: [
            { id: "subtracting-1", name: "Subtracting 1", op: "-", recipe: { type: "sub-second", subtrahend: 1, minA: 1, maxA: 18 } },
            { id: "subtracting-2", name: "Subtracting 2", op: "-", recipe: { type: "sub-second", subtrahend: 2, minA: 2, maxA: 18 } },
            { id: "subtracting-3", name: "Subtracting 3", op: "-", recipe: { type: "sub-second", subtrahend: 3, minA: 3, maxA: 18 } },
            { id: "review-sub-1-to-3", name: "Review: -1 to -3", op: "-", recipe: { type: "review-subtrahends", subtrahends: [1, 2, 3], minA: 3, maxA: 18, review: true } },
            { id: "subtracting-4-and-5", name: "Subtracting 4 & 5", op: "-", recipe: { type: "sub-second-multi", subtrahends: [4, 5], minA: 5, maxA: 18 } },
            { id: "subtracting-from-10", name: "Subtracting from 10", op: "-", recipe: { type: "sub-from", from: 10, minSub: 1, maxSub: 9 } },
            { id: "subtracting-6-to-9", name: "Subtracting 6 to 9", op: "-", recipe: { type: "sub-second-multi", subtrahends: [6, 7, 8, 9], minA: 9, maxA: 18 } },
            { id: "subtraction-within-20", name: "Subtraction Facts within 20", op: "-", recipe: { type: "sub-within", maxMinuend: 20 } },
          ],
        },
        {
          id: "place-value-basics",
          name: "Place Value & Two-Digit Basics",
          skills: [
            { id: "missing-addends-within-20", name: "Missing Addends within 20", op: "+", recipe: { type: "missing-addend", maxSum: 20 } },
            { id: "adding-three-numbers", name: "Adding Three Single-Digit Numbers", op: "+", recipe: { type: "add-three", min: 1, max: 9, maxSum: 20 } },
            { id: "adding-tens", name: "Adding Multiples of 10", op: "+", recipe: { type: "add-tens" } },
            { id: "subtracting-tens", name: "Subtracting Multiples of 10", op: "-", recipe: { type: "sub-tens" } },
            { id: "two-digit-plus-one-digit-no-carry", name: "Two-Digit + One-Digit, No Regrouping", op: "+", recipe: { type: "two-plus-one", carrying: false } },
            { id: "comparing-two-digit-numbers", name: "Comparing Two-Digit Numbers", op: "cmp", recipe: { type: "compare", min: 10, max: 99 } },
          ],
        },
      ],
    },
    {
      id: "grade-2",
      name: "Grade 2",
      topics: [
        {
          id: "two-digit-addition",
          name: "Two-Digit Addition",
          skills: [
            { id: "two-digit-plus-one-digit-carry", name: "Two-Digit + One-Digit with Regrouping", op: "+", recipe: { type: "two-plus-one", carrying: true } },
            { id: "two-digit-addition-no-carry", name: "Two-Digit + Two-Digit, No Regrouping", op: "+", recipe: { type: "two-plus-two", carrying: false } },
            { id: "two-digit-addition-carry", name: "Two-Digit + Two-Digit with Regrouping", op: "+", recipe: { type: "two-plus-two", carrying: true } },
            { id: "adding-three-two-digit-numbers", name: "Adding Three Two-Digit Numbers", op: "+", recipe: { type: "add-three-two-digit" } },
          ],
        },
        {
          id: "two-digit-subtraction",
          name: "Two-Digit Subtraction",
          skills: [
            { id: "two-digit-minus-one-digit-no-borrow", name: "Two-Digit - One-Digit, No Regrouping", op: "-", recipe: { type: "two-minus-one", borrowing: false } },
            { id: "two-digit-minus-one-digit-borrow", name: "Two-Digit - One-Digit with Regrouping", op: "-", recipe: { type: "two-minus-one", borrowing: true } },
            { id: "two-digit-subtraction-no-borrow", name: "Two-Digit - Two-Digit, No Regrouping", op: "-", recipe: { type: "two-minus-two", borrowing: false } },
            { id: "two-digit-subtraction-borrow", name: "Two-Digit - Two-Digit with Regrouping", op: "-", recipe: { type: "two-minus-two", borrowing: true } },
          ],
        },
        {
          id: "three-digit-place-value",
          name: "Three-Digit Numbers & Place Value",
          skills: [
            { id: "place-value-hundreds", name: "Expanded Form & Place Value to 1,000", op: "pv", recipe: { type: "expanded-form" } },
            { id: "skip-counting", name: "Skip Counting by 5s, 10s, and 100s", op: "seq", recipe: { type: "skip-count" } },
            { id: "adding-10-and-100", name: "Mentally Adding 10 or 100", op: "+", recipe: { type: "add-10-100" } },
            { id: "subtracting-10-and-100", name: "Mentally Subtracting 10 or 100", op: "-", recipe: { type: "sub-10-100" } },
            { id: "three-digit-addition-no-carry", name: "Three-Digit Addition, No Regrouping", op: "+", recipe: { type: "three-plus-three", carrying: false } },
            { id: "three-digit-addition-carry", name: "Three-Digit Addition with Regrouping", op: "+", recipe: { type: "three-plus-three", carrying: true } },
            { id: "three-digit-subtraction-no-borrow", name: "Three-Digit Subtraction, No Regrouping", op: "-", recipe: { type: "three-minus-three", borrowing: false } },
            { id: "three-digit-subtraction-borrow", name: "Three-Digit Subtraction with Regrouping", op: "-", recipe: { type: "three-minus-three", borrowing: true } },
            { id: "subtraction-across-zeros-3-digit", name: "Subtracting Across Zeros", op: "-", recipe: { type: "sub-across-zeros" } },
          ],
        },
      ],
    },
    {
      id: "grade-3",
      name: "Grade 3",
      topics: [
        {
          id: "multiplication-facts",
          name: "Multiplication Facts (0 to 12)",
          skills: [
            { id: "multiply-by-0-and-1", name: "Multiplying by 0 & 1", op: "*", recipe: { type: "mult-fixed", factors: [0, 1] } },
            { id: "multiply-by-2", name: "Multiplying by 2", op: "*", recipe: { type: "mult-second", factor: 2, minA: 0, maxA: 12 } },
            { id: "multiply-by-5", name: "Multiplying by 5", op: "*", recipe: { type: "mult-second", factor: 5, minA: 0, maxA: 12 } },
            { id: "multiply-by-10", name: "Multiplying by 10", op: "*", recipe: { type: "mult-second", factor: 10, minA: 0, maxA: 12 } },
            { id: "review-mult-2-5-10", name: "Review: x2, x5, x10", op: "*", recipe: { type: "mult-fixed", factors: [2, 5, 10], review: true } },
            { id: "multiply-by-3", name: "Multiplying by 3", op: "*", recipe: { type: "mult-second", factor: 3, minA: 0, maxA: 12 } },
            { id: "multiply-by-4", name: "Multiplying by 4", op: "*", recipe: { type: "mult-second", factor: 4, minA: 0, maxA: 12 } },
            { id: "review-mult-0-to-5", name: "Review: x0 to x5", op: "*", recipe: { type: "mult-fixed", factors: [0, 1, 2, 3, 4, 5], review: true } },
            { id: "multiply-by-6", name: "Multiplying by 6", op: "*", recipe: { type: "mult-second", factor: 6, minA: 0, maxA: 12 } },
            { id: "multiply-by-7", name: "Multiplying by 7", op: "*", recipe: { type: "mult-second", factor: 7, minA: 0, maxA: 12 } },
            { id: "multiply-by-8", name: "Multiplying by 8", op: "*", recipe: { type: "mult-second", factor: 8, minA: 0, maxA: 12 } },
            { id: "multiply-by-9", name: "Multiplying by 9", op: "*", recipe: { type: "mult-second", factor: 9, minA: 0, maxA: 12 } },
            { id: "multiply-by-11-and-12", name: "Multiplying by 11 & 12", op: "*", recipe: { type: "mult-fixed", factors: [11, 12] } },
            { id: "master-review-multiplication", name: "Master Review: Multiplication Facts", op: "*", recipe: { type: "mult-fixed", factors: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], review: true } },
            { id: "missing-factors", name: "Missing Factors", op: "*", recipe: { type: "missing-factor", maxFactor: 12 } },
          ],
        },
        {
          id: "division-facts",
          name: "Division Facts (1 to 12)",
          skills: [
            { id: "divide-by-2-5-10", name: "Dividing by 2, 5, and 10", op: "/", recipe: { type: "divisors", divisors: [2, 5, 10] } },
            { id: "divide-by-3-and-4", name: "Dividing by 3 and 4", op: "/", recipe: { type: "divisors", divisors: [3, 4] } },
            { id: "divide-by-6-and-7", name: "Dividing by 6 and 7", op: "/", recipe: { type: "divisors", divisors: [6, 7] } },
            { id: "divide-by-8-and-9", name: "Dividing by 8 and 9", op: "/", recipe: { type: "divisors", divisors: [8, 9] } },
            { id: "divide-by-11-and-12", name: "Dividing by 11 and 12", op: "/", recipe: { type: "divisors", divisors: [11, 12] } },
            { id: "master-review-division", name: "Master Review: Division Facts", op: "/", recipe: { type: "divisors", divisors: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], review: true } },
          ],
        },
        {
          id: "multi-digit-rounding",
          name: "Multi-Digit Arithmetic & Rounding",
          skills: [
            { id: "rounding-to-10-and-100", name: "Rounding to the Nearest 10 & 100", op: "rnd", recipe: { type: "round-10-100" } },
            { id: "multiply-by-multiples-of-10", name: "Multiplying by Multiples of 10", op: "*", recipe: { type: "mult-multiples-10" } },
            { id: "four-digit-addition-subtraction", name: "Four-Digit Addition & Subtraction", op: "mix", recipe: { type: "four-digit-add-sub" } },
          ],
        },
        {
          id: "intro-fractions",
          name: "Introduction to Fractions",
          skills: [
            { id: "equivalent-fractions-basic", name: "Basic Equivalent Fractions", op: "frac", recipe: { type: "frac-equiv" } },
            { id: "comparing-fractions-same-denom", name: "Comparing Fractions (Same Denominator)", op: "frac", recipe: { type: "frac-compare", same: "denom" } },
            { id: "comparing-fractions-same-numer", name: "Comparing Fractions (Same Numerator)", op: "frac", recipe: { type: "frac-compare", same: "numer" } },
          ],
        },
      ],
    },
    {
      id: "grade-4",
      name: "Grade 4",
      topics: [
        {
          id: "multi-digit-multiplication",
          name: "Multi-Digit Multiplication",
          skills: [
            { id: "multiply-by-10-100-1000", name: "Multiplying by 10, 100, and 1,000", op: "*", recipe: { type: "mult-by-power-10" } },
            { id: "multiply-2-digit-by-1-digit", name: "2-Digit x 1-Digit Multiplication", op: "*", recipe: { type: "mult-2d-1d" } },
            { id: "multiply-3-and-4-digit-by-1-digit", name: "3- & 4-Digit x 1-Digit Multiplication", op: "*", recipe: { type: "mult-3d-1d" } },
            { id: "multiply-2-digit-by-2-digit", name: "2-Digit x 2-Digit Multiplication", op: "*", recipe: { type: "mult-2d-2d" } },
          ],
        },
        {
          id: "long-division-factors",
          name: "Long Division & Factors",
          skills: [
            { id: "division-with-remainders-basic", name: "Basic Division with Remainders", op: "/", recipe: { type: "div-remainder", maxDivisor: 9 } },
            { id: "divide-2-digit-by-1-digit", name: "2-Digit ÷ 1-Digit Division", op: "/", recipe: { type: "div-2d-1d" } },
            { id: "divide-3-and-4-digit-by-1-digit", name: "3- & 4-Digit ÷ 1-Digit Long Division", op: "/", recipe: { type: "div-3d-1d" } },
            { id: "factors-and-multiples", name: "Identifying Factors & Multiples", op: "num", recipe: { type: "factors-multiples" } },
            { id: "prime-vs-composite", name: "Prime vs. Composite Numbers", op: "num", recipe: { type: "prime-composite" } },
          ],
        },
        {
          id: "fractions-mixed",
          name: "Fractions & Mixed Numbers",
          skills: [
            { id: "simplifying-fractions", name: "Simplifying Fractions", op: "frac", recipe: { type: "frac-simplify" } },
            { id: "improper-to-mixed", name: "Improper to Mixed Numbers", op: "frac", recipe: { type: "improper-to-mixed" } },
            { id: "mixed-to-improper", name: "Mixed to Improper Fractions", op: "frac", recipe: { type: "mixed-to-improper" } },
            { id: "add-sub-fractions-like-denom", name: "Add & Subtract Fractions (Like Denominator)", op: "frac", recipe: { type: "frac-add-sub-like" } },
            { id: "add-sub-mixed-numbers-like-denom", name: "Add & Subtract Mixed Numbers (Like Denominator)", op: "frac", recipe: { type: "mixed-add-sub-like" } },
            { id: "multiply-fraction-by-whole-number", name: "Fraction x Whole Number", op: "frac", recipe: { type: "frac-times-whole" } },
          ],
        },
        {
          id: "intro-decimals",
          name: "Introduction to Decimals",
          skills: [
            { id: "fractions-to-decimals-tenths-hundredths", name: "Tenths & Hundredths as Decimals", op: "dec", recipe: { type: "frac-to-decimal" } },
            { id: "comparing-decimals", name: "Comparing Decimals to Hundredths", op: "cmp", recipe: { type: "compare-decimal" } },
          ],
        },
      ],
    },
    {
      id: "grade-5",
      name: "Grade 5",
      topics: [
        {
          id: "advanced-whole-number",
          name: "Advanced Whole Number Operations",
          skills: [
            { id: "multiply-3-digit-by-2-digit", name: "3-Digit x 2-Digit Multiplication", op: "*", recipe: { type: "mult-3d-2d" } },
            { id: "divide-by-2-digit-divisors", name: "Long Division with 2-Digit Divisors", op: "/", recipe: { type: "div-2d-divisor" } },
            { id: "powers-of-10", name: "Powers of 10 & Exponents", op: "pow", recipe: { type: "powers-of-10" } },
            { id: "order-of-operations-pemdas", name: "Order of Operations (PEMDAS)", op: "mix", recipe: { type: "pemdas" } },
          ],
        },
        {
          id: "fraction-operations",
          name: "Fraction Operations (Unlike Denominators)",
          skills: [
            { id: "add-fractions-unlike-denom", name: "Adding Fractions (Unlike Denominators)", op: "frac", recipe: { type: "frac-add-unlike" } },
            { id: "sub-fractions-unlike-denom", name: "Subtracting Fractions (Unlike Denominators)", op: "frac", recipe: { type: "frac-sub-unlike" } },
            { id: "add-sub-mixed-numbers-unlike-denom", name: "Mixed Numbers (Unlike Denominators)", op: "frac", recipe: { type: "mixed-add-sub-unlike" } },
            { id: "multiply-fractions", name: "Multiplying Two Fractions", op: "frac", recipe: { type: "frac-multiply" } },
            { id: "multiply-mixed-numbers", name: "Multiplying Mixed Numbers", op: "frac", recipe: { type: "mixed-multiply" } },
            { id: "divide-unit-fractions-and-whole-numbers", name: "Unit Fractions & Whole Numbers", op: "frac", recipe: { type: "frac-div-whole" } },
          ],
        },
        {
          id: "decimal-operations",
          name: "Decimal Operations",
          skills: [
            { id: "rounding-decimals", name: "Rounding Decimals", op: "rnd", recipe: { type: "round-decimal" } },
            { id: "add-decimals", name: "Adding Decimals", op: "+", recipe: { type: "decimal-add" } },
            { id: "sub-decimals", name: "Subtracting Decimals", op: "-", recipe: { type: "decimal-sub" } },
            { id: "multiply-decimals", name: "Multiplying Decimals", op: "*", recipe: { type: "decimal-mult" } },
            { id: "divide-decimals-by-whole-numbers", name: "Dividing Decimals by Whole Numbers", op: "/", recipe: { type: "decimal-div-whole" } },
            { id: "divide-decimals-by-decimals", name: "Dividing Decimals by Decimals", op: "/", recipe: { type: "decimal-div-decimal" } },
          ],
        },
        {
          id: "measurement-geometry",
          name: "Measurement & Coordinate Geometry",
          skills: [
            { id: "metric-unit-conversions", name: "Metric Conversions", op: "conv", recipe: { type: "metric-conversion" } },
            { id: "customary-unit-conversions", name: "U.S. Customary Conversions", op: "conv", recipe: { type: "customary-conversion" } },
            { id: "volume-rectangular-prisms", name: "Volume of Rectangular Prisms", op: "geo", recipe: { type: "volume-prism" } },
          ],
        },
      ],
    },
  ],
};