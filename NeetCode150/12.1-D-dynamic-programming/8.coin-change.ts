import { runCompare, runTests, type TestCase } from "dsa-runner";

// LeetCode 322

// ────────────────────────────────────────────────────────────────────────────
// BFS solution
// Time: O(A * C), Space: O(A)
// (A = amount, C = coins.length)
function coinChange_BFS(coins: number[], amount: number): number {
  const que = [0];
  const visited = new Set<number>([0]);
  let head = 0;

  let numberOfCoins = 0;

  while (head < que.length) {
    const lvlSize = que.length - head;

    for (let lvl = 0; lvl < lvlSize; lvl++) {
      const currAmt = que[head++];

      if (currAmt === amount) return numberOfCoins;

      for (const coin of coins) {
        const nextAmt = currAmt + coin;

        if (nextAmt > amount || visited.has(nextAmt)) continue;

        visited.add(nextAmt);
        que.push(currAmt + coin);
      }
    }

    numberOfCoins++;
  }

  return -1;
}

// ────────────────────────────────────────────────────────────────────────────
// Bottom-Up + tabulation
// Time: O(A * C), Space: O(A)
// (A = amount, C = coins.length)
function coinChange_TDM(coins: number[], amount: number): number {
  // amount + 1 acts like infinity
  const memo = Array(amount + 1);
  return dfs(amount);

  function dfs(rem: number): number {
    if (rem < 0) return -1;
    if (rem === 0) return 0;

    if (memo[rem] !== undefined) return memo[rem];

    let minCoins = Infinity;

    // Try every coin and recursively find the 
    // minimum for the remaining amount
    for (const coin of coins) {
      const res = dfs(rem - coin);
      if (res >= 0 && res < minCoins) {
        minCoins = res + 1;
      }
    }

    return (memo[rem] = minCoins === Infinity ? -1 : minCoins);
  }
}

// ────────────────────────────────────────────────────────────────────────────
// Bottom-Up + tabulation
// Time: O(A * C), Space: O(A)
// (A = amount, C = coins.length)
function coinChange_BUT(coins: number[], amount: number): number {
  // amount + 1 acts like infinity
  const dp = Array(amount + 1).fill(amount + 1);
  dp[0] = 0;

  for (let amt = 1; amt <= amount; amt++) {
    for (const coin of coins) {
      if (amt < coin) continue;
      dp[amt] = Math.min(dp[amt], dp[amt - coin] + 1);
    }
  }

  return dp[amount] > amount ? -1 : dp[amount];
}

// ────────────────────────────────────────────────────────────────────────────
const cases: TestCase<typeof coinChange_BUT>[] = [
  { input: [[1, 5, 10], 12], output: 3 },
  { input: [[2], 3], output: -1 },
  { input: [[1], 0], output: 0 },
  { input: [[1, 2, 5], 11], output: 3 },
  { input: [[2, 6, 8], 99], output: -1 },
];

runTests(coinChange_TDM, cases);
runCompare([coinChange_BFS, coinChange_TDM, coinChange_BUT], cases);
