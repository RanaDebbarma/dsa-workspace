import { runCompare, runTests, type TestCase } from "dsa-runner";
import { stressCase } from "dsa-runner/utils/gen.js";

// LeetCode 518

// ────────────────────────────────────────────────────────────────────────────
// Brute-Force
// Time: O(k^(amt/c)), Space: O(amt/c)
// k = no. of coins, c = min(...coins)
function change_BF(amount: number, coins: number[]): number {
  return dfs(amount, 0);

  // rem: remaining amount | idx: starting coin index
  // (prevents duplicate permutations like [1,2] & [2,1])
  function dfs(rem: number, idx: number): number {
    if (rem < 0) return 0; // Invalid combination
    if (rem === 0) return 1; // Valid combination found

    let total = 0;
    for (let i = idx; i < coins.length; i++) {
      const coin = coins[i];

      // Pass i (not i + 1)
      // because each coin can be reused unlimited times
      // Reuse current coin, but never go backward
      total += dfs(rem - coin, i);
    }

    return total;
  }
}

// amount: 5; coins: [1, 2, 5]
// 1 1 1 1 1 = 1
// 1 1 1 2 = 2
// 1 2 2 = 3
// 5 = 4

// ────────────────────────────────────────────────────────────────────────────
// Top-Down-Memoization
// Time: O(amt x k^2), Space: O(amt x k)
// k = no. of coins
function change_TDM(amount: number, coins: number[]): number {
  const memo = Array.from({ length: amount + 1 }, () => Array(coins.length));
  return dfs(amount, 0);

  function dfs(rem: number, idx: number): number {
    if (rem < 0) return 0;
    if (rem === 0) return 1;

    if (memo[rem][idx] !== undefined) return memo[rem][idx];

    let total = 0;
    for (let i = idx; i < coins.length; i++) {
      const coin = coins[i];
      total += dfs(rem - coin, i);
    }

    return (memo[rem][idx] = total);
  }
}

// ────────────────────────────────────────────────────────────────────────────
// Optimal
function change_OPT(amount: number, coins: number[]): number {
  return 0;
}

// ────────────────────────────────────────────────────────────────────────────
const cases: TestCase<typeof change_OPT>[] = [
  { input: [5, [1, 2, 5]], output: 4 },
  { input: [3, [2]], output: 0 },
  { input: [10, [10]], output: 1 },
  { input: [7, [2, 4]], output: 0 },
  stressCase(change_TDM, (rng) => [40, rng.array(10, () => rng.int(1, 5))], {
    showStringInput: false,
  }),
];

runTests(change_TDM, cases);
runCompare([change_BF, change_TDM], cases);
