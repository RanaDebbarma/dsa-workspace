import { runCompare, runTests, type TestCase } from "dsa-runner";

// LeetCode 202

// recursive
// Time: O(log n) | Space: O(1);
function isHappy_REC(n: number): boolean {
  const seen = new Uint8Array(1000);
  return dfs(n) === 1;

  function dfs(num: number): number {
    if (num === 1) return 1;
    if (seen[num]) return 0;
    seen[num] = 1;

    let sum = 0;

    while (num > 0) {
      const digit = num % 10;
      sum += digit * digit;
      num = Math.floor(num / 10);
    }

    return dfs(sum);
  }
}

// Iterative (Optimal)
// Time: O(log n) | Space: O(1);
function isHappy_OPT(n: number): boolean {
  const seen = new Uint8Array(1000);
  let sum = n;

  while (sum > 1) {
    if (seen[sum]) break;
    seen[sum] = 1;

    let num = sum;
    let newSum = 0;

    while (num > 0) {
      const digit = num % 10;
      num = Math.floor(num / 10);
      newSum += digit * digit;
    }

    sum = newSum;
  }

  return sum === 1;
}

const cases: TestCase<typeof isHappy_OPT>[] = [
  { input: [19], output: true },
  { input: [2], output: false },
  { input: [100], output: true },
  { input: [101], output: false },
];

runTests(isHappy_OPT, cases);
runCompare([isHappy_REC, isHappy_OPT], cases);
