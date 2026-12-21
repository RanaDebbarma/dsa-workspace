import { runCompare, runTests, type TestCase } from "dsa-runner";
import { stressCase } from "dsa-runner/utils/gen.js";

// LeetCode 97

// ────────────────────────────────────────────────────────────────────────────
// Brute-Force
// Time: O(2^n), Space: O(n)
function isInterLeave_BF(s1: string, s2: string, s3: string): boolean {
  if (s1.length + s2.length !== s3.length) return false;

  return dfs(0, 0);

  function dfs(i1: number, i2: number): boolean {
    const i3 = i1 + i2;

    if (i3 === s3.length) return true;

    if (i1 < s1.length && s1[i1] === s3[i3]) {
      if (dfs(i1 + 1, i2)) return true;
    }
    if (i2 < s2.length && s2[i2] === s3[i3]) {
      if (dfs(i1, i2 + 1)) return true;
    }

    return false;
  }
}

// ────────────────────────────────────────────────────────────────────────────
// Top-Down-Memoization
// Time: O(l1 * l2), Space: O(l1 * l2)
function isInterLeave_TDM(s1: string, s2: string, s3: string): boolean {
  if (s1.length + s2.length !== s3.length) return false;

  const memo: boolean[][] = Array.from({ length: s1.length + 1 }, () =>
    Array(s2.length + 1),
  );

  return dfs(0, 0);

  function dfs(i1: number, i2: number): boolean {
    const i3 = i1 + i2;

    if (i3 === s3.length) return true;

    if (memo[i1][i2] !== undefined) return memo[i1][i2];

    if (i1 < s1.length && s1[i1] === s3[i3]) {
      if (dfs(i1 + 1, i2)) return (memo[i1][i2] = true);
    }
    if (i2 < s2.length && s2[i2] === s3[i3]) {
      if (dfs(i1, i2 + 1)) return (memo[i1][i2] = true);
    }

    return (memo[i1][i2] = false);
  }
}

// ────────────────────────────────────────────────────────────────────────────
// Optimal
function isInterLeave_OPT(s1: string, s2: string, s3: string): boolean {
  return false;
}

// ────────────────────────────────────────────────────────────────────────────
const cases: TestCase<typeof isInterLeave_OPT>[] = [
  { input: ["aabcc", "dbbca", "aadbbcbcac"], output: true },
  { input: ["aabcc", "dbbca", "aadbbbaccc"], output: false },
  { input: ["", "", ""], output: true },
  { input: ["aaaa", "bbbb", "aabbbbaa"], output: true },
  { input: ["abc", "xyz", "abxzcy"], output: false },
  stressCase(isInterLeave_TDM, () => {
    const n = 11;
    const s1 = "a".repeat(n) + "b";
    const s2 = "a".repeat(n) + "c";
    const s3 = "a".repeat(2 * n) + "dd";

    return [s1, s2, s3];
  }),
];

runTests(isInterLeave_TDM, cases);
runCompare([isInterLeave_BF, isInterLeave_TDM], cases);
