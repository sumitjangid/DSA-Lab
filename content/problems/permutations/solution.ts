export function permute(nums: number[]): number[][] {
  if (nums.length === 0) return [];
  const result: number[][] = [];
  function build(current: number[]): void {
    if (current.length === nums.length) { result.push([...current]); return; }
    for (const value of nums) if (!current.includes(value)) { current.push(value); build(current); current.pop(); }
  }
  build([]);
  return result;
}
