from collections import deque

def oranges_rotting(grid):
    if not grid:
        return 0
    rows, cols = len(grid), len(grid[0])
    queue = deque()
    fresh = 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == 2:
                queue.append((r, c))
            elif grid[r][c] == 1:
                fresh += 1
    minutes = 0
    while queue:
        level_size = len(queue)
        rotted_this_round = False
        for _ in range(level_size):
            r, c = queue.popleft()
            for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)):
                nr, nc = r + dr, c + dc
                if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == 1:
                    grid[nr][nc] = 2
                    fresh -= 1
                    rotted_this_round = True
                    queue.append((nr, nc))
        if rotted_this_round:
            minutes += 1
    return minutes if fresh == 0 else -1
