# In plain words
At every position, return the product of every other value. Avoid division so zero values and prefix/suffix cases remain easy.

# Clarifying questions
- May the input contain zero? Yes.
- May division be used? It could handle some cases but is unreliable with multiple zeros, so avoid it.
- Is the answer’s same index excluded? Yes.
- Can extra result storage be used? Yes, though the standard solution optimizes result storage.

# Brute force
For each index, multiply all other values. That is O(n²).

# The insight
A result is the product of values strictly to the left times the product of values strictly to the right. Two passes fill each side without division.

# Complexity
Both passes take O(n) time. The result array takes O(n), or O(1) auxiliary when the output is not counted.

# Edge cases and common mistakes
Do not forget that prefix starts at 1 and suffix starts at 1. Do not multiply the current index into either pass.
