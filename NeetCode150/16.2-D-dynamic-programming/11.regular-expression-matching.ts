import { runCompare, runTests, type TestCase } from "dsa-runner";
import { stressCase } from "dsa-runner/utils/gen.js";

// LeetCode 10

// ────────────────────────────────────────────────────────────────────────────
// Brute-Force
// Time: O(2^(m + n)) | Space: O(m + n)
function isMatch_BF(s: string, p: string): boolean {
  function dfs(i: number, j: number): boolean {
    // Pattern exhausted: valid only if string is also exhausted
    if (j >= p.length) return i >= s.length;

    // Safe bounds-checked match for current char against literal or '.'
    const firstMatch = i < s.length && (p[j] === "." || s[i] === p[j]);
    // Check if the current token is a quantifier pair (p[j] + '*')
    const hasStar = j + 1 < p.length && p[j + 1] === "*";

    if (hasStar) {
      // Skip 'x*' (0 copies) OR consume s[i] (1+ copies) and stay on 'x*'
      return dfs(i, j + 2) || (firstMatch && dfs(i + 1, j));
    }

    // Standard single-character advance
    return firstMatch && dfs(i + 1, j + 1);
  }

  return dfs(0, 0);
}

// ────────────────────────────────────────────────────────────────────────────
// Top-Down-Memo
// Time: O(m x n) | Space: O(m + n)
function isMatch_TDM(s: string, p: string): boolean {
  // Memo table: -1 = unvisited, 0 = false, 1 = true
  const memo: number[][] = Array.from({ length: s.length + 1 }, () =>
    Array(p.length + 1).fill(-1),
  );

  function dfs(i: number, j: number): boolean {
    // Return cached result if this suffix pair was already computed
    if (memo[i][j] !== -1) return memo[i][j] === 1;

    // Pattern exhausted: valid only if string is also exhausted
    if (j >= p.length) {
      const res = i >= s.length;
      memo[i][j] = res ? 1 : 0;
      return res;
    }

    // Safe bounds-checked match for current char against literal or '.'
    const firstMatch = i < s.length && (p[j] === "." || s[i] === p[j]);
    // Check if the current token is a quantifier pair (p[j] + '*')
    const hasStar = j + 1 < p.length && p[j + 1] === "*";

    let res: boolean;
    if (hasStar) {
      // Skip 'x*' (0 copies) OR consume s[i] (1+ copies) and stay on 'x*'
      res = dfs(i, j + 2) || (firstMatch && dfs(i + 1, j));
    } else {
      // Standard single-character advance
      res = firstMatch && dfs(i + 1, j + 1);
    }

    memo[i][j] = res ? 1 : 0;
    return res;
  }

  return dfs(0, 0);
}

// ────────────────────────────────────────────────────────────────────────────
// Optimal
function isMatch_OPT(s: string, p: string): boolean {
  return false;
}

// ────────────────────────────────────────────────────────────────────────────
const cases: TestCase<typeof isMatch_OPT>[] = [
  { input: ["aa", "a"], output: false },
  { input: ["aa", "a*"], output: true },
  { input: ["ab", ".*"], output: true },
  { input: ["aa", ".b"], output: false },
  { input: ["nnn", "n*"], output: true },
  { input: ["xyz", ".*z"], output: true },
  stressCase(isMatch_TDM, () => {
    const n = 10;
    const s = "a".repeat(n) + "b";
    const p = "a*".repeat(n) + "c";

    return [s, p];
  }),
];

runTests(isMatch_BF, cases);
runCompare([isMatch_BF, isMatch_TDM], cases);
