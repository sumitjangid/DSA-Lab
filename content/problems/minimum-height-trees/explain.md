# In plain words
Remove the outside leaves in rounds. The nodes left after peeling are the one or two graph centers that produce minimum-height rooted trees.

# Clarifying questions
- Can an answer contain two centers? Yes, in a path with even diameter.
- Does the input remain an unrooted tree? Yes.
- Is n=1 special? It has only root 0.

# The insight
Leaves cannot be optimal centers. Removing all current leaves simultaneously preserves symmetry and advances toward the center.

# Complexity
Every edge and node is peeled once: O(n) time and O(n) graph storage.
