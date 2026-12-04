export function isValid(s: string): boolean {
  let previous = s;
  while (true) {
    const next = previous.replace("()", "").replace("[]", "").replace("{}", "");
    if (next === previous) break;
    previous = next;
  }
  return previous.length === 0;
}
