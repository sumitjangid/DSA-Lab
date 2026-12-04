export function maxSubArray(nums: number[]): number {
  let bestEndingHere = nums[0];
  let bestOverall = nums[0];
  for (let i = 1; i < nums.length; i++) {
    bestEndingHere = Math.max(nums[i], bestEndingHere + nums[i]);
    bestOverall = Math.max(bestOverall, bestEndingHere);
  }
  return bestOverall;
}
