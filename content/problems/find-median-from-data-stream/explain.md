# In plain words
Insert numbers online and return the median of all inserted numbers.

# Clarifying questions
- Can insertion use one sorted array? Yes, though O(n) insertion is not optimal for a stream.
- Is median odd/even special? Odd size takes the middle; even size averages two middle values.
- Is two-heap design faster? It gives O(log n) insertion and O(1) median, the optimal design.

# The insight
Keep a balanced lower and upper heap. The median is the top of the lower heap or the average of both tops.

# Complexity
The simple sorted-array reference inserts O(n); a two-heap design inserts O(log n).
