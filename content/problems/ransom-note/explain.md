# In plain words
Suppose a craft table has a tray of letter tiles. Can you assemble a requested label using only the tiles in that tray, with each tile used at most once? For example, the note `civic` can be assembled from `ivccii`: the tray has enough of each needed letter, even though its order is different. Matching the set of letters alone is insufficient; every repeated letter needs its own physical tile.

# Clarifying questions
- **Can a tray tile be reused?** No; each character copy is consumed once, so availability must be counted.
- **Does order matter?** No; frequency comparison is enough without constructing a particular arrangement.
- **Are the characters case-sensitive?** Yes; treating `C` and `c` separately determines the correct count keys.
- **Can the requested note be empty?** Yes; it needs no characters, so the answer is true without examining the tray.

# Brute force
For each note character, scan the tray for an unused matching position. Mark a match as consumed so a later copy cannot use it again. In an interview, I would say: “I’m going to find one unused supply tile for every requested character; if any search fails, construction is impossible.” The scan can revisit most of the tray for every note character, so it repeats work.

```ts
function canConstructSlow(note: string, supply: string): boolean {
  const used = new Set<number>();
  for (const char of note) {
    let found = false;
    for (let i = 0; i < supply.length; i++) {
      if (supply[i] === char && !used.has(i)) {
        used.add(i); found = true; break;
      }
    }
    if (!found) return false;
  }
  return true;
}
```

# The insight
The order of supply tiles is irrelevant, so scanning it repeatedly is wasted effort. Count all characters once, then spend one count for each requested character. A map works for unrestricted characters; with a fixed alphabet, a small integer array could replace it. A count reaching zero means that type of tile is exhausted, not that the whole request has failed unless another copy is requested.

# Optimal solution
TypeScript:
```ts
function canConstruct(ransomNote: string, magazine: string): boolean {
  const counts = new Map<string, number>(); // Store the remaining supply.
  for (const char of magazine) counts.set(char, (counts.get(char) ?? 0) + 1);
  for (const char of ransomNote) {
    const available = counts.get(char) ?? 0; // Missing means no tile exists.
    if (available === 0) return false;
    counts.set(char, available - 1); // Consume exactly one copy.
  }
  return true;
}
```
JavaScript:
```js
function canConstruct(ransomNote, magazine) {
  const counts = new Map();
  for (const char of magazine) counts.set(char, (counts.get(char) ?? 0) + 1);
  for (const char of ransomNote) {
    const available = counts.get(char) ?? 0;
    if (available === 0) return false; // No unused matching tile remains.
    counts.set(char, available - 1);
  }
  return true;
}
```
Python uses a dictionary and `dict.get(char, 0)` for the absent-count default.

```python
def can_construct(ransom_note, magazine):
    counts = {}
    for char in magazine:
        counts[char] = counts.get(char, 0) + 1  # Count supply copies.
    for char in ransom_note:
        if counts.get(char, 0) == 0:  # Reject a missing or spent tile.
            return False
        counts[char] -= 1  # Use one copy for this character.
    return True
```

# Line-by-line walkthrough
The first pass builds a frequency table from the supply. The second pass handles the request in any order: it checks for a positive balance before reducing it. Returning early avoids processing irrelevant remaining characters after a shortage. If every requested character is paid for, the note can be made. We do not need to use every supply tile.

# Dry run
Supply `ivccii`, request `civic`:

| requested | count before | count after |
|---|---:|---:|
| c | 2 | 1 |
| i | 3 | 2 |
| v | 1 | 0 |
| i | 2 | 1 |
| c | 1 | 0 |

# Complexity
Let `m` be supply length, `n` request length, and `k` distinct supply characters. Counting and checking each input once takes O(n + m) expected time, and the map uses O(k) space. The scanning method can inspect all `m` supply positions for each of `n` requested characters, O(n × m) time, plus O(m) space for its used-position set.

# Refactor story
The straightforward approach asks “where is an unused copy of this letter?” again and again. The refactor changes the question to “how many copies remain?” That summary discards order but preserves exactly the information the decision needs. The cost is allocating a frequency map; the gain is avoiding repeated searches.

# Edge cases and common mistakes
Repeated request letters must decrement the same balance. Do not compare only whether a character exists in the supply; multiplicity matters. An empty note succeeds, while a nonempty note with empty supply fails. Do not reject unused supply characters. Be consistent about Unicode and case: the implementation iterates code points in TypeScript and Python, but does not normalize accents or case.

# Follow-up questions
- **Could we stop counting early?** If the supply is shorter than the request, yes; it is a useful quick rejection.
- **What if only lowercase English letters are allowed?** Use a fixed-size array of 26 counters.
- **Can the supply be streamed?** Yes, if it can be counted first or stored; otherwise the request and supply order constraints need reconsideration.
