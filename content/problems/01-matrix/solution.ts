export function updateMatrix(matrix: number[][]): number[][] {
  const rows = matrix.length;
  const cols = rows ? matrix[0].length : 0;
  const result = Array.from({ length: rows }, () => Array(cols).fill(-1));
  const queue: [number, number][] = [];
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    if (matrix[r][c] === 0) {
      result[r][c] = 0;
      queue.push([r, c]);
    }
  }
  for (let i = 0; i < queue.length; i++) {
    const [r, c] = queue[i];
    for (const [dr, dc] of [[1,0],[-1,0],[0,1],[0,-1]]) {
      const nr = r + dr;
      const nc = c + dc;
      if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && result[nr][nc] === -1) {
        result[nr][nc] = result[r][c] + 1;
        queue.push([nr, nc]);
      }
    }
  }
  return result;
}
