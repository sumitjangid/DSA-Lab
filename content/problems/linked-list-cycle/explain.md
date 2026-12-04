# In plain words
Determine whether following `next` links eventually reaches a node already seen. A normal list ends at `null`; a cyclic list loops back to an earlier node. For example, links `A → B → C → B` never end, so the list contains a cycle.

# Clarifying questions
- Can the list be empty? Yes; an empty list has no cycle.
- Can the cycle begin at the head? Yes, including a one-node self-loop.
- May we change the links? No change is needed.
- Is extra memory allowed? A set works, but the optimal method uses constant extra space.

# Brute force
Walk through the nodes while storing each node identity in a set. If the next node is already present, a cycle exists. If traversal reaches `null`, it does not. This takes O(n) time and O(n) memory.

# The insight
Use two references that advance at different speeds. In an acyclic list, the faster reference reaches the end. In a cycle, the fast reference gains one node per round on the slow reference; because the cycle has finite length, it eventually catches up. Compare node identity, not node values.

# Optimal solution
The slow pointer moves one link and the fast pointer moves two. The loop condition checks both the fast node and its next link before advancing, preventing a null dereference.

```ts
let slow = head;
let fast = head;
while (fast !== null && fast.next !== null) {
  slow = slow!.next;
  fast = fast.next.next;
  if (slow === fast) return true;
}
return false;
```

# Line-by-line walkthrough
Initialize both references at the head. While the fast pointer can advance twice, move slow once and fast twice. If they refer to the same node, the fast pointer has lapped the slow pointer inside a cycle. If fast reaches the end, the list is acyclic. The Python version uses `is` for the same identity comparison.

# Dry run
For `A → B → C → B`, both start at `A`. After one round slow is `B` and fast is `C`. Next slow is `C`; fast follows `C → B → C`, so both point to `C` and the function returns true. In `A → B → null`, fast reaches null and the loop stops.

# Complexity
Each pointer advances at most a constant multiple of the number of distinct nodes before either termination or collision, so time is O(n). Only two references are stored, giving O(1) auxiliary space. The set-based method also takes O(n) time but uses O(n) space.

# Refactor story
The visited-set version is direct and useful when the first repeated node is needed. Floyd's two-speed traversal removes the set by using relative motion. It detects existence, but does not directly return the cycle entry.

# Edge cases and common mistakes
Check `fast.next` before reading `fast.next.next`. Compare object identity rather than values; distinct nodes can hold equal values. A self-loop should be detected after one iteration. Do not move both pointers at the same speed.

# Follow-up questions
- **How can you find the cycle entry?** After collision, reset one pointer to the head and advance both one step at a time; their next meeting is the entry.
- **Can we measure cycle length?** Keep one pointer fixed at collision and count steps until the other returns.
- **What if links are read-only?** This algorithm only reads them.
