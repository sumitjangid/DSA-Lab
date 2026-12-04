# In plain words
Choose the fewest coin values that add exactly to amount. Coins may be reused. If no combination exists, return -1.

# Clarifying questions
- May coins be reused? Yes.
- Is zero amount valid? It requires no coins, so the answer is 0.
- Are coin values positive? The standard contract assumes positive values.
- Is there a greedy answer? Not in general, so dynamic programming checks every coin choice.

# Brute force
Try every coin repeatedly until reaching amount. It explores many repeated subproblems and can become exponential.

# The insight
The minimum coin count for value x is one plus the minimum count for x minus any usable coin. This is an optimal substructure problem.

# Optimal solution
Build an array from 0 through amount. Each value uses the previously solved smaller values.

# Complexity
For amount A and n coin types, time is O(A*n). Space is O(A).

# Edge cases and common mistakes
Do not return 0 for an unreachable amount; use a sentinel. Do not use greedy selection. Initialize dp[0] to 0.
