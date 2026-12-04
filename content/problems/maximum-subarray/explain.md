# In plain words
Find a contiguous, nonempty section of a number list whose sum is as large as possible, and return that sum. Contiguous means choosing a starting and ending position without skipping values between them. For `[4, -6, 5, 3, -2, 7, -9]`, the section `[5, 3, -2, 7]` totals thirteen. A negative item may still belong in the best section when the gains on either side outweigh it.

# Clarifying questions
- **Must the chosen section be contiguous?** Yes; this prevents combining separated values and defines the running-sum rule.
- **Can the answer use an empty section with sum zero?** No; requiring an element changes how all-negative inputs must be handled.
- **Can every value be negative?** Yes; the answer is then the least negative element, so zero is not a safe initial best.
- **Is the input nonempty?** Yes; the first element can initialize both the running and best sums without a sentinel.

# Brute force
Start a running sum at every possible index, extend it one value at a time, and save the largest sum observed. I would describe it as: “Every contiguous section has a start and end, so I’ll try each start and grow its end.” This avoids recomputing each section's sum from scratch, yet still visits a quadratic number of start/end combinations.

```ts
function maxSubArraySlow(nums: number[]): number {
  let best = -Infinity;
  for (let start = 0; start < nums.length; start++) {
    let sum = 0;
    for (let end = start; end < nums.length; end++) {
      sum += nums[end];
      best = Math.max(best, sum);
    }
  }
  return best;
}
```

# The insight
At each position, a best section ending there has only two choices: extend the best section ending just before it, or discard that earlier section and begin fresh at this value. If the earlier running sum is negative, carrying it forward only hurts. Track the best sum ending at the current position and the best answer seen anywhere. This is Kadane's recurrence.

# Optimal solution
TypeScript:
```ts
function maxSubArray(nums: number[]): number {
  let ending = nums[0], best = nums[0]; // A valid section must include one item.
  for (let i = 1; i < nums.length; i++) {
    ending = Math.max(nums[i], ending + nums[i]); // Extend, or restart here.
    best = Math.max(best, ending); // Preserve the best section at any endpoint.
  }
  return best;
}
```
JavaScript:
```js
function maxSubArray(nums) {
  let ending = nums[0], best = nums[0];
  for (let i = 1; i < nums.length; i++) {
    ending = Math.max(nums[i], ending + nums[i]); // Extend or restart.
    best = Math.max(best, ending);
  }
  return best;
}
```
Python iterates over the remaining values:

```python
def max_sub_array(nums):
    ending = best = nums[0]
    for i in range(1, len(nums)):
        value = nums[i]
        ending = max(value, ending + value)  # Extend, or start with this value.
        best = max(best, ending)  # Keep the best endpoint seen so far.
    return best
```

# Line-by-line walkthrough
Initialization from the first value avoids accidentally allowing an empty section. For each later number, compare taking it alone with attaching it to the current section. The larger choice becomes the best sum ending at this position. Then update the global best, which may have occurred earlier. At completion, every possible endpoint has contributed its strongest ending section.

# Dry run
For `[4, -6, 5, 3, -2, 7, -9]`:

| value | best ending here | best overall |
|---:|---:|---:|
| 4 | 4 | 4 |
| -6 | -2 | 4 |
| 5 | 5 | 5 |
| 3 | 8 | 8 |
| -2 | 6 | 8 |
| 7 | 13 | 13 |
| -9 | 4 | 13 |

# Complexity
The direct start-and-extend approach computes O(n²) candidate sections in O(1) extra space. Kadane's method processes each value once, O(n) time, and stores two running sums, O(1) extra space. The input is nonempty; an empty-input behavior would need an explicit API decision because no nonempty section exists.

# Refactor story
Enumerating sections establishes a useful correctness baseline but spends time exploring many candidates that differ only by a prefix. The refactor notices that a negative prefix can never improve a future section, so it can be discarded immediately. The rolling state is compact and fast, though reconstructing the actual section requires remembering when the current run starts and tracking the best range.

# Edge cases and common mistakes
All-negative arrays are the key test: initializing the answer to zero would incorrectly select an empty section. A single value is its own answer. Do not confuse a subarray with a subsequence that can skip elements. Update the ending sum before comparing it with the best overall. To return boundaries, keep start and end indices and update the start when restarting.

# Follow-up questions
- **How can the indices of the winning section be returned?** Track a tentative start and save it with the best range when the global sum improves.
- **What if the list is circular?** Compare the ordinary maximum with total sum minus the minimum subarray, carefully handling all-negative input.
- **Can this be streamed?** Yes; only the current ending sum and global maximum are required.
