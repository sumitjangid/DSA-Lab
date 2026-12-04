# In plain words
Each digit maps to a set of letters. Build combinations by choosing one letter for every digit.

# Clarifying questions
- Is 1 or 0 mapped to letters? The standard map omits them.
- Is empty input `[]` or `[""]`? It is `[]`.
- Is output order flexible? It is commonly lexical traversal order.

# The insight
Backtracking appends letters from the current digit and advances once per depth.

# Complexity
The number of combinations is up to 4^n, and each copied string takes O(n), so O(4^n*n).
