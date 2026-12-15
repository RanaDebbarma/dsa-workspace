import { runTests, type TestCase } from "dsa-runner";

// LeetCode 1992

// Time: O(R x C)
// Space: O(R x C)
function findFarmland(land: number[][]): number[][] {
  const ROWS = land.length;
  const COLS = land[0].length;
  const RES: number[][] = [];

  const DIR = [
    [0, -1],
    [0, 1],
    [1, 0],
    [-1, 0],
  ];

  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      // Skip empty cells or already visited farmland
      if (land[r][c] === 0) continue;

      // Mark starting cell as visited
      land[r][c] = 0;
      const [lr, lc] = dfs(r, c);
      RES.push([r, c, lr, lc]);
    }
  }

  return RES;

  function dfs(row: number, col: number): [number, number] {
    const curr: [number, number] = [row, col];
    const stack: [number, number][] = [curr];

    while (stack.length) {
      const [r, c] = stack.pop()!;

      // Update bottom-right boundary
      curr[0] = Math.max(curr[0], r);
      curr[1] = Math.max(curr[1], c);

      // Cover all land
      for (const [dr, dc] of DIR) {
        const nr = r + dr;
        const nc = c + dc;

        if (
          nr < 0 ||
          nr >= ROWS ||
          nc < 0 ||
          nc >= COLS ||
          land[nr][nc] === 0
        ) {
          continue;
        }

        // Mark visited
        land[nr][nc] = 0;
        stack.push([nr, nc]);
      }
    }

    // Return bottom-right boundary
    return curr;
  }
}

const cases: TestCase<typeof findFarmland>[] = [
  {
    input: [
      [
        [1, 0, 0],
        [0, 1, 1],
        [0, 1, 1],
      ],
    ],
    output: [
      [0, 0, 0, 0],
      [1, 1, 2, 2],
    ],
  },
  {
    input: [
      [
        [1, 1],
        [1, 1],
      ],
    ],
    output: [[0, 0, 1, 1]],
  },
  { input: [[[0]]], output: [] },
];

runTests(findFarmland, cases);
