export function firstBadVersion(n: number): number {
  let left = 1;
  let right = n;
  while (left < right) {
    const middle = left + Math.floor((right - left) / 2);
    if (isBadVersion(middle)) right = middle;
    else left = middle + 1;
  }
  return left;
}
