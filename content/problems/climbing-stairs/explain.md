# In plain words
Imagine a short flight of steps where each move advances either one step or two. The task is to count different move sequences that land exactly at the top. On four steps, for instance, the routes include `1+1+1+1`, `1+1+2`, `1+2+1`, `2+1+1`, and `2+2`, for five possibilities. The order of moves distinguishes routes: taking the two-step move first is not the same route as taking it last.

# Clarifying questions
- **May each move cover one or two steps?** Yes; this defines exactly which previous positions can lead to the current one.
- **Does order matter?** Yes; different move orders are distinct routes, which is why the counts are added.
- **What should zero steps mean?** One empty route is already at the destination, giving the recurrence a useful base case.
- **Are inputs nonnegative integers?** Yes; the recurrence counts whole-step positions and cannot represent fractional or negative ones.

# Brute force
Try both legal moves recursively from the current position. Return one route when the current position reaches the top, and zero when it overshoots. I would explain: “Every valid route begins with either a one-step move or a two-step move, so I branch on those two choices and count the completions.” This is easy to reason about but recomputes the same remainder repeatedly.

```ts
function climbSlow(n: number, position = 0): number {
  if (position === n) return 1;
  if (position > n) return 0;
  return climbSlow(n, position + 1) + climbSlow(n, position + 2);
}
```

# The insight
Let `ways[i]` be the number of routes that arrive exactly at step `i`. The final move must have come from `i - 1` or `i - 2`, so `ways[i] = ways[i - 1] + ways[i - 2]`. Rather than keep an entire table, only those two previous values are needed for the next update. This eliminates the exponential repeated branching and bounds storage.

# Optimal solution
TypeScript:
```ts
function climbStairs(n: number): number {
  if (n <= 1) return 1; // The empty route and one single move each count once.
  let twoBack = 1, oneBack = 1; // Counts for the preceding two positions.
  for (let step = 2; step <= n; step++) {
    const current = twoBack + oneBack; // Combine the two possible last moves.
    twoBack = oneBack;
    oneBack = current;
  }
  return oneBack;
}
```
JavaScript:
```js
function climbStairs(n) {
  if (n <= 1) return 1;
  let twoBack = 1, oneBack = 1;
  for (let step = 2; step <= n; step++) {
    const current = twoBack + oneBack; // Combine routes from both prior steps.
    twoBack = oneBack;
    oneBack = current;
  }
  return oneBack;
}
```
Python performs the pair shift in one assignment:

```python
def climb_stairs(n):
    if n <= 1:
        return 1
    two_back = one_back = 1
    for _ in range(2, n + 1):
        two_back, one_back = one_back, two_back + one_back  # Advance the two-count window.
    return one_back
```

# Line-by-line walkthrough
For zero or one step, there is exactly one way. For larger inputs, both stored values begin at the counts for positions zero and one. Each loop computes the next count from those two, then shifts the window forward. The loop ends after calculating the destination count. Keeping the old values in temporary variables (or using Python's simultaneous assignment) prevents overwriting a value before it contributes.

# Dry run
For four steps:

| destination computed | twoBack | oneBack | current |
|---:|---:|---:|---:|
| start | 1 | 1 | — |
| 2 | 1 | 1 | 2 |
| 3 | 1 | 2 | 3 |
| 4 | 2 | 3 | 5 |

# Complexity
The recursive version can branch into roughly two calls per level, giving O(2^n) time in the worst case; its recursion depth is O(n). The iterative version performs one constant-work update for each step, O(n) time, and keeps only two counts, O(1) auxiliary space. For very large `n`, the answer itself grows quickly, so fixed-width integer limits may matter even though the algorithm remains linear.

# Refactor story
Recursion exposes the natural choices and is a good starting explanation. Its cost comes from revisiting the same stair positions through many paths. Memoization would cache each position, then a small rolling state removes the table as well. The trade-off is that an iterative loop is less visually similar to the decision tree but uses predictable constant space and avoids call-stack limits.

# Edge cases and common mistakes
The zero-step base case is one, not zero: doing nothing is a valid route. Do not add three previous counts; the allowed last moves have only two origins. Update the older count only after calculating the new one. Make clear whether the input domain excludes negative values; this implementation returns one for any `n <= 1`, consistent with the stated nonnegative domain but not intended as validation.

# Follow-up questions
- **What if a move may advance one, two, or three steps?** Sum the previous three counts, with matching base cases.
- **How would you return a route, not the count?** Store predecessor choices and reconstruct one sequence.
- **Can very large step counts be handled faster?** Matrix exponentiation can reduce recurrence evaluation to O(log n), with more involved arithmetic.
