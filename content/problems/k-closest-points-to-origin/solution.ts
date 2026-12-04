export function kClosest(points: number[][], k: number): number[][] {
  return points
    .map((point) => ({ point, distance: point[0] * point[0] + point[1] * point[1] }))
    .sort((a, b) => a.distance - b.distance)
    .slice(0, k)
    .map(({ point }) => point);
}
