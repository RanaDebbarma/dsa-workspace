import { runTests, type TestCase } from "dsa-runner";
import { createCyclicLinkedList, ListNode } from "dsa-runner/ds/linked-list.js";

// o(n) time and o(n) space
// const solve = function hasCycle(head: ListNode | null): boolean {
//   let curr = head;
//   const seen = new Set<ListNode>();

//   while (curr) {
//     if (seen.has(curr)) return true;
//     seen.add(curr);
//     curr = curr.next;
//   }

//   return false;
// };

// LeetCode 141
// Time: O(n), Space: O(1) (Floyd's Tortoise and Hare algorithm)
const solve = function hasCycle(head: ListNode | null): boolean {
  let slow = head;
  let fast = head;

  while (fast && fast.next) {
    slow = slow!.next;
    fast = fast.next.next;

    if (fast === slow) return true;
  }

  return false;
};

const cases: TestCase<typeof solve>[] = [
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

runTests(solve, cases);
