# In plain words
Each step changes exactly one letter. BFS finds the shortest chain from begin to end.

# Clarifying questions
- May a word be reused? No, remove visited words.
- Is end necessarily in the dictionary? It must be reachable and present.
- Is begin counted in the length? Yes.

# The insight
Generate every one-letter mutation and remove accepted words as visited. BFS ensures shortest depth.

# Complexity
O(n*l*26) worst case, effectively O(n*l) for constant alphabet and O(n) storage.
