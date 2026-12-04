export function orangesRotting(grid: number[][]): number {
  if (!grid.length) return 0;
  const rows = grid.length;
  const cols = grid[0].length;
  const queue: [number, number][] = [];
  let fresh = 0;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    if (grid[r][c] === 2) queue.push([r, c]);
    if (grid[r][c] === 1) fresh++;
  }
  let minutes = 0;
  for (let head = 0; head < queue.length;) {
    const levelSize = queue.length - head;
    let rottedThisRound = false;
    for (let i = 0; i < levelSize; i++) {
      const [r, c] = queue[head++];
      for (const [dr, dc] of [[1,0],[-1,0],[0,1],[0,-1]]) {
        const nr = r + dr;
        const nc = c + dc;
        if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] === 1) {
          grid[nr][nc] = 2;
          fresh--;
          rottedThisRound = true;
          queue.push([nr, nc]);
        }
      }
    }
    if (rottedThisRound) minutes++;
  }
  return fresh === 0 ? minutes : -1;
}
