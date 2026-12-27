import { runTests, type TestCase } from "dsa-runner";

// LeetCode 73

// Time: O(R x C) | Space: O(1) Auxiliary space
function setZeroes(matrix: number[][]): number[][] {
  const ROWS = matrix.length;
  const COLS = matrix[0].length;

  // Preserve original first row/column states.
  const firstRowHasZero = matrix[0].some((val) => val === 0);
  const firstColHasZero = matrix.some((row) => row[0] === 0);

  // Use the first row and column as markers.
  for (let r = 1; r < ROWS; r++) {
    for (let c = 1; c < COLS; c++) {
      if (matrix[r][c] === 0) {
        matrix[r][0] = 0;
        matrix[0][c] = 0;
      }
    }
  }

  // Zero rows based on first-column markers.
  for (let r = 1; r < ROWS; r++) {
    if (matrix[r][0] === 0) {
      matrix[r].fill(0);
    }
  }

  // Zero columns based on first-row markers.
  for (let c = 1; c < COLS; c++) {
    if (matrix[0][c] === 0) {
      for (let r = 0; r < ROWS; r++) {
        matrix[r][c] = 0;
      }
    }
  }

  // Handle the first row and column separately.
  if (firstRowHasZero) matrix[0].fill(0);

  if (firstColHasZero) {
    for (let r = 0; r < ROWS; r++) {
      matrix[r][0] = 0;
    }
  }

  return matrix;
}

const cases: TestCase<typeof setZeroes>[] = [
  {
    input: [
      [
        [1, 1, 1],
        [1, 0, 1],
        [1, 1, 1],
      ],
    ],
    output: [
      [1, 0, 1],
      [0, 0, 0],
      [1, 0, 1],
    ],
  },
  {
    input: [
      [
        [0, 1, 2, 0],
        [3, 4, 5, 2],
        [1, 3, 1, 5],
      ],
    ],
    output: [
      [0, 0, 0, 0],
      [0, 4, 5, 0],
      [0, 3, 1, 0],
    ],
  },
  {
    input: [
      [
        [0, 1],
        [1, 0],
      ],
    ],
    output: [
      [0, 0],
      [0, 0],
    ],
  },
  {
    input: [
      [
        [1, 2, 3],
        [4, 0, 5],
        [6, 7, 8],
      ],
    ],
    output: [
      [1, 0, 3],
      [0, 0, 0],
      [6, 0, 8],
    ],
  },
  {
    input: [
      [
        [1, 1],
        [0, 1],
      ],
    ],
    output: [
      [0, 1],
      [0, 0],
    ],
  },
];

runTests(setZeroes, cases, { showStringInput: false });
