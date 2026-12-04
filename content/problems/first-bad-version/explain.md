# In plain words
Versions are numbered in order, and once a version is bad, every later version is also bad. Find the first bad number while asking an oracle whether a candidate is bad. For example, among versions `1` through `12`, if the oracle changes from good to bad at `8`, the answer is `8`. The important promise is the one-way transition; without it, binary search would not be justified.

# Clarifying questions
- Is there always at least one bad version? Yes; this guarantees a result exists inside the search interval.
- Is the bad-version check expensive? Count each oracle call, because minimizing those calls is the goal of the search strategy.
- Does the state ever return from bad to good? No; the monotone suffix property is what makes it safe to discard half the range.
- Is version numbering one-based? Yes; starting at `1` ensures the search uses valid version identifiers.

# Brute force
Check versions in increasing order and return the first one reported bad. This is correct because of the monotonic property, but it may make `n` oracle calls when the first bad version is near the end.

# The insight
The oracle partitions the range into a good prefix and a bad suffix. Query the midpoint. If it is bad, the first bad version is at that midpoint or earlier; if it is good, the first bad version must be later. Keep the candidate interval inclusive and stop when its endpoints meet.

# Optimal solution
The runner supplies `isBadVersion` using each test's hidden transition point. The solution only calls the API and does not inspect that point.

```ts
let left = 1;
let right = n;
while (left < right) {
  const middle = left + Math.floor((right - left) / 2);
  if (isBadVersion(middle)) right = middle;
  else left = middle + 1;
}
return left;
```

# Line-by-line walkthrough
Start with all valid versions as candidates. `middle` stays inside the interval. A bad midpoint remains a candidate, so move `right` to it rather than past it. A good midpoint cannot be the answer, so move `left` beyond it. When both bounds are equal, that sole remaining version is the transition. The strict `left < right` condition avoids querying a collapsed range again.

# Dry run
For `n=12` with transition `8`: query `6`, which is good, leaving `[7,12]`; query `9`, which is bad, leaving `[7,9]`; query `8`, which is bad, leaving `[7,8]`; query `7`, which is good, leaving `[8,8]`. Return `8`.

# Complexity
Linear checking makes O(n) API calls and O(1) extra space. Each binary-search query removes roughly half the candidates, requiring O(log n) calls and O(1) state. If the oracle is remote or rate-limited, reducing calls can matter more than local arithmetic.

# Refactor story
The first correct approach checks each version in sequence. Replacing the next-version loop with a midpoint uses the monotone boundary. The trade-off is that binary search is only correct because the predicate never changes back from bad to good.

# Edge cases and common mistakes
If version `1` is bad, return `1`. If only version `n` is bad, the range steadily narrows to `n`. Do not move `right` to `middle - 1` when middle is bad; it could be the first bad version. Do not move `left` to `middle` when it is good; that can stall. Use an overflow-safe midpoint for large bounds.

# Follow-up questions
- **What if the predicate can switch more than once?** Binary search no longer guarantees the first transition; additional structure is needed.
- **Can the API call be parallelized?** Parallel checks may use more calls and do not naturally exploit a single boundary search.
- **Why return `left` instead of querying it once more?** The loop invariant proves the remaining candidate is bad and all earlier candidates are good.
