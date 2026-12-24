import { runTests, type TestCase } from "dsa-runner";

// LeetCode 48

// Time: O(n x n) | Space: O(1)
function rotate(matrix: number[][]): number[][] {
  const n = matrix.length;

  // transpose
  // c = r + 1 (only process upper triangle)
  for (let r = 0; r < n; r++) {
    for (let c = r + 1; c < n; c++) {
      [matrix[r][c], matrix[c][r]] = [matrix[c][r], matrix[r][c]];
    }
  }

  // flip horizontal
  // n >> 1 (only process half columns)
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n >> 1; c++) {
      [matrix[r][c], matrix[r][n - 1 - c]] = [
        matrix[r][n - 1 - c],
        matrix[r][c],
      ];
    }
  }

  return matrix;
}

const cases: TestCase<typeof rotate>[] = [
  {
    input: [
      [
        [1, 2, 3],
        [4, 5, 6],
        [7, 8, 9],
      ],
    ],
    output: [
      [7, 4, 1],
      [8, 5, 2],
      [9, 6, 3],
    ],
  },
  {
    input: [
      [
        [5, 1, 9, 11],
        [2, 4, 8, 10],
        [13, 3, 6, 7],
        [15, 14, 12, 16],
      ],
    ],
    output: [
      [15, 13, 2, 5],
      [14, 3, 4, 1],
      [12, 6, 8, 9],
      [16, 7, 10, 11],
    ],
  },
  {
    input: [
      [
        [1, 2],
        [3, 4],
      ],
    ],
    output: [
      [3, 1],
      [4, 2],
    ],
  },
  {
    input: [
      [
        [1, 2, 3],
        [4, 5, 6],
        [7, 8, 9],
      ],
    ],
    output: [
      [7, 4, 1],
      [8, 5, 2],
      [9, 6, 3],
    ],
  },
];

runTests(rotate, cases, { showStringInput: false });
