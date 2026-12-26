import { runTests, type TestCase } from "dsa-runner";

// LeetCode 50

// Divide and Conquer
// Time: O(log n) | Space: O(log n)
function myPow(x: number, n: number): number {
  if (n === 0) return 1;
  if (x === 0) return 0;
  if (n < 0) return 1 / myPow(x, -n);

  const isOdd = n % 2;
  const halfExp = Math.floor(n / 2);

  if (isOdd) return x * myPow(x, halfExp) ** 2;

  return myPow(x, halfExp) ** 2;
}

const cases: TestCase<typeof myPow>[] = [
  { input: [2, 10], output: 1024 },
  { input: [2.1, 3], output: 9.261 },
  { input: [2, -2], output: 0.25 },
  { input: [2, 5], output: 32 },
  { input: [1.1, 10], output: 2.59374 },
  { input: [2, -3], output: 0.125 },

  { input: [1.0, 2147483647], output: 1.0 },
];

runTests(myPow, cases);
