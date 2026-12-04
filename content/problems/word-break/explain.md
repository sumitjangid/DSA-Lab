# In plain words
Determine whether a string can be split into words from the dictionary. Reuse is allowed only when the same string segment is matched; words may be reused.

# Clarifying questions
- May dictionary words repeat? Yes.
- Is empty string breakable? It is usually true because no remaining characters need splitting.
- Does the dictionary need to cover every character? Yes, with no uncovered gaps.
- Are splits required in only one order? Dynamic programming considers all prefix splits.

# The insight
A prefix of length end is breakable if any earlier breakable prefix start is followed by a dictionary word.

# Complexity
With string length n and m words, subset checks cost O(n²*m in a naive implementation). A set lookup and slicing can be bounded by O(n²) for a simple implementation, with O(n) DP space.
