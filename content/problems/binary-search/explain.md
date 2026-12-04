# In plain words
Binary Search finds a target in a sorted array and returns its position. At each step, inspect the middle. When the middle is too small, search only the right half. When the middle is too large, search only the left half. If it matches, return that position.

# Clarifying questions
- Is the array sorted? Yes, ascending order is required.
- Are duplicate values possible? The standard contract does not promise uniqueness. Any matching position may be returned.
- What is returned for absence? `-1`.
- Is an empty array allowed? Yes, and the result is `-1`.

# Brute force
Scan from index `0` until the target appears or the array ends.

```ts
for (let i = 0; i < nums.length; i++)
  if (nums[i] === target) return i;
return -1;
```

# The insight
Sorting turns every middle comparison into information about half the remaining array. If `nums[mid] < target`, every index at or before `mid` is too small. If `nums[mid] > target`, every index at or after `mid` is too large. Therefore only one half can contain the target.

# Optimal solution
TypeScript and Python maintain inclusive `left` and `right` boundaries. `mid` is computed without adding two potentially large indices directly.

```ts
let left = 0, right = nums.length - 1;
while (left <= right) {
  const mid = left + Math.floor((right - left) / 2);
  if (nums[mid] === target) return mid;
  if (nums[mid] < target) left = mid + 1;
  else right = mid - 1;
}
return -1;
```

# Line-by-line walkthrough
`left` is the first index still eligible and `right` is the last. `mid` is in the interval and is examined exactly once. A match returns immediately. If the middle is below the target, `left` moves past it. Otherwise `right` moves before it. When `left` passes `right`, no interval remains and `-1` is returned.

# Dry run
For `[-14,-6,3,12,19,28]`, target `19`:

| left | right | mid | nums[mid] | action |
|---|---|---|---|---|
| 0 | 5 | 2 | 3 | move right |
| 3 | 5 | 4 | 19 | return 4 |

# Complexity
Linear scan is O(n) time and O(1) extra space. Binary search is O(log n) time because each comparison discards about half of the remaining interval. It uses O(1) extra space iteratively.

# Refactor story
The original linear scan is simple and needs no sorting assumption. The binary-search refactor is much faster for large sorted arrays but must maintain the sorted contract and inclusive interval carefully.

# Edge cases and common mistakes
An empty array returns `-1`. A target below or above every value ends after the boundary moves. Duplicates can return a matching position, but not necessarily the first or last one. `left <= right` is necessary. Avoid integer overflow-style midpoint expressions where the language may overflow.

# Follow-up questions
- **How would duplicates return the first position?** Keep searching left after a match and use the rightmost match as the opposite variant.
- **Would an upper-bound or lower-bound helper help?** Yes. These variants find insertion or boundary positions while retaining binary search.
- **Why can half the array always be discarded?** Ascending order means every value in the excluded side has a known relation to the target.
