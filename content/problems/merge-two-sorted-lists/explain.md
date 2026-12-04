# In plain words
Two already-sorted linked lists need to become one sorted list. We do not need to sort all their values again: at any moment, the smallest remaining value must be at one of the two current heads. For example, merging `[1, 4, 7]` and `[2, 3, 8]` can be done by repeatedly selecting the smaller front node, giving `[1, 2, 3, 4, 7, 8]`. The nodes can be relinked instead of copied.

# Clarifying questions
- Are both input lists sorted in ascending order? Yes; the merge relies on that guarantee.
- Should the returned list contain new nodes? No. Reusing the provided nodes avoids extra list storage.
- What if either list is empty? The other list is already the complete answer.
- How should equal values be ordered? Either order is valid; choosing from the first list on ties is stable.

# Brute force
Read both lists into an array, sort the array, and build a new list from it. This is straightforward, but it discards the ordering work already done and allocates both an array and new nodes. Sorting `m+n` values takes O((m+n) log(m+n)) time.

# The insight
Only compare the two unmerged heads. Once the smaller one is attached to the result, advance that list; every unvisited value in it is at least as large as the value just chosen. A sentinel node gives the result a stable starting point, so the first selected node needs no special case.

# Optimal solution
The TypeScript and Python solutions maintain a `tail` at the output end. Each iteration attaches exactly one existing node. When one input ends, the remainder of the other list is already sorted and can be linked in one step.

```ts
const sentinel = new ListNode();
let tail = sentinel;
while (list1 !== null && list2 !== null) {
  if (list1.val <= list2.val) {
    tail.next = list1;
    list1 = list1.next;
  } else {
    tail.next = list2;
    list2 = list2.next;
  }
  tail = tail.next;
}
tail.next = list1 ?? list2;
return sentinel.next;
```

# Line-by-line walkthrough
Create a sentinel and point `tail` at it. While both lists have nodes, compare their values, attach the smaller node, and move that input pointer forward. Then advance `tail` to the node just attached. When the loop ends, at least one list is exhausted; linking the surviving suffix finishes the output. Return `sentinel.next` to skip the helper node.

# Dry run
For `[1, 4]` and `[2, 3]`, compare `1` and `2`, attach `1`; compare `4` and `2`, attach `2`; compare `4` and `3`, attach `3`. The second list ends, so attach the remaining `[4]`. The result is `[1, 2, 3, 4]`.

# Complexity
Every node is selected or included in the final suffix once, so time is O(m+n). The algorithm changes links in place and uses a fixed number of pointers, for O(1) extra space. The brute approach uses O(m+n) storage plus the sorting cost.

# Refactor story
The array approach is easy to explain but ignores the input invariant. The pointer approach turns that invariant into a local decision and reuses nodes. The trade-off is that inputs are mutated; callers needing the original lists must copy them first.

# Edge cases and common mistakes
Empty inputs and equal-valued nodes should work. Advance the pointer belonging to the node you attach, not the other list. Advance `tail` after every attachment. Do not lose the unselected suffix when the loop finishes. If inputs share nodes, this simple merge assumes they are disjoint.

# Follow-up questions
- **Can the merge be recursive?** Yes; choose the smaller head and merge its suffix recursively, at the cost of O(m+n) call-stack space.
- **How would you merge k lists?** Repeated pairwise merging or a min-heap can keep the next candidate small.
- **Is this stable?** Yes, choosing from list one on ties preserves that list's order.
