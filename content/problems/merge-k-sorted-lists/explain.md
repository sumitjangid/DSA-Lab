# In plain words
Flatten every sorted list and sort all values once.

# Clarifying questions
- Is the answer itself a sorted flat list? Yes.
- Is a heap better for preserving stream memory? Yes.
- Can divide-and-conquer merge pairs? Yes, O(n log k).

# The insight
A heap sees only k heads and chooses the next smallest each time. Flatten-and-sort is simpler but slower for large inputs.

# Complexity
Heap merge is O(n log k) time and O(k) heap space. The runner reference uses the simple all-values sort.
