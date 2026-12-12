import { runTests, type TestCase } from "dsa-runner";

// LeetCode 392
// Time: O(n), Space: O(1)
const solve = function isSubsequence(s: string, t: string): boolean {
  
  let i = 0;
  for (const ch of t) {
    if (ch === s[i]) {
      i++;
    }
  }

  return s.length === i;
};

const cases: TestCase<typeof solve>[] = [
  { input: ["abc", "lahbgdc"], output: true },
  { input: ["axc", "ahbgdc"], output: false },
  { input: ["node", "neetcode"], output: true },
];

runTests(solve, cases);
