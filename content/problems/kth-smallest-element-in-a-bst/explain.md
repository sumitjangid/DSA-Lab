# In plain words
In a BST, inorder traversal lists values from smallest to largest. Visit nodes in that order and stop after k visits.

# Clarifying questions
- Is k 1-based or 0-based? It is 1-based.
- Does inorder work because of BST ordering? Yes.
- Can pruning stop traversal early? Yes.

# The insight
The kth inorder node is the kth smallest. No sorting or full array copy is required.

# Complexity
O(h+k) time and O(h) recursion stack in a balanced or unbalanced traversal.
