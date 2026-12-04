from collections import deque


def update_matrix(matrix):
    rows = len(matrix)
    cols = len(matrix[0]) if rows else 0
    result = [[-1] * cols for _ in range(rows)]
    queue = deque()
    for r in range(rows):
        for c in range(cols):
            if matrix[r][c] == 0:
                result[r][c] = 0
                queue.append((r, c))
    while queue:
        r, c = queue.popleft()
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and result[nr][nc] == -1:
                result[nr][nc] = result[r][c] + 1
                queue.append((nr, nc))
    return result
