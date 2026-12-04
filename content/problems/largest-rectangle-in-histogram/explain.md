# In plain words
Use a monotonic stack of increasing bar indexes. When a smaller bar arrives, pop bars and compute the largest rectangle that each can support.

# Clarifying questions
- Why append zero at the end? It forces every pending bar to calculate its rectangle.
- Is stack order index-based? Yes.
- Can width extend left? The remaining stack top stores the nearest lower left boundary.

# The insight
A popped bar is complete once a smaller right boundary appears. Its left boundary is the next lower index on the stack.

# Complexity
Each index enters and leaves the stack once: O(n) time and O(n) stack space.
