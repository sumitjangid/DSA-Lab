# In plain words
Invert a binary tree by swapping every node's left and right children. The root stays at the same position, but its descendants move to mirror positions. For `4`, with left `2` and right `7`, the result has left `7` and right `2`.

# Clarifying questions
- Is the tree stored in level order for input and output? The runner uses level order and `null` for missing children.
- Should we return a new tree or modify the original? This solution modifies and returns the same nodes.
- What is the expected result for a null root? Return `null`.
- Does node order inside left and right subtrees matter? Yes, both subtrees are recursively inverted too.

# Brute force
Use a queue and visit every node. At each node, swap the two child pointers and enqueue any existing children. This is valid and avoids recursion depth, but it uses a queue in a breadth-first traversal.

# The insight
The work at a node is independent: fully invert both children, then swap which child occupies left and right. Recursion expresses that postorder sequence clearly.

# Optimal solution

```ts
if (root === null) return null;
const left = invertTree(root.left);
const right = invertTree(root.right);
root.left = right;
root.right = left;
```

# Line-by-line walkthrough
The base case stops on a missing child. The left and right calls fully process subtrees before their pointers are swapped. Swapping after both calls ensures no original child is lost: each returned subtree is assigned to the opposite side.

# Dry run
For root `4`, its children `2` and `7` are inverted. Node `2` has children `1` and `3`, which become `3` and `1`. Node `7` has `6` and `9`, which become `9` and `6`. Finally root `4` has left `7` and right `2`.

# Complexity
The solution visits each of `n` nodes once, so time is O(n). Recursion stack depth is O(h), where `h` is tree height. It is O(n) in the skewed-tree worst case and O(log n) for a balanced tree.

# Refactor story
The queue form makes work breadth-first. The recursive form makes the postorder swap easier to read. It is a trade between stack depth and explicit queue memory.

# Edge cases and common mistakes
A null root must not dereference children. A one-node tree stays itself after both child swaps. A skewed tree is still processed. Do not swap children before recursively processing them unless you intentionally stop at the original pointer values.

# Follow-up questions
- **How would you do it iteratively?** Use a stack or queue holding nodes.
- **What about a large skewed tree?** Iterative traversal avoids a deep call stack.
- **Does it preserve node objects?** Yes, this solution swaps pointers on existing nodes.
