from collections import deque

def flood_fill(image, sr, sc, color):
    original = image[sr][sc]
    if original == color:
        return image

    queue = deque([(sr, sc)])
    image[sr][sc] = color
    while queue:
        row, col = queue.popleft()
        for next_row, next_col in ((row - 1, col), (row + 1, col), (row, col - 1), (row, col + 1)):
            if (0 <= next_row < len(image) and
                    0 <= next_col < len(image[next_row]) and
                    image[next_row][next_col] == original):
                image[next_row][next_col] = color
                queue.append((next_row, next_col))
    return image
