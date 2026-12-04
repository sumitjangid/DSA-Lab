# In plain words
A binary tree is height-balanced when every node has left and right subtrees whose heights differ by at most one. This condition must hold throughout the tree, not just at its root. A root can have two similarly sized branches while one deeper branch is unbalanced.

# Clarifying questions
- Does the condition apply to every node? Yes, every subtree must satisfy it.
- How is height counted? The runner treats an empty tree as height zero and a leaf as height one.
- Is an empty tree balanced? Yes.
- Can we stop after finding an unbalanced subtree? Yes; no higher ancestor can make it balanced again.

# Brute force
At every node, separately compute the height of its left and right subtrees, compare them, and then recursively check both children. This repeats height calculations: a node near the root walks over descendants that are measured again lower down. In a skewed tree this can take O(n²) time.

# The insight
Compute height bottom-up while carrying failure information upward. If either child is already unbalanced, return a sentinel such as `-1`. Otherwise return the real height, unless the two child heights differ by more than one. This lets each node be processed once.

# Optimal solution
The helper returns either a nonnegative height or `-1` for imbalance. The public function checks whether the root helper returned the sentinel.

```ts
function height(node: TreeNode | null): number {
  if (node === null) return 0;
  const left = height(node.left);
  if (left === -1) return -1;
  const right = height(node.right);
  if (right === -1 || Math.abs(left - right) > 1) return -1;
  return Math.max(left, right) + 1;
}
return height(root) !== -1;
```

# Line-by-line walkthrough
An empty child has height zero. Recursively get the left height; if it is the sentinel, propagate it immediately. Do the same for the right side. If the difference exceeds one, mark this node unbalanced. Otherwise return one plus the larger child height. The root is balanced precisely when its helper result is not `-1`.

# Dry run
For a root with child heights `2` and `1`, the difference is `1`, so its height is `3`. For a node with heights `3` and `1`, the difference is `2`, so it returns `-1`. Its parent propagates that failure without further useful height work.

# Complexity
Each node is visited at most once, so time is O(n). The recursion stack uses O(h) space, where `h` is tree height; this is O(log n) for balanced trees and O(n) for a skewed tree. The brute repeated-height method can take O(n²).

# Refactor story
The brute version separates balance checking and height calculation, which is easy to understand but duplicates work. The bottom-up helper combines both results into one traversal. A sentinel is compact, though a named result type could be clearer in a larger API.

# Edge cases and common mistakes
Check balance at every node, not only the root. Propagate a failed child immediately. Use an empty height of zero consistently. A difference of exactly one is permitted. Avoid computing full subtree heights again at each parent.

# Follow-up questions
- **Can we do this iteratively?** Yes, use postorder traversal and store heights by node.
- **What if the allowed difference were configurable?** Compare against that limit instead of `1`.
- **Why use a sentinel?** It combines height and validity without allocating a result object at every node.
