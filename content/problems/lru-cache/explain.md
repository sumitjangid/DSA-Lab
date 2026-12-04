# In plain words
An LRU cache keeps recent key-value entries and evicts the least recently used entry when capacity is exceeded. Reading or writing an existing key makes it recent. If capacity is `2` and `get(1)` follows inserts for `1` and `2`, key `2` is the oldest.

# Clarifying questions
- What does “used” include? Both successful `get` calls and `put` calls for a key count as use.
- What is returned on a miss? `get` returns `-1`.
- What happens if `put` updates an existing key? Remove its old position, then insert it as newest.
- What happens at capacity? Evict exactly one least-recently-used key.

# Brute force
Store entries in an array ordered oldest to newest. Searching for a key is a linear scan. On use, remove and append that entry. On insertion over capacity, remove index zero.

# The insight
An ordered hash map combines O(1) lookup with an insertion order. JavaScript `Map` iterates from oldest to newest. Python dictionaries preserve insertion order. To mark a key recent, delete then set it. The first key is least recently used.

# Optimal solution

```ts
get(key: number): number {
  if (!this.values.has(key)) return -1;
  const value = this.values.get(key)!;
  this.values.delete(key);
  this.values.set(key, value);
  return value;
}
```

# Line-by-line walkthrough
`capacity` limits map size. `get` first checks presence, because a value could be `0`. It deletes and re-adds the entry to refresh recency. `put` deletes an existing entry before writing it. After insertion, if the map is too large, `keys().next().value` identifies the oldest entry and it is removed.

# Dry run
Start empty with capacity `2`. Put `1:1` gives `[1]`; put `2:2` gives `[1,2]`; get `1` refreshes to `[2,1]`; put `3:3` evicts `2`; get `2` misses.

# Complexity
The array brute force can require O(n) for lookup and recency refresh. The ordered-map solution is O(1) average per `get` and `put`, and O(n) space for at most `capacity` entries.

# Refactor story
Before, a linear array makes operation cost grow with cache size. After, hash lookup plus ordered insertion gives constant-average operations. The trade-off depends on language guarantees for insertion order and hash-map behavior.

# Edge cases and common mistakes
Capacity is positive in the normal contract. Updating a key must refresh it. Missing `get` must not insert the key. Evict only after insertion. Do not confuse map iteration with guaranteed recency in an unordered implementation.

# Follow-up questions
- **Why not a queue alone?** Updating a key would require searching or moving it separately.
- **Why not a linked list alone?** Lookup would remain linear.
- **Could we implement it with both structures?** A doubly linked list plus hash map gives explicit LRU and O(1) operations.
