# In plain words
A stack works normally, but getMin returns the smallest currently stored value in constant time.

# Clarifying questions
- Can duplicate minima occur? Yes, and both stacks must receive a duplicate on push.
- Do push/pop/top/getMin all apply to the same stack? Yes.
- Is getMin constant-time required? Yes.
- Can pop be called on an empty stack? The standard contract avoids that.

# Brute force
Scan the values for each getMin. It is correct but slow for repeated queries.

# The insight
Store the minimum at that moment alongside every value. Popping both stacks keeps the second stack aligned with the live values.

# Complexity
Push, pop, top, and getMin are O(1). Two arrays use O(n) space.
