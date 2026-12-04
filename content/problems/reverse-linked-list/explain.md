# In plain words
Reverse Linked List changes the direction of every node link. Given `1 -> 2 -> 3 -> null`, the result is `3 -> 2 -> 1 -> null`. The values stay the same; only `next` pointers change. We should return the new head because the original head becomes the tail.

# Clarifying questions
- May we use extra memory? Yes, but an in-place solution is useful.
- Are there cycles? The normal problem provides an acyclic list.
- Is an empty list valid? Yes, and the result is `null`.
- What should change in memory? The `next` pointer of every node.

# Brute force
Collect node values in an array, then build a new list from the end. It is easy to explain, but it uses an extra array and creates a new list rather than reversing the original nodes.

# The insight
Walk through the original list while maintaining `previous`, `current`, and `next`. Before changing `current.next`, save the actual next node. Then reverse the pointer, advance `previous`, and advance `current`.

# Optimal solution

```ts
let previous: ListNode | null = null;
let current = head;
while (current !== null) {
  const next = current.next;
  current.next = previous;
  previous = current;
  current = next;
}
return previous;
```

# Line-by-line walkthrough
`previous` starts before the list. `current` starts at the head. Saving `next` prevents lost access after `current.next` is changed. Reversing the pointer makes `current` point backward. Advancing `previous` and `current` prepares the next iteration. After the loop, `previous` is the last node, now the head.

# Dry run
| step | previous | current | saved next | action |
|---|---|---|---|---|
| 1 | null | 1 | 2 | 1.next=null |
| 2 | 1 | 2 | 3 | 2.next=1 |
| 3 | 2 | 3 | null | 3.next=2 |
| end | 3 | null | — | return 3 |

# Complexity
The pointer solution is O(n) time because it visits each node once. It is O(1) extra space. The array-based form is also O(n) time but O(n) extra space.

# Refactor story
The array form separates reading values from constructing nodes, while the pointer form reverses as it walks. Pointer code is harder to read at first, but it has lower memory cost and avoids building a duplicate structure.

# Edge cases and common mistakes
An empty list returns `null`. A one-node list remains unchanged. Never reverse `current.next` before saving `next`. Never return `head` because it may become the tail.

# Follow-up questions
- **Can this be recursive?** Yes, but recursion can use O(n) call stack space.
- **How would you reverse only part of a list?** Save the boundary nodes and apply the same pointer updates inside them.
