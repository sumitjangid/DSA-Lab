# In plain words
In a binary search tree, each node divides the values into a smaller left region and a larger right region. The lowest common ancestor of two nodes is the first node that lies on both paths from the root. For example, if one target is in the left subtree of `6` and the other is in its right subtree, `6` is where their paths split.

# Clarifying questions
- Is this specifically a binary search tree? Yes; ordering is the key optimization.
- Are both target values present? The usual input guarantees this; the runner resolves target values to nodes in the tree.
- Can one target be an ancestor of the other? Yes; that target can be the answer.
- Should the result be a node or its value? The function returns a node; the runner displays its value.

# Brute force
Search the tree from the root to each target, recording both root-to-node paths. The last node common to both paths is the answer. This visits up to O(n) nodes and stores O(h) path entries for each target, where `h` is tree height.

# The insight
Compare both target values with the current node. If both are smaller, their paths must continue left; if both are larger, they must continue right. Otherwise the current node is between the target values, equals one of them, or has one target on each side. In each case it is their first shared split and therefore the lowest common ancestor.

# Optimal solution
Walk down the BST iteratively. No path arrays are needed, and no subtree outside the one shared direction needs inspection.

```ts
let node = root;
while (node !== null) {
  if (p.val < node.val && q.val < node.val) node = node.left;
  else if (p.val > node.val && q.val > node.val) node = node.right;
  else return node;
}
return null;
```

# Line-by-line walkthrough
If the root or either target is missing, return `null` defensively. Start at the root. When both values are lower, move to the left child; when both are higher, move right. When neither condition holds, their search paths have separated or the current node is one of the targets, so return it immediately. Reaching a missing child means the input did not satisfy the expected presence guarantee.

# Dry run
For tree root `10` with targets `4` and `19`, one target is lower and the other higher, so the split occurs at `10`, which is returned. For targets `5` and `8`, both are greater than `4`, so move right; at `7`, one is smaller and one larger, so return `7`.

# Complexity
The algorithm follows at most one root-to-leaf path, taking O(h) time and O(1) extra space. In a balanced tree, `h` is O(log n); in a skewed tree, it can be O(n). The path-based brute-force approach can inspect the tree twice and stores O(h) path data.

# Refactor story
The path version directly mirrors the definition and works for a general binary tree. The optimized version uses the BST ordering to replace full searches with directional comparisons. The trade-off is that it is not valid for an arbitrary binary tree.

# Edge cases and common mistakes
If one target is the current node, it is already an ancestor and should be returned. Do not move left merely because one value is smaller; both must be smaller. The comparison logic relies on unique values and the BST invariant. A malformed tree or absent target can lead to `null`.

# Follow-up questions
- **What if this were a general binary tree?** Recursively search both children and combine their results.
- **Can parent pointers help?** Yes; mark ancestors of one node, then walk the other node upward.
- **How does a skewed tree affect runtime?** Its height is linear, so this traversal is O(n).
