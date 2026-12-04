# In plain words
Use candidate values repeatedly to add exactly to target. Return unique combinations, not unique selections.

# Clarifying questions
- May a candidate be reused? Yes.
- Does order inside a combination matter? No; combinations should be unique.
- Can candidates contain duplicates? Sort and de-duplicate or skip repeated starts.
- Is no solution possible? Return an empty array.

# The insight
Start at a candidate index and only move forward. This prevents permutations of the same values and allows reuse of the same index.

# Complexity
Candidate combinations are exponential in the worst case. The recursion depth is bounded by target divided by the smallest positive candidate.
