# In plain words
The depth of a tree is the number of nodes on its longest root-to-leaf path. An empty tree has depth zero; a single node has depth one. If a node has two branches, its deepest path goes through whichever child has greater depth.

# Clarifying questions
- Is depth counted in nodes or edges? Nodes; this makes a leaf's depth one and determines the recursive height formula.
- What does an empty tree return? Zero; this is the base case that lets a leaf compute depth one.
- Do both branches need to be traversed? Yes; either side may contain the deepest path, so both heights are needed.
- Can the tree be very skewed? Yes; recursion depth can then grow with the node count and affect stack usage.

# Brute force
List every root-to-leaf path and keep the longest one. This can store many paths, even though only their maximum length is needed. A simpler recursive height calculation directly combines the child answers.

# The insight
Depth has an optimal substructure: the depth at a node is one plus the larger depth of its children. The empty child is the base case with depth zero. This recurrence naturally maps to a postorder traversal.

# Optimal solution
Return zero for no node. Otherwise recursively compute both child depths and add one to their maximum.

```ts
if (root === null) return 0;
return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
```

# Line-by-line walkthrough
The null check prevents dereferencing a missing child and defines the base depth. The recursive calls obtain the deepest path from each child. `Math.max` selects the branch that can extend the overall path, and the extra one counts the current node.

# Dry run
For `[12,5,20,2,8,16,25,1]`, the path `12 → 5 → 2 → 1` has four nodes, while the path through `20` has three. The maximum is four.

# Complexity
Each node is visited once, giving O(n) time. The recursive call stack uses O(h) space, where `h` is the maximum depth; this is O(log n) for a balanced tree and O(n) for a skewed tree. A breadth-first level traversal also takes O(n) time and can use O(w) queue space, where `w` is maximum width.

# Refactor story
Enumerating complete paths holds information that the output does not need. The recursive formula keeps only each child's maximum depth. An iterative level-order traversal can be preferable when recursion depth is a concern.

# Edge cases and common mistakes
Return zero for null and one for a leaf. Count nodes, not edges. Do not return only the left or right depth; the deeper side may change at each node. A very deep tree can exceed the language's recursion limit.

# Follow-up questions
- **How would breadth-first search compute it?** Count how many complete levels are removed from a queue.
- **What is the minimum depth?** Find the nearest leaf, taking care not to treat a missing child as a leaf.
- **Can a cached height speed repeated queries?** Yes, if the tree is immutable and cached values are kept consistent.
