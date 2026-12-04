# In plain words
Preorder gives each root before its children. Inorder gives every left subtree, root, and right subtree. Combine them to reconstruct node structure.

# Clarifying questions
- Are values unique? The hash-map approach assumes unique values.
- Can either traversal be empty? Empty traversals represent an empty tree.
- Is root always the next preorder value? Yes.
- Can inorder index divide left/right subtrees? Yes.

# The insight
A preorder cursor identifies the next root. The inorder index locates the root and determines the exact left and right bounds.

# Complexity
O(n) time with a value-to-index map and O(n) recursion/result storage.
