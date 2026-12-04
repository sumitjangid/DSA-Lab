# In plain words
Slide a fixed-length window across text and compare its character counts with part.

# Clarifying questions
- Are letters lowercase? The standard problem uses lowercase English letters.
- Is order irrelevant? Yes, counts define an anagram.
- Can Counter equality handle extra zero counts? Python Counter equality ignores zero-only keys.

# The insight
Only one character enters and one leaves the window. Update counts incrementally instead of rebuilding the substring.

# Complexity
O(n) time and O(k) for character frequencies.
