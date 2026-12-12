import { runTests, type TestCase } from "dsa-runner";
import { createCyclicLinkedList, ListNode } from "dsa-runner/ds/linked-list.js";

// LeetCode 141

// ────────────────────────────────────────────────────────────────────────────
// Hash Set
// Time: O(n), Space: O(n)
// function hasCycle(head: ListNode | null): boolean {
//   let curr = head;
//   const seen = new Set<ListNode>();

//   while (curr) {
//     if (seen.has(curr)) return true;
//     seen.add(curr);
//     curr = curr.next;
//   }

//   return false;
// };

// ────────────────────────────────────────────────────────────────────────────
// Floyd's Tortoise and Hare
// Time: O(n), Space: O(1)
function hasCycle(head: ListNode | null): boolean {
  let slow = head;
  let fast = head;

  while (fast && fast.next) {
    slow = slow!.next;
    fast = fast.next.next;

    if (fast === slow) return true;
  }

  return false;
}

// ────────────────────────────────────────────────────────────────────────────
const cases: TestCase<typeof hasCycle>[] = [
  {
    input: [createCyclicLinkedList([3, 2, 0, -4], 1)],
    output: true,
  },
  {
    input: [createCyclicLinkedList([1, 2], 0)],
    output: true,
  },
  {
    input: [createCyclicLinkedList([1], -1)],
    output: false,
  },
  // Edge
  {
    input: [createCyclicLinkedList([1, 2, 1], -1)],
    output: false,
  },
];

runTests(hasCycle, cases);
