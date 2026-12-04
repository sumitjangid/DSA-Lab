# In plain words
A graph clone is a separate graph with the same node values and the same connections. The browser runner represents the graph by adjacency lists, so this problem copies the list structure without sharing arrays.

# Clarifying questions
- Must node objects be distinct? Yes, in the original graph problem each node in the copy must be newly allocated.
- Can cycles exist? Yes; a visited map prevents infinite recursion or repeated allocation.
- Can disconnected nodes exist? The traversal starts from the given node, so the original test supplies a reachable graph component.
- Is an empty graph possible? Yes, and it should produce an empty result.

# Brute force
A traversal can copy a node only after first copying all neighbors. Without remembering visited nodes, this recursively revisits cycles forever.

# The insight
Create a node and place it in a map before copying its neighbors. This is an in-progress record: a neighbor cycle can find the already-created node and reuse it instead of allocating again.

# Optimal solution
Depth-first search or breadth-first search visits each node once. A map from original node to clone node prevents duplicate work and reconstructs cycles correctly.

# Line-by-line walkthrough
For a node, check the visited map first. Create a clone and store it immediately. Then clone each neighbor and append the neighbor clone to the clone node's neighbor list.

# Dry run
If node 1 has neighbors 2 and 4, create clone1 and record it. Clone 2, then 4. Later a cycle returns to clone1 and finds it in the map.

# Complexity
Every node and edge is processed once or a constant number of times. Time is O(n+e). The visited map and traversal stack or queue use O(n) space.

# Refactor story
Without a visited map, cycles repeat forever and shared nodes get copied twice. Adding the map is the small but essential refactor that makes graph cloning linear and consistent.

# Edge cases and common mistakes
Do not create a neighbor before storing the current clone. Do not return the original node objects or arrays. Do not miss disconnected components if the problem contract includes them.

# Follow-up questions
- **Why store before neighbors?** It breaks cycles by making the clone discoverable immediately.
- **DFS or BFS?** Both are correct; choose based on readability or stack constraints.
