# In plain words
The diameter is the largest number of edges on a path between any two nodes. That path does not have to pass through the root. In a tree with a long left branch and a long right branch, a path through their shared parent may be the longest; in another shape, the best path can sit entirely inside one subtree.

# Clarifying questions
- Is the answer measured in edges or nodes? Edges; this makes a one-node tree's diameter zero and sets the height base case.
- Must the path pass through the root? No; it can be inside one subtree, so every node must be considered as a possible split.
- Is the tree empty or a single node? Both produce zero edges, which defines the recursive base cases.
- Can a node's height help calculate the diameter? Yes; left and right heights give the longest path through that node.

# Brute force
For every node, compute its left and right subtree heights and consider their sum. Then recursively repeat the process for each child. This is correct, but the same descendants may be revisited for many ancestors. A skewed tree can make the repeated work quadratic.

# The insight
Compute each subtree height once in postorder. While returning that height to the parent, update a shared maximum with `leftHeight + rightHeight`. A path through the current node has exactly those two branches; a path not through it will be considered lower in one subtree.

# Optimal solution
The helper returns height in nodes, while the diameter stores edges. An empty child has height zero, so a leaf contributes a through-path of zero.

```ts
let diameter = 0;
function height(node: TreeNode | null): number {
  if (node === null) return 0;
  const left = height(node.left);
  const right = height(node.right);
  diameter = Math.max(diameter, left + right);
  return Math.max(left, right) + 1;
}
height(root);
return diameter;
```

# Line-by-line walkthrough
Initialize the best path to zero. For each node, recursively get the left and right heights. Their sum is a candidate number of edges passing through this node, so update the maximum. Return one plus the larger height because the parent adds its own edge when using this subtree. After processing the root, return the recorded best path.

# Dry run
For root `12` with a left chain reaching `3` and a right chain reaching `24`, the root's left and right heights are `2` and `2`; their sum gives four edges. A node below the root may offer a smaller path, but the shared maximum retains four.

# Complexity
Every node is visited once, so time is O(n). Recursive call depth is O(h), where `h` is tree height; this is O(log n) for balanced trees and O(n) for a skewed tree. The brute approach may recompute heights and take O(n²).

# Refactor story
The brute formulation naturally asks for heights repeatedly. Returning height from the recursive helper while recording the best path removes those repeated traversals. The helper has two roles, so the shared diameter state should remain small and clearly scoped.

# Edge cases and common mistakes
The diameter counts edges, not nodes. A leaf contributes zero. Do not assume the longest route crosses the root; process both children recursively. Do not return height as the final answer. A null child contributes zero height.

# Follow-up questions
- **What if the answer should count nodes?** A path through a node would use `left + right + 1`.
- **Can this be iterative?** Use postorder traversal and retain each node's computed height.
- **What if the tree is extremely skewed?** An iterative traversal avoids recursion-stack limits.
