# In plain words
Visible values are the rightmost real node in each tree level.

# Clarifying questions
- Is the rightmost missing child considered visible? No, skip missing nodes.
- Can a depth-first traversal solve it? Yes, visit right children first and keep the first node per depth.
- Is level order natural? Yes.
- Is an empty tree `[]`? Yes.

# The insight
Process each level and append only its last node.

# Complexity
O(n) time and O(w) queue storage where w is maximum level width.
