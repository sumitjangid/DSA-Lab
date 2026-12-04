# In plain words
At each position, trapped water equals the shorter visible boundary minus the height at that position.

# Clarifying questions
- Which boundary is known on the left? LeftMax is maintained.
- Which boundary is known on the right? RightMax is maintained.
- Can one pointer decide a side? Yes, the shorter boundary side is safe.

# The insight
Two pointers move inward, carrying known maximum boundaries and accumulating water in the same pass.

# Complexity
O(n) time and O(1) extra space.
