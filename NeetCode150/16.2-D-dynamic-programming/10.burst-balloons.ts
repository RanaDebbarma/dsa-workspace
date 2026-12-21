import { runCompare, runTests, type TestCase } from "dsa-runner";
import { stressCase } from "dsa-runner/utils/gen.js";

// LeetCode 312

// Brute-Force
// Time: O(n!) | Space: O(n)
function maxCoins_BF(nums: number[]): number {
  // Add virtual boundaries to avoid edge-case checks.
  const balloons = [1, ...nums, 1];

  return burst(1, nums.length);

  function burst(left: number, right: number): number {
    if (left > right) return 0; // Empty interval.

    let best = 0;

    // Try every balloon as the LAST balloon to burst.
    for (let k = left; k <= right; k++) {
      // Solve the independent intervals on either side of k.
      const leftCoins = burst(left, k - 1);
      const rightCoins = burst(k + 1, right);

      // k is burst last, so its surviving neighbors are the interval boundaries.
      const lastCoins = balloons[left - 1] * balloons[k] * balloons[right + 1];

      best = Math.max(best, leftCoins + lastCoins + rightCoins);
    }

    return best;
  }
}

// Top-Down Memoization (Interval DP)
// Time: O(n^3) | Space: O(n^2) table + O(n) call stack
function maxCoins_TDM(nums: number[]): number {
  const balloons = [1, ...nums, 1];
  const size = balloons.length;
  const memo: number[][] = Array.from({ length: size }, () => Array(size).fill(-1));

  return burst(1, nums.length);

  function burst(left: number, right: number): number {
    if (left > right) return 0;

    const cached = memo[left][right];
    if (cached !== -1) return cached;

    let best = 0;

    for (let k = left; k <= right; k++) {
      const leftCoins = burst(left, k - 1);
      const rightCoins = burst(k + 1, right);
      const lastCoins = balloons[left - 1] * balloons[k] * balloons[right + 1];

      best = Math.max(best, leftCoins + lastCoins + rightCoins);
    }

    memo[left][right] = best;
    return best;
  }
}

// Optimal
function maxCoins_OPT(nums: number[]): number {
  return 0;
}

const cases: TestCase<typeof maxCoins_OPT>[] = [
  { input: [[3, 1, 5, 8]], output: 167 },
  { input: [[1, 5]], output: 10 },
  { input: [[4, 2, 3, 7]], output: 143 },
  stressCase(maxCoins_TDM, (rng) => [rng.array(10, () => rng.int(0, 100))], {
    showStringInput: false,
  }),
];

runTests(maxCoins_TDM, cases);
runCompare([maxCoins_BF, maxCoins_TDM], cases);
