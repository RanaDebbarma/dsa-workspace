import { runCompare, runTests, type TestCase } from "dsa-runner";
import { stressCase } from "dsa-runner/utils/gen.js";

// LeetCode 115

// ────────────────────────────────────────────────────────────────────────────
// Brute-Force
// Time: O(2^m), Space: O(m)
function numDistinct_BF(s: string, t: string): number {
  const m = s.length;
  const n = t.length;
  return countSubsequences(0, 0);

  function countSubsequences(sIdx: number, tIdx: number): number {
    // success
    if (tIdx === n) return 1;
    // fail + pruning
    if (sIdx === m || m - sIdx < n - tIdx) return 0;

    const skipSrc = countSubsequences(sIdx + 1, tIdx);

    if (s[sIdx] === t[tIdx]) {
      const match = countSubsequences(sIdx + 1, tIdx + 1);
      return match + skipSrc;
    }

    return skipSrc;
  }
}

// ────────────────────────────────────────────────────────────────────────────
// Top-Down-Memoization
// Time: O(m * n), Space: O(m * n)
function numDistinct_TDM(s: string, t: string): number {
  const m = s.length;
  const n = t.length;
  const memo: number[][] = Array.from({ length: m }, () => Array(n));

  return countSubsequences(0, 0);

  function countSubsequences(sIdx: number, tIdx: number): number {
    // success
    if (tIdx === n) return 1;
    // fail + pruning
    if (sIdx === m || m - sIdx < n - tIdx) return 0;

    const cached = memo[sIdx][tIdx];
    if (cached !== undefined) return cached;

    const skipSrc = countSubsequences(sIdx + 1, tIdx);
    const total =
      s[sIdx] === t[tIdx]
        ? countSubsequences(sIdx + 1, tIdx + 1) + skipSrc
        : skipSrc;

    return (memo[sIdx][tIdx] = total);
  }
}

// ────────────────────────────────────────────────────────────────────────────
// Optimal
function numDistinct_OPT(s: string, t: string): number {
  return 0;
}

// ────────────────────────────────────────────────────────────────────────────
const cases: TestCase<typeof numDistinct_OPT>[] = [
  { input: ["rabbbit", "rabbit"], output: 3 },
  { input: ["babgbag", "bag"], output: 5 },
  { input: ["caaat", "cat"], output: 3 },
  { input: ["xxyxy", "xy"], output: 5 },
  stressCase(
    numDistinct_TDM,
    () => {
      const s = "a".repeat(100) + "bc";
      const t = "abc";

      return [s, t];
    },
    { showStringInput: false },
  ),
];

runTests(numDistinct_TDM, cases);
runCompare([numDistinct_BF, numDistinct_TDM], cases);
