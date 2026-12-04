# In plain words
Each cell should contain the shortest grid distance to a zero. Distance uses only up, down, left, and right moves. A zero stays zero; a nearby one gets 1; farther cells get larger counts.

# Clarifying questions
- Can we move diagonally? No.
- Are zero cells already complete? Yes, their distance is 0.
- Is the matrix always rectangular? Usually yes, and this implementation assumes rectangular input.
- Do zeros always exist? The standard problem guarantees at least one.

# Brute force
For every 1, run breadth-first search until finding a zero. This gives correct distances but repeats the same search work for many cells.

# The insight
A cell’s shortest distance has a contribution from the top or left and another from the bottom or right. Dynamic programming with two passes combines both directions. Alternatively, a queue seeded with every zero performs one breadth-first expansion.

# Optimal solution
The queue implementation is often clearest: seed every 0, set 1s unresolved, and replace unresolved neighbors with distance + 1. The dynamic-programming version below starts 1s at a large value, then performs one pass in each direction.

```ts
export function updateMatrix(matrix: number[][]): number[][] {
  const rows = matrix.length;
  const cols = rows ? matrix[0].length : 0;
  const result = Array.from({ length: rows }, (_, r) => matrix[r].map((value) => value === 0 ? 0 : rows + cols));
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    if (r > 0) result[r][c] = Math.min(result[r][c], result[r - 1][c] + 1);
    if (c > 0) result[r][c] = Math.min(result[r][c], result[r][c - 1] + 1);
  }
  for (let r = rows - 1; r >= 0; r--) for (let c = cols - 1; c >= 0; c--) {
    if (r + 1 < rows) result[r][c] = Math.min(result[r][c], result[r + 1][c] + 1);
    if (c + 1 < cols) result[r][c] = Math.min(result[r][c], result[r][c + 1] + 1);
  }
  return result;
}
```

# Line-by-line walkthrough
Zeros become 0; other cells become a guaranteed-large sentinel. The top-left pass considers upward and leftward paths. The bottom-right pass considers downward and rightward paths. Both passes leave zeros at 0 and combine enough paths to find the minimum.

# Dry run
In [[0,1,0],[1,1,1],[0,1,0]], the top-left pass lowers cells near top/left zeros. The bottom-right pass lowers remaining cells from bottom/right zeros. The center is reached to distance 2.

# Complexity
Both passes visit all mn cells a constant number of times. Time is O(mn), and the result matrix uses O(mn) space. A separate queue similarly uses O(mn) time and O(mn) space.

# Refactor story
Repeated breadth-first searches can rescan the grid many times. Dynamic programming or multi-source BFS stores the nearest-known zero once and reuses it.

# Edge cases and common mistakes
An empty matrix should return an empty result. Do not count diagonal moves. Do not do only a top-left pass, because nearest zeros may lie below or to the right.

# Follow-up questions
- **Why two passes?** The shortest path has two possible directional halves, and one pass alone cannot see both sides.
- **Which approach is faster?** Multi-source BFS and two-pass DP are both O(mn); BFS may be easier to explain.
