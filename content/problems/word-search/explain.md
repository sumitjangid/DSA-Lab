# In plain words
Trace a word through adjacent cells without reusing a cell in the same path.

# Clarifying questions
- Are diagonal moves allowed? No.
- May the board be mutated? Temporarily mark visited cells and restore them.
- Is every start considered? Yes.
- Does the search stop on success? Yes.

# The insight
DFS follows each matching character; marking the current cell blocks reuse and unwinding restores the board for sibling paths.

# Complexity
Worst case explores up to 4^l paths for length l. Each recursion depth uses O(l), and board visits are O(mn) starts.
