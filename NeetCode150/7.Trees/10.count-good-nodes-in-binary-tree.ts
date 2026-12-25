import { runCompare, runTests, type TestCase } from "dsa-runner";
import { createBinaryTree, TreeNode } from "dsa-runner/ds/tree.js";

// LeetCode 1448

// DFS
// Time: O(n), Space: O(h)
// (h = tree height)
function goodNodes_1(root: TreeNode | null): number {
  let numberOfGoodNodes = 0;

  dfs(root, -Infinity);
  return numberOfGoodNodes;

  function dfs(node: TreeNode | null, maxSoFar: number) {
    if (!node) return;

    if (node.val >= maxSoFar) numberOfGoodNodes++;

    const newMax = Math.max(maxSoFar, node.val);
    dfs(node.left, newMax);
    dfs(node.right, newMax);
  }
}

function goodNodes_2(root: TreeNode | null): number {
  if (!root) return 0;

  return dfs(root, -Infinity);

  function dfs(node: TreeNode | null, maxSoFar: number): number {
    if (!node) return 0;

    const nextMax = Math.max(maxSoFar, node.val);
    const next = dfs(node.left, nextMax) + dfs(node.right, nextMax);

    if (maxSoFar <= node.val) {
      return 1 + next;
    } else return next;
  }
}

const cases: TestCase<typeof goodNodes_1>[] = [
  {
    input: [createBinaryTree([3, 1, 4, 3, null, 1, 5])],
    output: 4,
  },
  {
    input: [createBinaryTree([3, 3, null, 4, 2])],
    output: 3,
  },
  {
    input: [createBinaryTree([1])],
    output: 1,
  },
];

runTests(goodNodes_2, cases, { visualizeInput: true });
runCompare([goodNodes_1, goodNodes_2], cases);
