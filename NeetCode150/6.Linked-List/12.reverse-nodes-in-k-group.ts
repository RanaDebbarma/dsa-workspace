import { runCompare, runTests, type TestCase } from "dsa-runner";
import { createLinkedList, ListNode } from "dsa-runner/ds/linked-list.js";

// LeetCode 25

// ────────────────────────────────────────────────────────────────────────────
// Iterative
// Time: O(n) | Space: O(1)
// function reverseKGroup(head: ListNode | null, k: number): ListNode | null {
//   if (!head || k === 1) return head;

//   const dummy = new ListNode(0, head);
//   let groupPrev: ListNode = dummy;

//   while (true) {
//     // Find the kth node in the current group.
//     let kth: ListNode | null = groupPrev;

//     for (let i = 0; i < k; i++) {
//       kth = kth.next;
//       if (!kth) return dummy.next;
//     }

//     const groupNext = kth.next;

//     // Reverse the current group.
//     let prev = groupNext;
//     let curr = groupPrev.next;

//     while (curr !== groupNext) {
//       const next = curr!.next;
//       curr!.next = prev;
//       prev = curr;
//       curr = next;
//     }

//     // Connect the previous group to the reversed group.
//     const oldGroupHead = groupPrev.next!;
//     groupPrev.next = kth;

//     // Old head is now the tail.
//     groupPrev = oldGroupHead;
//   }
// }

// ────────────────────────────────────────────────────────────────────────────
// Recursive
// Time: O(N) | Space: O(N / k)
function reverseKGroup_REC(head: ListNode | null, k: number): ListNode | null {
  if (!head || k <= 1) return head;

  return reverse(head);

  function reverse(node: ListNode | null): ListNode | null {
    if (!node) return node;

    // Verify k nodes exists.
    let kth: ListNode | null = node;

    for (let count = 1; count < k; count++) {
      kth = kth.next;
      if (!kth) return node;
    }

    // Reverse exactly k nodes.
    let prev: ListNode | null = null;
    let curr: ListNode | null = node;

    for (let i = 0; i < k; i++) {
      const next: ListNode | null = curr!.next;
      curr!.next = prev;
      prev = curr;
      curr = next;
    }

    // Reconnect the reversed group to the remaining list.
    node.next = reverse(curr);
    return prev;
  }
}

// ────────────────────────────────────────────────────────────────────────────
// Iterative
// Time: O(n) | Space: O(1)
function reverseKGroups_ITR(head: ListNode | null, k: number): ListNode | null {
  if (!head || k <= 1) return head;

  const dummy = new ListNode(0, head);
  let prevGroupTail: ListNode = dummy;

  while (true) {
    // 1. Find the kth node from prevGroupTail
    let kth: ListNode | null = prevGroupTail;
    for (let i = 0; i < k && kth; i++) {
      kth = kth.next;
    }
    if (!kth) break; // Fewer than k nodes left

    const nextGroupHead: ListNode | null = kth.next;

    // 2. Reverse this k-node group in place
    let prev: ListNode | null = nextGroupHead;
    let curr: ListNode | null = prevGroupTail.next;
    while (curr !== nextGroupHead) {
      const next = curr!.next;
      curr!.next = prev;
      prev = curr;
      curr = next;
    }

    // 3. Re-link previous group -> new head, and advance prevGroupTail
    const newGroupTail = prevGroupTail.next!;
    prevGroupTail.next = kth;
    prevGroupTail = newGroupTail;
  }

  return dummy.next;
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
