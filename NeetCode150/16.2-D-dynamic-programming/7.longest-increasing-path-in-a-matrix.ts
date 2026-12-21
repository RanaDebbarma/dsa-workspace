import { runCompare, runTests, type TestCase } from "dsa-runner";

// LeetCode 329

// ────────────────────────────────────────────────────────────────────────────
// Brute-Force
// Time: 	O(N²), Space: O(N)
// N = ROW x COL
function longestIncreasingPath_BF(matrix: number[][]): number {
  const ROWS = matrix.length;
  const COLS = matrix[0].length;
  const DIR = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ];

  let longestPath = 0;

  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      longestPath = Math.max(longestPath, dfs(r, c));
    }
  }

  return longestPath;

  function dfs(r: number, c: number): number {
    let maxPath = 1;

    for (const [dr, dc] of DIR) {
      const nr = r + dr;
      const nc = c + dc;

      if (
        nr < 0 ||
        nr >= ROWS ||
        nc < 0 ||
        nc >= COLS ||
        matrix[nr][nc] <= matrix[r][c]
      ) {
        continue;
      }

      maxPath = Math.max(maxPath, 1 + dfs(nr, nc));
    }

    return maxPath;
  }
}

// ────────────────────────────────────────────────────────────────────────────
// Top-Down-Memoization
// Time: 	O(N), Space: O(N)
// N = ROW x COL
function longestIncreasingPath_TDM(matrix: number[][]): number {
  const ROWS = matrix.length;
  const COLS = matrix[0].length;
  const DIR = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ];

  const memo = Array.from({ length: ROWS }, () => Array(COLS));

  let longestPath = 0;

  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      longestPath = Math.max(longestPath, dfs(r, c));
    }
  }

  return longestPath;

  function dfs(r: number, c: number): number {
    if (memo[r][c] !== undefined) return memo[r][c];

    let maxPath = 1;

    for (const [dr, dc] of DIR) {
      const nr = r + dr;
      const nc = c + dc;

      if (
        nr < 0 ||
        nr >= ROWS ||
        nc < 0 ||
        nc >= COLS ||
        matrix[nr][nc] <= matrix[r][c]
      ) {
        continue;
      }

      maxPath = Math.max(maxPath, 1 + dfs(nr, nc));
    }

    return (memo[r][c] = maxPath);
  }
}

// ────────────────────────────────────────────────────────────────────────────
// Optimal
function longestIncreasingPath_OPT(matrix: number[][]): number {
  return 0;
}

// ────────────────────────────────────────────────────────────────────────────
const cases: TestCase<typeof longestIncreasingPath_OPT>[] = [
  {
    input: [
      [
        [9, 9, 4],
        [6, 6, 8],
        [2, 1, 1],
      ],
    ],
    output: 4,
  },
  {
    input: [
      [
        [3, 4, 5],
        [3, 2, 6],
        [2, 2, 1],
      ],
    ],
    output: 4,
  },
  { input: [[[1]]], output: 1 },
  {
    input: [
      [
        [5, 5, 3],
        [2, 3, 6],
        [1, 1, 1],
      ],
    ],
    output: 4,
  },
  {
    input: [
      [
        [1, 2, 3],
        [2, 1, 4],
        [7, 6, 5],
      ],
    ],
    output: 7,
  },
];

runTests(longestIncreasingPath_BF, cases, { showStringInput: false });
runCompare([longestIncreasingPath_BF, longestIncreasingPath_TDM], cases);
