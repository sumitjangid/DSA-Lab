# In plain words
Choose one earlier day to buy and one later day to sell. The gain is the selling price minus the buying price. For `[9,4,10,2,8,7]`, the best choice is to buy at `2` and sell later at `8` for `6`. In general, we want the largest increase between an earlier price and a later price.

# Clarifying questions
- Must a sale occur after the purchase? Yes; the array order is the timeline.
- May we skip trading? Yes. The answer is `0` when no positive gain exists.
- Can we buy and sell on the same day? No. A sale at an earlier or equal index would not satisfy the later-index rule.
- Does one pass need to know a future peak? No. At each price, the best relevant purchase is the lowest earlier price.

# Brute force
Compare every possible purchase with every possible later sale.

```ts
let best = 0;
for (let i = 0; i < prices.length; i++)
  for (let j = i + 1; j < prices.length; j++)
    best = Math.max(best, prices[j] - prices[i]);
```

# The insight
When a new price appears, the best gain using that price as a sale is `price - minimumEarlierPrice`. Maintain the minimum seen so far and update the maximum gain. A new lower price can become a better future buying point, so it replaces the old minimum even when it creates no gain now.

# Optimal solution
TypeScript uses `Infinity` plus two running values. Python uses `float("inf")`.

```ts
function maxProfit(prices: number[]): number {
  let lowest = Infinity;
  let best = 0;
  for (const price of prices) {
    lowest = Math.min(lowest, price);
    best = Math.max(best, price - lowest);
  }
  return best;
}
```

# Line-by-line walkthrough
`lowest` records the least price encountered before or at the current position. `best` records the largest computed difference. Updating `lowest` first makes `price - lowest` represent a valid purchase before this sale. Updating `best` ensures earlier gains are not lost. Returning `0` initially handles a decreasing list and an empty list.

# Dry run
For `[9,4,10,2,8,7]`:

| price | lowest | candidate | best |
|---|---|---|---|
| 9 | 9 | 0 | 0 |
| 4 | 4 | 0 | 0 |
| 10 | 4 | 6 | 6 |
| 2 | 2 | 0 | 6 |
| 8 | 2 | 6 | 6 |
| 7 | 2 | 5 | 6 |

# Complexity
The pair-comparison approach is O(n²) time and O(1) extra space. The running-value solution is O(n) time because each price is handled once, and O(1) extra space.

# Refactor story
Before refactoring, nested loops inspect each pair and can repeat many comparisons. The refactor replaces pair generation with two running facts: the cheapest earlier price and the best gain found. This is faster but assumes a fresh minimum should be accepted even if it lowers no gain immediately.

# Edge cases and common mistakes
One price or an empty list returns `0`. Falling prices require no negative answer. A lower price that appears after a peak can produce a different optimal gain. Do not set the buying price to the current price after also selling at it. Do not return the maximum minus minimum if their array positions are reversed.

# Follow-up questions
- **Could the minimum and maximum be tracked independently?** Only if the minimum appears first; running in array order is more direct.
- **How does this handle multiple buy/sell opportunities?** It permits only one pair. Tracking total increases in one pass would answer a different unlimited-transaction problem.
- **Can this adapt to fees or cooldowns?** It would need state that represents whether holding or selling is allowed on each day.
