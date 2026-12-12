import { runTests, type TestCase } from "dsa-runner";

// LeetCode 39

// Backtracking
// Time: O(2^(t / m)), Space: O(t / m)
// (t = target, m = min(nums), excluding output)
function combinationSum(nums: number[], target: number): number[][] {
  const res: number[][] = [];

  backtrack(0, [], 0);

  return res;

  function backtrack(i: number, comb: number[], sum: number) {
    // Found a valid combination
    if (sum === target) {
      res.push([...comb]);
      return;
    }

    // Out of bounds or exceeded target
    if (i >= nums.length || sum > target) return;

    // Choose current number — can reuse it
    comb.push(nums[i]);
    backtrack(i, comb, sum + nums[i]);

    // Undo choice
    comb.pop();

    // Skip current number
    backtrack(i + 1, comb, sum);
  }
}

const cases: TestCase<typeof combinationSum>[] = [
  { input: [[2, 5, 6, 9], 9], output: [[2, 2, 5], [9]] },
  {
    input: [[3, 4, 5], 16],
    output: [
      [3, 3, 3, 3, 4],
      [3, 3, 5, 5],
      [4, 4, 4, 4],
      [3, 4, 4, 5],
    ],
  },
  { input: [[3], 5], output: [] },
];

runTests(combinationSum, cases, { showHint: false });
