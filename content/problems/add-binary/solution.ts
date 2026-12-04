export function addBinary(a: string, b: string): string {
  let i = a.length - 1;
  let j = b.length - 1;
  let carry = 0;
  const digits: string[] = [];
  while (i >= 0 || j >= 0 || carry > 0) {
    const total = (i >= 0 ? Number(a[i--]) : 0)
      + (j >= 0 ? Number(b[j--]) : 0)
      + carry;
    digits.push(String(total % 2));
    carry = Math.floor(total / 2);
  }
  return digits.reverse().join("");
}
