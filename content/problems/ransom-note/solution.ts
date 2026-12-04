export function canConstruct(ransomNote: string, magazine: string): boolean {
  const counts = new Map<string, number>();
  for (const char of magazine) {
    counts.set(char, (counts.get(char) ?? 0) + 1);
  }
  for (const char of ransomNote) {
    const available = counts.get(char) ?? 0;
    if (available === 0) return false;
    counts.set(char, available - 1);
  }
  return true;
}
