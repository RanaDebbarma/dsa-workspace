import { runTests, type TestCase } from "dsa-runner";

// LeetCode 912

// Stub
// Time: O(1), Space: O(1)
function shortArray(nums: number[]): number[] {
  return [];
}

const cases: TestCase<typeof shortArray>[] = [
  { input: [[10, 9, 1, 1, 1, 2, 3, 1]], output: [1, 1, 1, 1, 2, 3, 9, 10] },
  { input: [[5, 10, 2, 1, 3]], output: [1, 2, 3, 5, 10] },
];

runTests(shortArray, cases);
