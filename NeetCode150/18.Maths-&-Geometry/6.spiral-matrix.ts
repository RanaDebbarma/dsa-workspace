import { runCompare, runTests, type TestCase } from "dsa-runner";

// LeetCode 54

// ────────────────────────────────────────────────────────────────────────────
// Time: O(m x n) | Space: O(m x n)
function spiralOrder_REC(matrix: number[][]): number[] {
  const m = matrix.length;
  const n = matrix[0].length;
  const path: number[] = [];

  traverse(0, m - 1, 0, n - 1);

  return path;

  function traverse(rMin: number, rMax: number, cMin: number, cMax: number) {
    if (rMin > rMax || cMin > cMax) return;

    // Right
    for (let c = cMin; c <= cMax; c++) {
      path.push(matrix[rMin][c]);
    }
    rMin++;

    // Down
    for (let r = rMin; r <= rMax; r++) {
      path.push(matrix[r][cMax]);
    }
    cMax--;

    // Left
    if (rMin <= rMax) {
      for (let c = cMax; c >= cMin; c--) {
        path.push(matrix[rMax][c]);
      }
      rMax--;
    }

    // Up
    if (cMin <= cMax) {
      for (let r = rMax; r >= rMin; r--) {
        path.push(matrix[r][cMin]);
      }
      cMin++;
    }

    traverse(rMin, rMax, cMin, cMax);
  }
}

// ────────────────────────────────────────────────────────────────────────────
// Time: O(m x n) | Space: O(m x n), Auxiliary space: O(1)
function spiralOrder_IT(matrix: number[][]): number[] {
  let rMin = 0;
  let rMax = matrix.length - 1;
  let cMin = 0;
  let cMax = matrix[0].length - 1;

  const result: number[] = [];

  while (rMin <= rMax && cMin <= cMax) {
    // Right
    for (let c = cMin; c <= cMax; c++) {
      result.push(matrix[rMin][c]);
    }
    rMin++;

    // Down
    for (let r = rMin; r <= rMax; r++) {
      result.push(matrix[r][cMax]);
    }
    cMax--;

    // Left
    if (rMin <= rMax) {
      for (let c = cMax; c >= cMin; c--) {
        result.push(matrix[rMax][c]);
      }
      rMax--;
    }

    // Up
    if (cMin <= cMax) {
      for (let r = rMax; r >= rMin; r--) {
        result.push(matrix[r][cMin]);
      }
      cMin++;
    }
  }

  return result;
}

// ────────────────────────────────────────────────────────────────────────────
const cases: TestCase<typeof spiralOrder_REC>[] = [
  {
    input: [
      [
        [1, 2],
        [3, 4],
      ],
    ],
    output: [1, 2, 4, 3],
  },
  {
    input: [
      [
        [1, 2, 3],
        [4, 5, 6],
        [7, 8, 9],
      ],
    ],
    output: [1, 2, 3, 6, 9, 8, 7, 4, 5],
  },
  {
    input: [
      [
        [1, 2, 3, 4],
        [5, 6, 7, 8],
        [9, 10, 11, 12],
      ],
    ],
    output: [1, 2, 3, 4, 8, 12, 11, 10, 9, 5, 6, 7],
  },
];

runTests(spiralOrder_IT, cases);
runCompare([spiralOrder_REC, spiralOrder_IT], cases);
