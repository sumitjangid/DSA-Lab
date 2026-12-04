# In plain words
Starting from one cell in a grid, recolor every connected cell that has the same starting color. Connection means sharing an edge, not merely touching at a corner. In a small picture like `[[1,1,0],[1,0,0]]`, starting at the upper-left with a new color changes the three connected `1` cells, but leaves the `0` cells alone.

# Clarifying questions
- Do diagonal neighbors count? No; only up, down, left, and right are connected.
- Can the image be modified? Yes; the runner supplies a fresh copy for each test.
- What if the replacement equals the starting color? Return immediately to avoid revisiting the same region.
- Are rows guaranteed rectangular? The solution checks each row's own length.

# Brute force
Repeatedly scan every cell and recolor a matching cell if any neighbor already has the replacement color. Continue until a full scan makes no changes. It eventually spreads through the region but can rescan the entire image many times, making the worst case quadratic in the number of cells.

# The insight
This is a graph traversal where each cell is a vertex and its four edge-neighbors are edges. Start a breadth-first search at the requested cell. Mark a cell as soon as it enters the queue, not when it leaves; this prevents the same cell from being queued multiple times. A queue stores the frontier.

# Optimal solution
The original color must be saved before any recoloring. If it already equals the requested color, there is nothing to explore. Otherwise recolor the start cell and enqueue its coordinates. For each dequeued cell, inspect four neighbors, check bounds and original color, recolor matches, and enqueue them.

```ts
const original = image[sr][sc];
if (original === color) return image;
const queue: Array<[number, number]> = [[sr, sc]];
image[sr][sc] = color;
for (let head = 0; head < queue.length; head++) {
  const [row, col] = queue[head];
  // Check each in-bounds neighbor before recoloring and enqueuing it.
}
return image;
```

# Line-by-line walkthrough
Capture `original` so later comparisons do not confuse newly colored cells with source cells. The equal-color guard handles a no-op. The queue begins with the start position, and recoloring it immediately marks it visited. `head` walks through the array without the repeated shifting cost. A neighbor joins the queue only if it is in range and still has `original`; then it is changed immediately.

# Dry run
In `[[1,1,0],[1,0,0]]`, begin at `(0,0)` and set it to `2`. Its right neighbor `(0,1)` and lower neighbor `(1,0)` are original-color cells, so both become `2` and enter the queue. Their remaining neighbors are either out of bounds or `0`. The final image is `[[2,2,0],[2,0,0]]`.

# Complexity
Each cell in the connected component is enqueued and processed once. The image has `R×C` cells, so the worst-case time is O(RC). The queue can contain O(RC) coordinates, giving O(RC) auxiliary space. The no-op case takes O(1).

# Refactor story
Repeated whole-grid scans need a stopping condition and revisit unaffected cells. The queue version visits only the reachable region and makes the component boundary explicit. Recursion could be shorter but risks stack exhaustion on a large region.

# Edge cases and common mistakes
Check row and column bounds before reading a neighbor. Mark on enqueue to avoid duplicates. Compare against the saved original color. Handle a replacement equal to the original. Do not include diagonals unless the problem's connectivity rule changes.

# Follow-up questions
- **Could depth-first search work?** Yes, with an explicit stack or recursion.
- **Can we avoid modifying the input?** Copy the rows first, increasing space to O(RC).
- **What if cells have different connection rules?** Replace the four-neighbor list with the allowed directions.
