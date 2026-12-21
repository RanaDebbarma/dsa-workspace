import { runCompare, runTests, type TestCase } from "dsa-runner";

// LeetCode 494

// ────────────────────────────────────────────────────────────────────────────
// Brute-Force
// Time: O(2^n), Space: O(n)
function findTargetSumWays_BF(nums: number[], target: number): number {
  return dfs(0, 0);

  function dfs(i: number, sum: number): number {
    if (i >= nums.length) {
      return sum === target ? 1 : 0;
    }

    // add
    const add = dfs(i + 1, sum + nums[i]);

    // subtract
    const subtract = dfs(i + 1, sum - nums[i]);

    return add + subtract;
  }
}

// ────────────────────────────────────────────────────────────────────────────
// Top-Down Memoization
// Time: O(n * S), Space: O(n * S)
// S = sum of all elements in nums
function findTargetSumWays_TDM(nums: number[], target: number): number {
  const n = nums.length;
  const total = nums.reduce((a, b) => a + b, 0);

  // Offset shifts negative sums to valid array indices.
  const memo: number[][] = Array.from({ length: n }, () =>
    Array(2 * total + 1),
  );

  return dfs(0, 0);

  function dfs(i: number, sum: number): number {
    // All numbers have been assigned a sign.
    if (i === n) return sum === target ? 1 : 0;

    const col = sum + total;

    // Return the cached result if this state was already computed.
    if (memo[i][col] !== undefined) return memo[i][col];

    // Explore both possible signs for the current number.
    const add = dfs(i + 1, sum + nums[i]);
    const subtract = dfs(i + 1, sum - nums[i]);

    // Cache the total number of valid combinations.
    return (memo[i][col] = add + subtract);
  }
}

// ────────────────────────────────────────────────────────────────────────────
// Optimal
function findTargetSumWays_OPT(nums: number[], target: number): number {
  return 0;
}

// ────────────────────────────────────────────────────────────────────────────
const cases: TestCase<typeof findTargetSumWays_OPT>[] = [
  { input: [[1, 1, 1, 1, 1], 3], output: 5 },
  { input: [[2, 2, 2], 2], output: 3 },
  { input: [[1], 1], output: 1 },
];

runTests(findTargetSumWays_TDM, cases);
runCompare([findTargetSumWays_BF, findTargetSumWays_TDM], cases);
