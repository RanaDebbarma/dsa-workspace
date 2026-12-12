import { runTests, type TestCase } from "dsa-runner";
import { createBinaryTree, TreeNode } from "dsa-runner/ds/tree.js";

// LeetCode 572

// ────────────────────────────────────────────────────────────────────────────
// Recursive DFS
// Time: O(n * m), Space: O(h)
// (n = nodes in root, m = nodes in subRoot, h = tree height)
function isSubtree(
  root: TreeNode | null,
  subRoot: TreeNode | null,
): boolean {
  if (!subRoot) return true;
  if (!root) return false;

  if (isSameTree(root, subRoot)) return true;

  return isSubtree(root.left, subRoot) || isSubtree(root.right, subRoot);

  function isSameTree(p: TreeNode | null, q: TreeNode | null): boolean {
    if (!p && !q) return true;
    if (!p || !q || p.val !== q.val) return false;

    return isSameTree(p.left, q.left) && isSameTree(p.right, q.right);
  }
}

// ────────────────────────────────────────────────────────────────────────────
// Serialization + Substring Match
// Time: O(n + m), Space: O(n + m)
// function isSubtree(
//   root: TreeNode | null,
//   subRoot: TreeNode | null,
// ): boolean {
//   const serializedRoot = serialize(root);
//   const serializedSubRoot = serialize(subRoot);

//   // Check if subRoot's string format is a substring of root's string format
//   return serializedRoot.includes(serializedSubRoot);

//   function serialize(node: TreeNode | null): string {
//     if (!node) return ",#"; // Null marker with delimiter
//     return `,${node.val}${serialize(node.left)}${serialize(node.right)}`;
//   }
// };

// ────────────────────────────────────────────────────────────────────────────
const cases: TestCase<typeof isSubtree>[] = [
  {
    input: [createBinaryTree([3, 4, 5, 1, 2]), createBinaryTree([4, 1, 2])],
    output: true,
  },
  {
    input: [
      createBinaryTree([3, 4, 5, 1, 2, null, null, null, null, 0]),
      createBinaryTree([4, 1, 2]),
    ],
    output: false,
  },
  // Edge
  {
    input: [
      createBinaryTree([1, 2, null, 3, null, 4, null]),
      createBinaryTree([3, 4]),
    ],
    output: true,
  },
];

runTests(isSubtree, cases, { visualizeInput: true });
