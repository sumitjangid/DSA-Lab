# In plain words
Generate every possible ordering of the input values.

# Clarifying questions
- Can values repeat? The standard array may be distinct; repeated values require extra deduplication.
- Is output order required? No.
- Are empty arrays valid? Return an empty list of permutations, not `[[]]`.
- Are values used once? Yes.

# The insight
Choose one unused value for each position. Backtrack after each choice to try the next branch.

# Complexity
There are n! permutations and each copy takes O(n), so time is O(n*n!). Recursion and current state use O(n).
