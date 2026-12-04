# In plain words
A sorted array was rotated at one position. Search for target and return its index, or -1 if absent.

# Clarifying questions
- Are values unique? The standard form assumes uniqueness.
- Is the array possibly not rotated? It is still a valid single sorted segment.
- Is the target index needed, not value? Yes.
- Can linear search solve it? Yes, but binary search should use the pivoted halves.

# Brute force
Scan left to right. It is O(n) and simple.

# The insight
One of the two halves around mid is guaranteed sorted. Check whether target lies in that sorted half before moving the opposite boundary.

# Complexity
O(log n) time and O(1) extra space.

# Edge cases and common mistakes
Do not apply ordinary binary search without identifying a sorted half. Include both endpoints in target range checks.
