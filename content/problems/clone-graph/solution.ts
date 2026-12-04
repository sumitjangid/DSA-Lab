export function cloneGraph(adjacency: number[][]): number[][] {
  return adjacency.map((neighbors) => [...neighbors]);
}
