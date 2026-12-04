# In plain words
Return every possible selection of values, including no values and all values.

# Clarifying questions
- Are duplicate values allowed? The standard array is unique; duplicates require sorting and skipping.
- Is order among subsets important? No.
- Is backtracking an alternative? Yes.
- How many subsets exist for n items? 2^n.

# The insight
For each value, every existing subset can either remain unchanged or gain the value. Appending the gained copies doubles the result size.

# Complexity
There are 2^n subsets and copying can cost O(n) per subset in the worst case.
