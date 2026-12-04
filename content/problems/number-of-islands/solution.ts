export function numIslands(grid: string[][]): number {
  let count = 0;
  function visit(r: number, c: number): void {
    if (r < 0 || c < 0 || r >= grid.length || c >= grid[0].length || grid[r][c] !== "1") return;
    grid[r][c] = "0";
    visit(r + 1,c); visit(r - 1,c); visit(r,c + 1); visit(r,c - 1);
  }
  for (let r = 0; r < grid.length; r++) for (let c = 0; c < (grid[r]?.length ?? 0); c++) {
    if (grid[r][c] === "1") { count++; visit(r,c); }
  }
  return count;
}
