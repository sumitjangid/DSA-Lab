# In plain words
Accounts belong to the same person when they share an email. Merge those account records and sort the emails in each final row.

# Clarifying questions
- Can a person appear in several accounts? Yes.
- Can one account share several emails? Yes, and each email connects accounts.
- Is name order based on account order? The standard result uses each merged account once, but row order is flexible.
- Are email addresses unique? Each belongs to at most one person in the valid input graph.

# The insight
Treat each account as a graph node and shared email as a union edge. Union-find merges connected components, then each component collects all of its emails.

# Complexity
Union operations and email lookups are effectively O(n log n) or near-linear with path compression. Result collection uses O(n) extra space.
