# In plain words
Each 1 belongs to an island, and islands connect only horizontally or vertically. Count distinct connected groups.

# Clarifying questions
- Are diagonal cells connected? No.
- May the grid be modified? A visited mark is easy, but a copy can preserve input.
- Is an empty grid valid? It has zero islands.
- Are only 0 and 1 present? The standard contract uses those characters.

# Brute force
Run a search from every 1 and keep a separate visited set. That still visits each cell once overall.

# The insight
On the first unseen 1, increment the count and erase or mark every connected 1. Later 1s in that same component are already gone.

# Complexity
Each cell is inspected once from the outer loop and once during a search. Time is O(mn); recursion or visited storage may use O(mn).
