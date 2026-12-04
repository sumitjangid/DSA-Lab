# In plain words
Choose compatible jobs to maximize profit. Sorting by end time makes every earlier job state reusable.

# Clarifying questions
- May jobs overlap? Only one selected job may be active at a time.
- Does end ordering help? It establishes a prefix of compatible jobs.
- Are zero-duration jobs possible? The standard contract uses positive durations.

# The insight
At each job, choose between skipping it and adding its profit to the best result ending before its start.

# Complexity
O(n log n) time and O(n) DP storage.
