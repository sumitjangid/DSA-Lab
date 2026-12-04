# In plain words
Course prerequisites form a directed graph. If a cycle exists, no completion order can satisfy every course. Otherwise all courses can be taken in topological order.

# Clarifying questions
- Does a prerequisite edge go from prerequisite to course? Yes.
- Can a course require several prerequisites? Yes.
- Is duplicate prerequisite data possible? The standard input may contain duplicates, and Kahn's algorithm still counts each edge consistently.
- Should we return a list or only feasibility? Only whether completion is possible.

# Brute force
Repeatedly follow course chains and detect cycles with DFS. This is correct but recursively explores the graph one route at a time.

# The insight
Topological sorting removes courses with no remaining prerequisites. A cycle remains as a course whose indegree never reaches zero.

# Optimal solution
Build an adjacency list and indegree list, seed the queue with zero-indegree courses, then remove each course and decrement its neighbors.

# Complexity
Every course and prerequisite edge is processed once: O(V+E) time and O(V+E) extra space.

# Edge cases and common mistakes
Do not forget courses with no prerequisites. Do not continue only until the queue empties; compare completed count with numCourses.
