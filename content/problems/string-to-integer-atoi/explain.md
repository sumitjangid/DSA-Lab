# In plain words
Ignore leading spaces, read an optional sign, convert consecutive digits, and stop on the first non-digit. Clamp to signed 32-bit limits.

# Clarifying questions
- Are leading zeros allowed? Yes.
- Does overflow stop parsing? It should clamp immediately and no later digits change the result.
- Are signs after digits valid? No, parsing ends before that text.
- Which overflow limits apply? `-2147483648` and `2147483647`.

# The insight
Accumulate digits incrementally and compare against the limit before overflow occurs.

# Complexity
The string is visited once, O(n) time, with O(1) space.
