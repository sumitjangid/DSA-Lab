# In plain words
Find the value that appears in more than half of a nonempty list. The input contract guarantees that such a value exists. For `[8, 3, 8, 2, 8, 8, 1]`, the value `8` occurs four times out of seven, which is more than half. We return the value itself, not its position or a frequency.

# Clarifying questions
- **Is there always a strict majority?** Yes; this lets the candidate algorithm return its survivor without a verification pass.
- **Can values be negative or large?** Yes; comparisons alone are enough, so the values need no bounded indexing scheme.
- **What happens on ties?** A tie is not a majority; if the guarantee were removed, the result would need a separate count check.
- **Is the input nonempty?** Yes; this provides an initial candidate and ensures there is a value to return.

# Brute force
For each array entry, count equal entries by scanning the rest of the array; return the first whose count exceeds half the length. I would state: “I’ll test each possible candidate directly against every position.” That approach uses little extra memory, but makes the same comparisons repeatedly.

```ts
function majoritySlow(nums: number[]): number {
  for (const candidate of nums) {
    let count = 0;
    for (const value of nums) if (value === candidate) count++;
    if (count > nums.length / 2) return candidate;
  }
  return nums[0]; // The contract guarantees the return above is reached.
}
```

# The insight
A strict majority cannot be fully canceled by all non-majority values combined. Pair different values against one another and discard each pair: every discarded pair removes at most one occurrence of the true majority along with one other value. The majority therefore remains more numerous. Boyer–Moore voting simulates this cancellation using a current candidate and a balance, without storing the pairs.

# Optimal solution
TypeScript:
```ts
function majorityElement(nums: number[]): number {
  let candidate = 0, balance = 0;
  for (const value of nums) {
    if (balance === 0) candidate = value; // Start a new uncanceled group.
    balance += value === candidate ? 1 : -1; // Match or cancel one vote.
  }
  return candidate;
}
```
JavaScript:
```js
function majorityElement(nums) {
  let candidate = 0, balance = 0;
  for (const value of nums) {
    if (balance === 0) candidate = value;
    balance += value === candidate ? 1 : -1; // Cancel unlike votes.
  }
  return candidate;
}
```
Python uses `None` as an initial placeholder; the first value is selected before it is compared:

```python
def majority_element(nums):
    candidate, balance = None, 0
    for value in nums:
        if balance == 0:
            candidate = value
        balance += 1 if value == candidate else -1  # Cancel one unlike vote.
    return candidate
```

# Line-by-line walkthrough
The balance measures how many votes remain after canceling unlike values. When it reaches zero, the previous group has no influence on the remaining suffix, so the next value begins a new candidate group. A matching value raises the balance; a different one lowers it. Because a guaranteed majority survives every cancellation, the final candidate is the answer. This argument depends on a strict majority, not merely being the most frequent value.

# Dry run
For `[8, 3, 8, 2, 8, 8, 1]`:

| value | candidate after step | balance |
|---:|---:|---:|
| 8 | 8 | 1 |
| 3 | 8 | 0 |
| 8 | 8 | 1 |
| 2 | 8 | 0 |
| 8 | 8 | 1 |
| 8 | 8 | 2 |
| 1 | 8 | 1 |

# Complexity
The nested scan may compare every pair of positions, O(n²) time, while using O(1) extra space. Voting makes one pass and performs constant work for each value, O(n) time and O(1) extra space. If the majority guarantee is removed, an additional linear count of the selected candidate still keeps time O(n) and space O(1).

# Refactor story
The direct method calculates a full frequency for every possible candidate, even though most candidates are quickly irrelevant. Cancellation keeps just a candidate and a signed balance. This compressed state works because of the strict-majority property; without that property, a plausible final candidate is not proof of existence.

# Edge cases and common mistakes
A one-element list returns that element. Negative values work because equality, not arithmetic ordering, drives votes. Do not reset the candidate after every decrement; reset only when the balance reaches zero. Do not interpret balance as the actual count of the candidate in the full list. If the input may have no majority, verify the final candidate instead of trusting it.

# Follow-up questions
- **How do we support inputs without a guaranteed majority?** Count the final candidate in a second pass and check it exceeds `n / 2`.
- **Can we find elements appearing more than one third of the time?** Track up to two candidates and verify their counts.
- **Can this process a stream?** Yes, the candidate and balance are constant-size state, assuming the majority guarantee.
