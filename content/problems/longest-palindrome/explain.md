# In plain words
Given characters, find the maximum length of a palindrome made by rearranging some or all of them. We need only the length. For `aabbccc`, `a` and `b` form mirrored pairs; two `c` copies form another pair, and the remaining `c` can be the center. All seven can be used.

# Clarifying questions
- **Can characters be reordered?** Yes; this makes the task about counts rather than finding a contiguous substring.
- **Must every input character be used?** No; leftover characters can be skipped, so the result is the longest constructible palindrome.
- **Are uppercase and lowercase the same?** Treat them as distinct unless normalization is requested; that determines how frequency keys are counted.
- **Do we return the string or its length?** Only the length; this avoids needing to track where selected characters came from.

# Brute force
Sort and group equal characters to count pairs and odd leftovers. In an interview, I would say: “I’ll organize equal symbols together, use every complete pair, and allow at most one leftover in the center.” Sorting is convenient but orders characters when only frequencies matter.

```ts
function longestPalindromeSlow(s: string): number {
  const sorted = [...s].sort();
  let pairs = 0, oddGroups = 0;
  for (let i = 0; i < sorted.length;) {
    let end = i + 1;
    while (end < sorted.length && sorted[end] === sorted[i]) end++;
    pairs += Math.floor((end - i) / 2) * 2;
    if ((end - i) % 2 === 1) oddGroups++;
    i = end;
  }
  return pairs + (oddGroups > 0 ? 1 : 0);
}
```

# The insight
A palindrome places equal characters at mirrored positions. For a count `c`, `2 * floor(c / 2)` copies form pairs. Across all characters, at most one leftover can occupy the center. Count frequencies once, add each even portion, and record whether any count is odd.

# Optimal solution
TypeScript:
```ts
function longestPalindrome(s: string): number {
  const counts = new Map<string, number>(); // Frequency is all the order-independent information.
  let length = 0, hasCenter = false;
  for (const char of s) counts.set(char, (counts.get(char) ?? 0) + 1);
  for (const count of counts.values()) {
    length += Math.floor(count / 2) * 2; // Keep only the usable even portion.
    if (count % 2 === 1) hasCenter = true; // One odd leftover may go in the middle.
  }
  return length + (hasCenter ? 1 : 0);
}
```
JavaScript:
```js
function longestPalindrome(s) {
  const counts = new Map();
  let length = 0, hasCenter = false;
  for (const char of s) counts.set(char, (counts.get(char) ?? 0) + 1);
  for (const count of counts.values()) {
    length += Math.floor(count / 2) * 2;
    if (count % 2 === 1) hasCenter = true; // Keep one possible center.
  }
  return length + (hasCenter ? 1 : 0);
}
```
Python's dictionary version follows the same pair-and-center reasoning:

```python
def longest_palindrome(s):
    counts = {}
    for char in s:
        counts[char] = counts.get(char, 0) + 1  # Accumulate each character frequency.
    length, has_center = 0, False
    for count in counts.values():
        length += (count // 2) * 2  # Use every complete mirrored pair.
        if count % 2 == 1:
            has_center = True  # Any odd remainder can supply the center.
    return length + (1 if has_center else 0)
```

# Line-by-line walkthrough
Tally each character. Integer division by two gives its number of mirrored pairs; multiplying by two adds both sides. The oddness flag is Boolean because all odd leftovers together still provide only one center. Add it at the end if available. Empty input returns zero.

# Dry run
For `aabbccc`:

| character count | pairs used | odd leftover? | total so far |
|---|---:|---|---:|
| a: 2 | 2 | no | 2 |
| b: 2 | 2 | no | 4 |
| c: 3 | 2 | yes | 6 |
| center bonus | 1 | — | 7 |

# Complexity
Sorting and scanning takes O(n log n) time and O(n) space for a copied, sorted character sequence. Frequency counting processes `n` characters and then `k` distinct entries, O(n + k), which is O(n) overall, with O(k) map storage. The returned number is a length; no output string allocation is needed.

# Refactor story
Sorting groups characters but counting avoids ordering and stores only relevant facts. A map uses space proportional to distinct characters; a fixed alphabet can use an array.

# Edge cases and common mistakes
Empty input produces zero; one character can be the center. Several odd counts contribute only one leftover, but their pairs still count. This measures a rearranged palindrome, not a contiguous substring. Case folding and Unicode normalization are not performed.

# Follow-up questions
- **How could you produce an actual palindrome?** Append half of each character's even count to a left half, choose one odd character as center, then mirror the left half.
- **What changes for a fixed alphabet?** Replace the map with a counter array.
- **What if character normalization is required?** Normalize before counting.
