# In plain words
Find the longest contiguous substring that reads the same forward and backward.

# Clarifying questions
- Are odd and even-length palindromes both possible? Yes.
- Is multiple answers acceptable? Usually any longest answer is valid.
- Is a single character always palindromic? Yes.
- Can two pointers expand outward? Yes.

# The insight
Expand around each possible center. Odd length starts at one character; even length starts between two characters.

# Complexity
O(n) centers, expansion O(n), so O(n²) time and O(1) extra space.
