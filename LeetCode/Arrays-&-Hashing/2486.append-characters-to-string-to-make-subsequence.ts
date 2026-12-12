import { runTests, type TestCase } from "dsa-runner";

// LeetCode 2486

// Time: O(n), Space: O(1)
// (n = s.length)
function appendCharacters(s: string, t: string): number {
  let i = 0;

  for (const ch of s) {
    if (ch === t[i]) {
      i++;
    }
  }

  return t.length - i;
}

const cases: TestCase<typeof appendCharacters>[] = [
  { input: ["coaching", "coding"], output: 4 },
  { input: ["abcde", "a"], output: 0 },
  { input: ["z", "abcde"], output: 5 },
];

runTests(appendCharacters, cases);
