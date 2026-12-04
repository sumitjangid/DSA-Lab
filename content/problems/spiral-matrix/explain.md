# In plain words
Walk the matrix boundary clockwise: top row, right column, bottom row, left column, then shrink all four boundaries.

# Clarifying questions
- Are empty rows possible? The standard matrix is rectangular, but handle an empty matrix first.
- Is a one-row or one-column matrix special? Boundary guards prevent duplicate rows or columns.
- Does direction switch after each edge? Yes.
- Is output row-major? No, it follows spiral position order.

# The insight
Four boundary indexes describe the remaining unvisited rectangle. Move and shrink each index immediately after processing its edge.

# Complexity
Every cell is added once, so time is O(mn). The output and constant boundary variables dominate auxiliary space.
