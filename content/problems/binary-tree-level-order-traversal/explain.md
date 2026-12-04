# In plain words
Return a tree’s values arranged by depth. The first inner array has the root, the second has both children, and later arrays contain the next row from left to right.

# Clarifying questions
- Should missing children appear as null? The standard answer includes only real nodes, not null placeholders.
- Should siblings stay left-to-right? Yes.
- Is an empty tree `[]` or `[[]]`? It is `[]`.
- Are node values unique? They do not need to be; only structure determines levels.

# Brute force
Recursive depth-first traversal can append each node to an array keyed by depth. It returns the correct shape, but breadth-first traversal is the direct model for level order.

# The insight
A queue or one `level` array stores every node at the current depth. Process that whole row, collect children in `next`, then replace the current row. This separates depth without timestamps or extra maps.

# Optimal solution
Use an explicit queue or level array and process each level once. The reference solution below uses a level array for clarity.

# Line-by-line walkthrough
If root is missing, return immediately. For each node in the current level, append its value and schedule real children. Append the values row and replace the level with the next row.

# Dry run
For [3,9,20,null,null,15,7], level 1 is [3], level 2 is [9,20], and level 3 is [15,7]. Missing children do not add placeholders.

# Complexity
Every node is visited once and stored once. Time is O(n). Queue or level storage is O(w) at a time, while the result also uses O(n), so extra result-inclusive space is O(n).

# Refactor story
Depth-first traversal requires passing depth explicitly and appending to existing rows. Level-by-level breadth-first traversal makes row boundaries explicit and harder to mix up.

# Edge cases and common mistakes
Do not add null for missing left or right children. Do not process levels based on node count instead of next-level construction. Do not forget the empty-root case.

# Follow-up questions
- **Why is breadth-first natural?** Each node is visited in row order.
- **Can recursion solve it?** Yes; pass depth and append to each row, yielding O(n) time.
