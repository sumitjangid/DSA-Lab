# In plain words
Two strings are anagrams when their character totals match. One can reorder characters but cannot add, remove, or change one. `garden` and `danger` use the same letters with the same frequencies; `stone` and `story` do not.

# Clarifying questions
- Must character order be the same? No. Reordering is the property being allowed.
- Does length need to match? Yes. A missing or extra character cannot be balanced.
- Are strings with repeated characters handled? Yes. The count for each character must match.
- Is letter case significant? Usually for this problem, yes. `Aa` and `aA` are anagrams because both contain `A` and `a`.

# Brute force
Sort both strings, then compare them character by character.

```ts
return [...s].sort().join("") === [...t].sort().join("");
```

# The insight
An array or map of character counts captures the exact frequency of each character. Add one when reading the first string, then subtract one for the second. The second string is valid when no count becomes negative and no positive count remains.

# Optimal solution
The length check rejects obvious mismatches immediately. TypeScript uses `Map<string, number>` and Python uses a dictionary.

```ts
if (s.length !== t.length) return false;
const counts = new Map<string, number>();
for (const char of s) counts.set(char, (counts.get(char) ?? 0) + 1);
for (const char of t) {
  const remaining = counts.get(char);
  if (remaining === undefined || remaining === 0) return false;
  counts.set(char, remaining - 1);
}
return true;
```

# Line-by-line walkthrough
The first loop creates positive balances for characters found in `s`. Each character in `t` consumes one matching balance. If a character is absent or already consumed, the loop returns `false`. If the loop finishes, the length check and successful consumption mean every balance is exhausted.

# Dry run
For `garden` and `danger`:

| character | s count | t consumption | remaining |
|---|---|---|---|
| a | 1 | a | 0 |
| n | 1 | n | 0 |
| g | 1 | g | 0 |
| d | 1 | d | 0 |
| e | 1 | e | 0 |
| r | 1 | r | 0 |

# Complexity
Sorting both strings costs O(n log n) time and O(n) extra space for copied arrays in typical implementations. The count approach is O(n) time and O(k) auxiliary space, where `k` is the number of distinct characters.

# Refactor story
Sorting expresses the answer succinctly but spends work ordering characters. Counting preserves only the frequency information needed for the decision. The trade-off is a hash map rather than a second sorted string.

# Edge cases and common mistakes
Different lengths are never anagrams. Empty strings are anagrams. Repeated characters require matching multiplicities. A character absent from `s` must return `false`, not be left with a negative count. Case-sensitive comparisons distinguish `A` from `a`.

# Follow-up questions
- **Could an alphabet-sized array replace the map?** Yes for a known lowercase or ASCII alphabet, but a map supports arbitrary characters.
- **What if Unicode characters can occupy multiple code units?** Iteration semantics must match the character definition; grapheme clusters may need explicit normalization.
- **Could the count use only one pass?** A delta map can add for `s` and subtract for `t`, then verify every delta is zero.
