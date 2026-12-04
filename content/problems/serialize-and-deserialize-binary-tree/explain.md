# In plain words
Serialize a tree into a value stream that records missing children, then deserialize it back into the same level-order structure.

# Clarifying questions
- Is level order stable? It is with null placeholders.
- May values contain separators? The standard integer format avoids separator ambiguity.
- Is an empty tree unique? It serializes to an empty string.

# The insight
Level-order arrays preserve parent-child links. For each non-null node, reserve left and right positions in the stream.

# Complexity
O(n) time and O(n) storage for the stream and queue.
