# In plain words
Split the values into two groups with equal sums.

# Clarifying questions
- Does total need to be even? Yes.
- May values be reused? No.
- Is partition order relevant? No.
- What if there is an odd total? It cannot split equally.

# The insight
Solve the 0/1 subset-sum problem for target total/2. Descending updates ensure each value is used once.

# Complexity
O(n*sum) time and O(sum) DP space.
