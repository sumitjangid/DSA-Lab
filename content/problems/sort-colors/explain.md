# In plain words
Sort an array containing only 0, 1, and 2 in place.

# Clarifying questions
- Can counting sort be used? It is simple but three passes; one-pass partitioning is usual.
- Should unknown values be processed? Use three pointers.
- Does mid stop on 1? It advances after confirming the section.
- Is output in place required? It is the natural solution.

# The insight
Maintain zones: [0,low) is zeros, [mid,high] is unknown, and (high,end) is twos. Swap unknown values into the correct zone.

# Complexity
Each element is visited or swapped a limited number of times. Time is O(n), with O(1) auxiliary space.
