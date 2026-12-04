export function longestPalindrome(s: string): number {
  const counts = new Map<string, number>();
  let length = 0;
  let hasCenter = false;
  for (const char of s) counts.set(char, (counts.get(char) ?? 0) + 1);
  for (const count of counts.values()) {
    length += Math.floor(count / 2) * 2;
    if (count % 2 === 1) hasCenter = true;
  }
  return length + (hasCenter ? 1 : 0);
}
