export function climbStairs(n: number): number {
  if (n <= 1) return 1;
  let twoBack = 1;
  let oneBack = 1;
  for (let step = 2; step <= n; step++) {
    const current = twoBack + oneBack;
    twoBack = oneBack;
    oneBack = current;
  }
  return oneBack;
}
