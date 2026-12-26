import { runCompare, runTests, type TestCase } from "dsa-runner";
import { stressCase } from "dsa-runner/utils/gen.js";

// LeetCode 309

// ────────────────────────────────────────────────────────────────────────────
// Brute-Force
// Time: O(2^n), Space: O(n)
function maxProfit_BF(prices: number[]): number {
  const n = prices.length;

  return dfs(0, -1);

  function dfs(i: number, holding: number): number {
    if (i >= n) return 0;

    const price = prices[i];

    // buy / not buy
    if (holding < 0) {
      return Math.max(dfs(i + 1, price), dfs(i + 1, -1));
    }

    // sell / not sell if profit
    return Math.max(price - holding + dfs(i + 2, -1), dfs(i + 1, holding));
  }
}

// ────────────────────────────────────────────────────────────────────────────
// Brute-Force (with boolean)
// Time: O(2^n), Space: O(n)
function maxProfit_BFB(prices: number[]): number {
  const n = prices.length;

  return dfs(0, false);

  function dfs(i: number, holding: boolean): number {
    if (i >= n) return 0;

    const price = prices[i];

    // sell / skip
    if (holding) {
      return Math.max(dfs(i + 2, false) + price, dfs(i + 1, holding));
    }

    // buy / skip
    return Math.max(dfs(i + 1, true) - price, dfs(i + 1, holding));
  }
}

// ────────────────────────────────────────────────────────────────────────────
// Top-Down Memoization
// Time: O(n), Space: O(n)
function maxProfit_TDM(prices: number[]): number {
  const n = prices.length;
  const memo = Array.from({ length: n }, () => Array(2));
  return dfs(0, false);

  function dfs(i: number, holding: boolean): number {
    if (i >= n) return 0;

    const bIdx = Number(holding);
    if (memo[i][bIdx] !== undefined) return memo[i][bIdx];

    const price = prices[i];

    // sell / skip
    if (holding) {
      return (memo[i][bIdx] = Math.max(
        dfs(i + 2, false) + price,
        dfs(i + 1, holding),
      ));
    }

    // buy / skip
    return (memo[i][bIdx] = Math.max(
      dfs(i + 1, true) - price,
      dfs(i + 1, holding),
    ));
  }
}

// ────────────────────────────────────────────────────────────────────────────
// TDM (clean readable)
// Time: O(n) | Space: O(n)
function maxProfit(prices: number[]): number {
  const days = prices.length;
  const memo: number[][] = Array.from({ length: days }, () => Array(2));
  return dfs(0, false);

  function dfs(i: number, haveStock: boolean): number {
    if (i >= days) return 0;

    // memo index
    const mIdx = haveStock ? 1 : 0;
    const cached = memo[i][mIdx];
    if (cached !== undefined) return cached;

    if (!haveStock) {
      const buy = -prices[i] + dfs(i + 1, true);
      const skip = dfs(i + 1, false);
      return (memo[i][mIdx] = Math.max(buy, skip));
    }

    const sell = prices[i] + dfs(i + 2, false);
    const skip = dfs(i + 1, true);
    return (memo[i][mIdx] = Math.max(sell, skip));
  }
}

// ────────────────────────────────────────────────────────────────────────────
// Bottom-Up Tabulation
// Time: O(n), Space: O(n)
function maxProfit_BUT(prices: number[]): number {
  const n = prices.length;

  // dp[i][0]: Maximum profit when NOT holding a stock.
  // dp[i][1]: Maximum profit when HOLDING a stock.

  // Two extra rows handle the i - 2 cooldown transition.
  const dp: number[][] = Array.from({ length: n + 2 }, () => Array(2).fill(0));

  // Holding a stock before processing any prices is impossible.
  dp[0][1] = -Infinity;
  dp[1][1] = -Infinity;

  for (let i = 2; i < n + 2; i++) {
    const price = prices[i - 2];

    // NOT HOLDING: Skip today or sell the stock today.
    dp[i][0] = Math.max(
      dp[i - 1][0], // Skip: retain previous profit.
      dp[i - 1][1] + price, // Sell: collect today's price.
    );

    // HOLDING: Continue holding or buy today.
    dp[i][1] = Math.max(
      dp[i - 1][1], // Skip: retain previous holding state.
      dp[i - 2][0] - price, // Buy: subtract today's price.
    );
  }

  // Finish without holding a stock to maximize realized profit.
  return dp[n + 1][0];
}

// ────────────────────────────────────────────────────────────────────────────
// Bottom-Up Space Optimization
// Time: O(n), Space: O(1)

// function maxProfit_OPT(prices: number[]): number {
//   let prev2NotHolding = 0;
//   let prevNotHolding = 0;
//   let prevHolding = -Infinity;

//   for (const price of prices) {
//     // Preserve dp[i - 1][0] before updating the current states.
//     const prev = prevNotHolding;

//     // NOT HOLDING: Skip today or sell today.
//     prevNotHolding = Math.max(prevNotHolding, prevHolding + price);

//     // HOLDING: Keep holding or buy today.
//     // Use dp[i - 2][0] to enforce the one-day cooldown.
//     prevHolding = Math.max(prevHolding, prev2NotHolding - price);

//     // Advance the state from two days ago.
//     prev2NotHolding = prev;
//   }

//   // Finish without holding a stock.
//   return prevNotHolding;
// }

// concise
function maxProfit_OPT(prices: number[]): number {
  let prevCash = 0; // Max cash 2 days ago (dp[i - 2], eligible to buy)
  let cash = 0; // Max cash yesterday / today (dp[i - 1] -> dp[i])
  let holding = -Infinity; // Max profit while holding a stock

  for (const price of prices) {
    const yesterdayCash = cash;

    cash = Math.max(cash, holding + price); // Rest or sell
    holding = Math.max(holding, prevCash - price); // Hold or buy using pre-cooldown cash
    prevCash = yesterdayCash; // Shift window forward
  }

  return cash;
}

// ────────────────────────────────────────────────────────────────────────────
const cases: TestCase<typeof maxProfit_OPT>[] = [
  { input: [[1, 2, 3, 0, 2]], output: 3 },
  { input: [[1, 3, 4, 0, 4]], output: 6 },
  { input: [[1]], output: 0 },
  stressCase(maxProfit_BUT, (rng) => [rng.array(20, () => rng.int(0, 20))], {
    showStringInput: false,
  }),
];

runTests(maxProfit_BUT, cases);
runCompare([maxProfit_BFB, maxProfit_TDM, maxProfit_BUT, maxProfit_OPT], cases);
