# In plain words
The lowest common ancestor is the deepest node that contains both target nodes in its subtree.

# Clarifying questions
- Are both nodes guaranteed in the tree? Yes.
- Can one node be the ancestor of the other? Yes; return the ancestor itself.
- Is the binary tree ordered? This general problem does not require BST ordering.
- Can recursion return null? Yes, meaning neither target was found in that subtree.

# The insight
A node is the answer when targets are found on opposite sides. If one target equals the node or both targets are below one side, that side’s result is sufficient.

# Complexity
Every node is visited once. Time is O(n); recursion storage is O(h).
