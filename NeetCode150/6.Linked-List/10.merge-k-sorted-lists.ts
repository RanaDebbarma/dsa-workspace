import { runTests, type TestCase } from "dsa-runner";
import { createLinkedList, ListNode } from "dsa-runner/ds/linked-list.js";

// LeetCode 23

// Divide and Conquer
// Time: O(N log k), Space: O(1)
// (N = total nodes, k = number of lists)
function mergeKLists(
  lists: Array<ListNode | null>,
): ListNode | null {
  let interval = 1;

  while (interval < lists.length) {
    for (let i = 0; i + interval < lists.length; i += interval * 2) {
      lists[i] = mergeTwoLists(lists[i], lists[i + interval]);
    }

    interval *= 2;
  }

  return lists[0] ?? null;

  function mergeTwoLists(
    list1: ListNode | null,
    list2: ListNode | null,
  ): ListNode | null {
    const dummy = new ListNode();
    let curr = dummy;

    while (list1 && list2) {
      if (list1.val <= list2.val) {
        curr.next = list1;
        list1 = list1.next;
      } else {
        curr.next = list2;
        list2 = list2.next;
      }
      curr = curr.next;
    }

    curr.next = list1 ?? list2;

    return dummy.next;
  }
}

const cases: TestCase<typeof mergeKLists>[] = [
  {
    input: [
      [
        createLinkedList([1, 2, 4]),
        createLinkedList([1, 3, 5]),
        createLinkedList([3, 6]),
      ],
    ],
    output: createLinkedList([1, 1, 2, 3, 3, 4, 5, 6]),
  },
  {
    input: [[]],
    output: createLinkedList([]),
  },
  {
    input: [[createLinkedList([])]],
    output: createLinkedList([]),
  },
];

runTests(mergeKLists, cases);
