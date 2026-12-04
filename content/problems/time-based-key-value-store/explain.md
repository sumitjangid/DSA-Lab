# In plain words
Store a value for a key at a timestamp and retrieve the latest value at or before a queried timestamp.

# Clarifying questions
- Are timestamps set in increasing order per key? Yes.
- Should get return empty string if no earlier value exists? Yes.
- Are values per key independent? Yes.
- Can binary search find the latest timestamp? Yes.

# The insight
Each key has a sorted timestamp array. Binary search finds the rightmost timestamp not larger than the query.

# Complexity
Set is O(1) average per key. Get is O(log n) for n entries of that key.
