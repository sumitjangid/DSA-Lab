# In plain words
Every rotten orange rots fresh neighbors in the next minute. Count elapsed rounds until no fresh orange remains, or return -1 if an isolated fresh orange is unreachable.

# Clarifying questions
- Are oranges in separate rounds? Multi-source BFS processes all initial rotten oranges together.
- Can a newly rotten orange spread immediately? It spreads during the following BFS round.
- Are empty cells blockers? Yes.
- Is a grid with no fresh oranges complete at minute zero? Yes.

# Brute force
For each minute, scan the grid repeatedly. Multi-source BFS reduces this to one queue expansion that naturally tracks distances.

# The insight
Seed the queue with every initially rotten orange and process the grid in BFS levels. Each level is one minute.

# Complexity
Every cell enters the queue at most once. Time is O(mn), and queue storage is O(mn).

# Edge cases and common mistakes
Do not increment minute after each initial rotten orange. Increment only after completing a round that newly rots oranges. Return -1 if fresh remains.
