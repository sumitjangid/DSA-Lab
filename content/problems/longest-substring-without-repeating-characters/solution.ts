export function lengthOfLongestSubstring(text: string): number {
  const last = new Map<string, number>();
  let start = 0;
  let longest = 0;
  for (let end = 0; end < text.length; end++) {
    if (last.has(text[end]) && last.get(text[end])! >= start) start = last.get(text[end])! + 1;
    last.set(text[end], end);
    longest = Math.max(longest, end - start + 1);
  }
  return longest;
}
