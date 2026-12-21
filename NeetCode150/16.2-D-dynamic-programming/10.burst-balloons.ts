import { runCompare, runTests, type TestCase } from "dsa-runner";
import { stressCase } from "dsa-runner/utils/gen.js";

// LeetCode 312

// ────────────────────────────────────────────────────────────────────────────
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

// ────────────────────────────────────────────────────────────────────────────
// Top-Down Memoization / Interval DP
// Time: O(N^3) | Space: O(N^2) memo + O(N) stack
function maxCoins_TDM(nums: number[]): number {
  // Pad with unpopped 1-walls at both ends
  const balloons = [1, ...nums, 1];
  const size = balloons.length;

  // -1 sentinel (0 is a valid answer if nums has 0s)
  const memo = Array.from({ length: size }, () => Array(size).fill(-1));

  return burst(0, size - 1);

  // Max coins from bursting balloons STRICTLY inside (left, right)
  function burst(left: number, right: number): number {
    // No balloons left between the walls
    if (right - left <= 1) return 0;

    const cached = memo[left][right];
    if (cached !== -1) return cached;

    let best = 0;
    // Pick k as the LAST balloon popped inside (left, right)
    for (let k = left + 1; k < right; k++) {
      // Only k pops; left & right remain as its guaranteed neighbors
      const popCoins = balloons[left] * balloons[k] * balloons[right];
      const total = burst(left, k) + popCoins + burst(k, right);

      if (total > best) best = total;
    }

    return (memo[left][right] = best);
  }
}

// ────────────────────────────────────────────────────────────────────────────
// Optimal
function maxCoins_OPT(nums: number[]): number {
  return 0;
}

// ────────────────────────────────────────────────────────────────────────────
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
