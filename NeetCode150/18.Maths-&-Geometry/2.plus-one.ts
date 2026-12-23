import { runCompare, runTests, type TestCase } from "dsa-runner";
import { stressCase } from "dsa-runner/utils/gen.js";

// LeetCode 66

// ────────────────────────────────────────────────────────────────────────────
// Time: O(n) | Space: O(n)
function plusOne(digits: number[]): number[] {
  return [...(BigInt(digits.join("")) + 1n).toString()].map(Number);
}

// ────────────────────────────────────────────────────────────────────────────
// Conventional
// Time: O(n) | Space: O(1) auxiliary
function plusOne_Int(digits: number[]): number[] {
  for (let i = digits.length - 1; i >= 0; i--) {
    if (digits[i] < 9) {
      digits[i]++;
      return digits;
    }

    digits[i] = 0;
  }

  digits.unshift(1);
  return digits;
}

// ────────────────────────────────────────────────────────────────────────────
const cases: TestCase<typeof plusOne>[] = [
  { input: [[1, 2, 3]], output: [1, 2, 4] },
  { input: [[4, 3, 2, 1]], output: [4, 3, 2, 2] },
  { input: [[9, 9, 9, 9]], output: [1, 0, 0, 0, 0] },
  { input: [[9]], output: [1, 0] },
  { input: [[1, 2, 3, 4]], output: [1, 2, 3, 5] },
  { input: [[9, 9, 9]], output: [1, 0, 0, 0] },
  stressCase(plusOne, (rng) => [rng.array(17, () => rng.int(0, 9))]),
];

runTests(plusOne_Int, cases);
runCompare([plusOne, plusOne_Int], cases);
