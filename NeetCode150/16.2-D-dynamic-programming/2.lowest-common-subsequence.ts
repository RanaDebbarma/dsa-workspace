import { runCompare, runTests, type TestCase } from "dsa-runner";
import { serializeForDisplay } from "dsa-runner/render/display.js";
import { stressCase } from "dsa-runner/utils/gen.js";

// LeetCode 1143

// ────────────────────────────────────────────────────────────────────────────
// Time: O(2^(n + m)), Space: O(n + m)
function lowestCommonSubsequence_BF(text1: string, text2: string): number {
  const n = text1.length;
  const m = text2.length;

  return dfs(0, 0);

  function dfs(s1: number, s2: number): number {
    if (s1 >= n || s2 >= m) return 0;

    if (text1[s1] === text2[s2]) {
      return 1 + dfs(s1 + 1, s2 + 1);
    }

    return Math.max(dfs(s1 + 1, s2), dfs(s1, s2 + 1));
  }
}

// ────────────────────────────────────────────────────────────────────────────
// Top-Down Memoization
// Time: O(m * n), Space: O(n * m)
function lowestCommonSubsequence_TDM(text1: string, text2: string): number {
  const n = text1.length;
  const m = text2.length;

  const memo = Array.from({ length: n }, () => Array(m));

  return dfs(0, 0);

  function dfs(s1: number, s2: number): number {
    if (s1 >= n || s2 >= m) return 0;

    if (memo[s1][s2] !== undefined) return memo[s1][s2];

    if (text1[s1] === text2[s2]) {
      return (memo[s1][s2] = 1 + dfs(s1 + 1, s2 + 1));
    }

    return (memo[s1][s2] = Math.max(dfs(s1 + 1, s2), dfs(s1, s2 + 1)));
  }
}

// ────────────────────────────────────────────────────────────────────────────
// Bottom-up tabulation (reverse loop/ suffix LCS)
// Time: O(m * n), Space: O(n * m)
// How much LCS can I build from these positions onward?
function lowestCommonSubsequence_BUTR(text1: string, text2: string): number {
  const n = text1.length;
  const m = text2.length;

  const dp = Array.from({ length: n + 1 }, () => Array(m + 1).fill(0));

  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      if (text1[i] === text2[j]) {
        dp[i][j] = 1 + dp[i + 1][j + 1];
      } else {
        dp[i][j] = Math.max(dp[i + 1][j], dp[i][j + 1]);
      }
    }
  }

  return dp[0][0];
}

// ────────────────────────────────────────────────────────────────────────────
// Bottom-up tabulation (forward loop/ prefix LCS)
// Time: O(m * n), Space: O(n * m)
// What's the LCS we've managed to build using these prefixes?
function lowestCommonSubsequence_BUTF(text1: string, text2: string): number {
  const n = text1.length;
  const m = text2.length;

  const dp = Array.from({ length: n + 1 }, () => Array(m + 1).fill(0));

  for (let r = 1; r <= n; r++) {
    for (let c = 1; c <= m; c++) {
      // string idx start from 0
      if (text1[r - 1] === text2[c - 1]) {
        dp[r][c] = 1 + dp[r - 1][c - 1];
      } else {
        dp[r][c] = Math.max(dp[r - 1][c], dp[r][c - 1]);
      }
    }
  }

  // console.log(
  //   serializeForDisplay(dp, {
  //     forceGrid: true,
  //     rowLabels: [0, ...text1],
  //     colLabels: [0, ...text2],
  //   }),
  // ); // debug

  return dp[n][m];
}

// ────────────────────────────────────────────────────────────────────────────
// Bottom-up tabulation (Space Optimized/ 1-D array)
// Time: O(m * n), Space: O(min(m,n))
function lowestCommonSubsequence_SO(text1: string, text2: string): number {
  // Keep the shorter string in the column dimension.
  if (text1.length < text2.length) {
    [text1, text2] = [text2, text1];
  }

  const n = text1.length;
  const m = text2.length;

  let prev = Array(m + 1).fill(0);
  let curr = Array(m + 1).fill(0);

  // // debug start
  // console.log(
  //   serializeForDisplay(prev, {
  //     forceGrid: true,
  //     rowLabels: [0],
  //     colLabels: [0, ...text2],
  //   }),
  // ); // debug end

  for (let r = 1; r <= n; r++) {
    for (let c = 1; c <= m; c++) {
      if (text1[r - 1] === text2[c - 1]) {
        curr[c] = 1 + prev[c - 1];
      } else {
        curr[c] = Math.max(curr[c - 1], prev[c]);
      }
    }

    [prev, curr] = [curr, prev];
    curr.fill(0);

    // // debug start
    // console.log(
    //   serializeForDisplay(prev, {
    //     forceGrid: true,
    //     rowLabels: [text1[r - 1]],
    //   }),
    // ); // debug end
  }

  return prev[m];
}

// ────────────────────────────────────────────────────────────────────────────
// Bottom-up tabulation (Optimal/ 1-D array)
// Time: O(m * n), Space: O(min(m,n))
function lowestCommonSubsequence_OPT(text1: string, text2: string): number {
  // Keep the shorter string in the column dimension.
  if (text1.length < text2.length) {
    [text1, text2] = [text2, text1];
  }

  const n = text1.length;
  const m = text2.length;

  // Stores the previous row, gradually overwritten with the current row.
  const dp = Array(m + 1).fill(0);

  for (let r = 1; r <= n; r++) {
    let prev = 0; // Previous row's diagonal value.

    for (let c = 1; c <= m; c++) {
      const tmp = dp[c]; // Preserve the value directly above before overwriting.

      if (text1[r - 1] === text2[c - 1]) {
        dp[c] = 1 + prev; // Matching characters: diagonal + 1.
      } else {
        dp[c] = Math.max(tmp, dp[c - 1]); // Max of top and left.
      }

      prev = tmp; // Previous top becomes the next cell's diagonal.
    }
  }

  return dp[m];
}

// ────────────────────────────────────────────────────────────────────────────
const cases: TestCase<typeof lowestCommonSubsequence_BF>[] = [
  { input: ["abcde", "ace"], output: 3 },
  { input: ["abc", "abc"], output: 3 },
  { input: ["abc", "def"], output: 0 },
  { input: ["cat", "crabt"], output: 3 },
  { input: ["abcd", "abcd"], output: 4 },
  { input: ["abcd", "efgh"], output: 0 },

  // edge cases
  { input: ["abc", "bac"], output: 2 },
  { input: ["a", "aa"], output: 1 },
  { input: ["abcz", "zabc"], output: 3 },

  stressCase(
    lowestCommonSubsequence_OPT,
    (rng) => [rng.string(500), rng.string(500)],
    { seed: 10, hideLogs: true, showStringInput: false },
  ),
];

runTests(lowestCommonSubsequence_OPT, cases);
runCompare(
  [
    // lowestCommonSubsequence_BF,
    lowestCommonSubsequence_TDM,
    lowestCommonSubsequence_BUTF,
    lowestCommonSubsequence_SO,
    lowestCommonSubsequence_OPT,
  ],
  cases,
);
