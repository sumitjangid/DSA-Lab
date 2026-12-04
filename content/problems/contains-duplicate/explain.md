# In plain words
Decide whether a list repeats any value. For example, a parcel inventory `[14, 21, 35, 14]` contains the value `14` twice, so the answer is true. We do not need to report which value repeated or how many copies exist; the first repeated encounter is enough to decide.

# Clarifying questions
- **Does a duplicate mean two equal values at different positions?** Yes; the definition determines that one occurrence alone is not enough.
- **Does order matter?** No; only membership matters, though scanning order lets us stop as soon as a repeat appears.
- **Can values be negative?** Yes; a set supports membership without assuming a value range or sort order.
- **What about an empty list?** It has no repeated pair, so false is the natural result and a set scan handles it directly.

# Brute force
Compare every pair of positions and return true when their values match. I would say: “I’ll enumerate all pairs because a duplicate is exactly a pair of equal entries.” This is a useful baseline: it needs no auxiliary collection, but long lists require many comparisons.

```ts
function containsDuplicateSlow(nums: number[]): boolean {
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i] === nums[j]) return true;
    }
  }
  return false;
}
```

# The insight
When scanning from left to right, the only useful history is which values have already appeared. A set answers membership directly. Before inserting the current value, check whether it is present: presence means this position is the second or later occurrence. Checking first also makes the logic clear that one item cannot duplicate itself.

# Optimal solution
TypeScript:
```ts
function containsDuplicate(nums: number[]): boolean {
  const seen = new Set<number>(); // Retain distinct earlier values.
  for (const value of nums) {
    if (seen.has(value)) return true; // A prior occurrence is enough.
    seen.add(value); // Record only after checking.
  }
  return false;
}
```
JavaScript:
```js
function containsDuplicate(nums) {
  const seen = new Set();
  for (const value of nums) {
    if (seen.has(value)) return true;
    seen.add(value); // Save this value for later checks.
  }
  return false;
}
```
Python's set membership has the same average constant-time behavior:

```python
def contains_duplicate(nums):
    seen = set()
    for value in nums:
        if value in seen:  # A previous position had this value.
            return True
        seen.add(value)  # Keep it for subsequent membership checks.
    return False
```

# Line-by-line walkthrough
Create an initially empty set. Each loop step tests the current value against the prior prefix. If found, no further input can change the answer, so return immediately. Otherwise insert it so later elements can detect it. If the loop ends, every value was new at the time it was visited, and the list contains no duplicate.

# Dry run
For `[14, 21, 35, 14]`:

| value | already seen? | set after step |
|---:|---|---|
| 14 | no | {14} |
| 21 | no | {14, 21} |
| 35 | no | {14, 21, 35} |
| 14 | yes: return true | {14, 21, 35} |

# Complexity
The pairwise solution may inspect every pair, O(n²) time, with O(1) auxiliary space. A hash set uses O(n) expected time because each value is checked and inserted once on average, with O(n) extra space when every value differs. Hash operations have expected rather than strict worst-case constant cost, and the early return can make duplicate-heavy inputs faster in practice.

# Refactor story
The pairwise version stores nothing and is an excellent correctness reference. The set-based refactor spends memory to remember the prefix, so it never compares the same candidate against all earlier elements. This exchange—space for fewer comparisons—is often the simplest way to optimize a membership question.

# Edge cases and common mistakes
An empty or one-element list returns false. Equal values need not be adjacent. Do not sort the input in place merely to make duplicates neighbors unless modifying it is allowed; sorting also costs O(n log n). In JavaScript, `Set` compares numbers using SameValueZero, which treats `NaN` values as equal; conventional integer inputs avoid surprises around numeric equality.

# Follow-up questions
- **Can the extra memory be reduced?** Sorting in place and comparing neighbors uses O(1) extra space but changes the input and costs O(n log n).
- **What if the values are too large to store directly?** Hash a stable representation, while accounting for collisions if exactness is required.
- **How do we return the first repeated value?** Return `value` instead of `true` at the membership check.
