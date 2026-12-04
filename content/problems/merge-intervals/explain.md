# In plain words
Merge all intervals that overlap or touch. Sorting by start makes overlap decisions sequential.

# Clarifying questions
- Do touching endpoints merge? Yes.
- Are intervals sorted initially? No assumption should be made.
- May input be mutated? It is safer to sort a copy if preservation matters.
- Is output sorted? It should be by start position.

# The insight
After sorting, only the latest result interval can overlap the current interval. Extend its end or append it as a separate interval.

# Complexity
Sorting takes O(n log n), followed by one pass. Extra output space is O(n).
