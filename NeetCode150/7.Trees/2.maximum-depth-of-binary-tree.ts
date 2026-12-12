import { runCompare, runTests, type TestCase } from "dsa-runner";
import { createBinaryTree, TreeNode } from "dsa-runner/ds/tree.js";

// LeetCode 104

// ────────────────────────────────────────────────────────────────────────────
// Recursive DFS
// Time: O(n), Space: O(h)
// (h = tree height; worst case n, best case log n)
function maxDepth_DFS(root: TreeNode | null): number {
  if (!root) return 0;
  return 1 + Math.max(maxDepth_DFS(root.left), maxDepth_DFS(root.right));
}

// ────────────────────────────────────────────────────────────────────────────
// Iterative BFS
// Time: O(n), Space: O(n)
function maxDepth_BFS(root: TreeNode | null): number {
  if (!root) return 0;

  let depth = 0;
  let head = 0;
  const queue: TreeNode[] = [root];

  while (head < queue.length) {
    const levelSize = queue.length - head;

    for (let i = 0; i < levelSize; i++) {
      const curr = queue[head];
      head++;

      curr.left && queue.push(curr.left);
      curr.right && queue.push(curr.right);
    }

    depth++;
  }

  return depth;
}

// ────────────────────────────────────────────────────────────────────────────
const cases: TestCase<typeof maxDepth_DFS>[] = [
  {
    input: [createBinaryTree([1, 2, 3, null, null, 4])],
    output: 3,
  },
  {
    input: [createBinaryTree([1, 5, 3])],
    output: 2,
  },
  {
    input: [createBinaryTree([])],
    output: 0,
  },
];

runTests(maxDepth_DFS, cases, { visualizeInput: true });
runCompare([maxDepth_DFS, maxDepth_BFS], cases);
