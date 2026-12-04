export function twoSum(nums: number[], target: number): number[] {
  const seen = new Map<number, number>();
  for (let i = 0; i < nums.length; i++) {
    const partnerIndex = seen.get(target - nums[i]);
    if (partnerIndex !== undefined) return [partnerIndex, i];
    seen.set(nums[i], i);
  }
  return [];
}
