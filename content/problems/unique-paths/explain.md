# In plain words
Move only right or down from the top-left corner to the bottom-right corner. Count distinct routes.

# Clarifying questions
- Are only right/down moves allowed? Yes.
- Does each border cell have one route? Yes.
- Is combinatorics available? Choose where to place right/down moves among total moves.
- Is DP easier to explain? Yes.

# The insight
The routes to a cell equal routes from above plus routes from left.

# Complexity
O(mn) time and O(n) working row space.
