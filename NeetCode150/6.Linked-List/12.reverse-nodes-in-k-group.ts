import { runCompare, runTests, type TestCase } from "dsa-runner";
import { createLinkedList, ListNode } from "dsa-runner/ds/linked-list.js";

// LeetCode 25

// ────────────────────────────────────────────────────────────────────────────
// Recursive
// Time: O(N) | Space: O(N / k)
function reverseKGroup_REC(head: ListNode | null, k: number): ListNode | null {
  if (!head) return null;

  let node: ListNode | null = head;
  for (let i = 0; i < k; i++) {
    if (!node) return head;
    node = node.next;
  }

  let prev = null;
  let curr = head;

  for (let i = 0; i < k; i++) {
    const next = curr.next!;
    curr.next = prev;
    prev = curr;
    curr = next;
  }

  head.next = reverseKGroup_REC(curr, k);

  return prev;
}

// ────────────────────────────────────────────────────────────────────────────
// Iterative
// Time: O(n) | Space: O(1)
function reverseKGroups_ITR(head: ListNode | null, k: number): ListNode | null {
  const dummy = new ListNode(0, head);
  let groupPrev = dummy;

  while (true) {
    // Verify that a complete group exists.
    let kth: ListNode | null = groupPrev;

    for (let i = 0; i < k; i++) {
      kth = kth.next;
      if (!kth) return dummy.next;
    }

    const groupNext = kth.next;

    // Reverse exactly k nodes.
    let prev: ListNode | null = groupNext;
    let curr: ListNode | null = groupPrev.next;

    for (let i = 0; i < k; i++) {
      const next = curr!.next;
      curr!.next = prev;
      prev = curr;
      curr = next;
    }

    // Reconnect the reversed group.
    const oldHead = groupPrev.next!;
    groupPrev.next = kth;
    groupPrev = oldHead;
  }
}

// ────────────────────────────────────────────────────────────────────────────
const cases: TestCase<typeof reverseKGroups_ITR>[] = [
  {
    input: [createLinkedList([1, 2, 3, 4, 5, 6]), 3],
    output: createLinkedList([3, 2, 1, 6, 5, 4]),
  },
  {
    input: [createLinkedList([1, 2, 3, 4, 5]), 3],
    output: createLinkedList([3, 2, 1, 4, 5]),
  },
  {
    input: [createLinkedList([1, 2, 3, 4, 5]), 2],
    output: createLinkedList([2, 1, 4, 3, 5]),
  },
];

runTests(reverseKGroups_ITR, cases);
runCompare([reverseKGroup_REC, reverseKGroups_ITR], cases);
