# In plain words
A valid binary search tree keeps every left descendant below the node and every right descendant above it. Checking only adjacent parent-child links is insufficient.

# Clarifying questions
- Are duplicates allowed? No, every value must be strictly greater on the right and lower on the left.
- Do bounds include the current node? No; values must stay strictly between inherited bounds.
- Is an empty tree valid? Yes.
- Can in-order traversal validate it? Yes, sorted ascending values prove a valid structure.

# Brute force
Find minimum and maximum values for every subtree independently, then compare. It repeatedly traverses subtrees and is slower than carrying bounds.

# The insight
Each node inherits an allowed numeric interval. A left child narrows the upper bound, while a right child narrows the lower bound.

# Complexity
Every node is visited once. Time is O(n); recursive stack and result work use O(h) or O(n) in the worst case.
