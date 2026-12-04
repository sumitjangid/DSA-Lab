# In plain words
Two Sum asks for two positions whose values add to a target. It is fine if the positions point at different entries, but one position cannot be reused. For `[3, 2, 4]` and target `6`, positions `1` and `2` hold `2` and `4`. We only need to find the positions, not the values or all possible answers.

# Clarifying questions
- May the same array position be used twice? No. This matters because `[3,3]` works only when two distinct entries exist.
- Is there always an answer? The usual contract guarantees one, but returning `[]` is a safe fallback.
- Can positions be returned in any order? Either position order is acceptable when the problem asks for a pair.
- Can values repeat? Yes. A lookup for the needed partner must check before inserting the current value.

# Brute force
Say aloud: “For every position, scan every later position and test whether their values equal the target.” This is simple but repeats work: by the time the outer loop reaches `i`, earlier pairs have already compared against nearly all later entries.

```ts
for (let i = 0; i < nums.length; i++)
  for (let j = i + 1; j < nums.length; j++)
    if (nums[i] + nums[j] === target) return [i, j];
```

# The insight
At position `i`, the only partner that can complete the target is `target - nums[i]`. Remove repeated scanning by remembering values already visited. A hash map removes the search from the inner loop and maps a value to its position.

# Optimal solution
JavaScript and TypeScript use `Map<number, number>`. Python uses a dictionary. The important loop checks the partner first, then stores the current value. The check first prevents a value from pairing with itself.

```ts
function twoSum(nums: number[], target: number): number[] {
  const seen = new Map<number, number>();
  for (let i = 0; i < nums.length; i++) {
    const j = seen.get(target - nums[i]);
    if (j !== undefined) return [j, i];
    seen.set(nums[i], i);
  }
  return [];
}
```

# Line-by-line walkthrough
`seen` stores values and positions. At each index, `target - nums[i]` asks what earlier value would complete the target. `seen.get` performs a constant-average-time lookup. `j !== undefined` is intentional: index `0` is valid but could be mistaken for absent in a boolean check. The current value is inserted only after checking, which keeps one-use positions from pairing with themselves. The empty-array return is a consistent fallback.

# Dry run
| i | value | partner needed | map lookup | map afterwards |
|---|---|---|---|---|
| 0 | 3 | 3 | none | 3→0 |
| 1 | 2 | 4 | none | 3→0, 2→1 |
| 2 | 4 | 2 | position 1 | return [1,2] |

# Complexity
The brute-force version is O(n²) time because every pair may be checked, and O(1) extra space. The map solution is O(n) average time because one pass performs average constant-time map operations. It is O(n) space because nearly every value can enter the map.

# Refactor story
The before code has nested loops, while the after code replaces the second loop with a map lookup. The trade-off is extra memory and a hash-map assumption of average constant-time operations. That trade is usually preferable when `n` is large.

# Edge cases and common mistakes
Negative values are valid. Duplicate values are valid. A partner of `0` is valid. Do not store the current value before checking it. Do not use plain truthiness for an index. Do not stop on only the values because the contract asks for positions.

# Follow-up questions
- **Why is a set not enough?** It would lose the position needed in the answer.
- **Could sorting help?** It could answer membership for a sorted copy, but sorting destroys useful original positions.
- **What about duplicates?** Check a previous position before overwriting or inserting the current value.

# Worked example
For `[3,3]`, target `6`, the first `3` goes into the map. The second `3` looks up `3`, receives `0`, and returns `[0,1]`.
