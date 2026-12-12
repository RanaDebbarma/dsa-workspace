# dsa-workspace

Personal TypeScript practice workspace for LeetCode, NeetCode 150, and interview problems — powered by [Bun](https://bun.sh/) and [`dsa-runner`](https://github.com/RanaDebbarma/dsa-runner).

---

## Setup

```bash
bun install
```

---

## Usage

### Run a problem file

```bash
bun "<path-to-file>"

# Examples
bun "NeetCode150/1.Array-&-Hashing/1.contains-duplicate.ts"
bun "NeetCode150/7.Trees/1.invert-binary-tree.ts"
bun "NeetCode150/10.Heap-Priority-Queue/1.kth-largest-element-in-a-stream.ts"
```

### Scaffold & populate problems

Powered by the `dsa` CLI from `dsa-runner`:

| Command | Purpose |
| :--- | :--- |
| `bun new [file]` | Scaffold a new problem file (auto-fills clipboard test cases if present) |
| `bun template [file]` | Write or replace a boilerplate template in an existing file |
| `bun populate [file]` | Append parsed clipboard test cases into an existing file |

Pass `--no-clipboard` (or `--default`) to `new` or `template` to skip clipboard parsing.

---

## Workspace Structure

```text
├── NeetCode150/   # NeetCode 150 solutions by topic
├── LeetCode/      # Additional LeetCode problems
├── interview/     # Interview prep problems
└── playground/    # Scratchpad (gitignored)
```

---

## Imports

All test runners, data structures, and generators come from `dsa-runner`:

```typescript
import { runTests, runClassTests, runCompare } from "dsa-runner";
import { TreeNode, createBinaryTree } from "dsa-runner/ds/tree.js";
import { ListNode, createLinkedList, createCyclicLinkedList } from "dsa-runner/ds/linked-list.js";
import { GraphNode, createGraph } from "dsa-runner/ds/graph.js";
import { MinPriorityQueue, MaxPriorityQueue, PriorityQueue } from "dsa-runner/ds/heap.js";
import { stressCase, stressCases } from "dsa-runner/utils/gen.js";
```

See the [`dsa-runner` repository](https://github.com/RanaDebbarma/dsa-runner) for full documentation on test options, comparators, and ASCII visualizers.
