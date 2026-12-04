# In plain words
Add two nonnegative binary numbers written as strings and return their binary sum. Each column can produce a carry like familiar place-value addition. For example, `101101` plus `1110` is `111011`. The strings may differ in length, so missing columns count as zero.

# Clarifying questions
- **Are the strings valid binary numerals?** Yes; each character is `0` or `1`, so every position can be handled as one binary digit.
- **Can their lengths differ?** Yes; each side needs an independent index so the shorter string can run out first.
- **Can either number be zero?** Yes; the returned representation must remain `"0"` rather than becoming an empty string.
- **Should leading zeros be preserved?** No; returning ordinary result digits avoids adding padding that does not change the value.

# Brute force
Convert both strings into numbers, add them, then convert the sum back to base two. This is concise when the language can represent every input size; fixed-width numbers overflow on long inputs, while big-integer support is not universal.

```ts
function addBinarySlow(a: string, b: string): string {
  return (BigInt(`0b${a}`) + BigInt(`0b${b}`)).toString(2);
}
```

# The insight
Binary addition is local: a column depends only on the two current digits and the carry from the previous column. Start at the least significant digit and move left. Each total is at most three, so its remainder modulo two is the output digit and its integer quotient is the next carry. Collect digits in reverse order, then reverse once to produce the result.

# Optimal solution
TypeScript:
```ts
function addBinary(a: string, b: string): string {
  let i = a.length - 1, j = b.length - 1, carry = 0;
  const digits: string[] = [];
  while (i >= 0 || j >= 0 || carry > 0) { // A final carry is an extra column.
    const total = (i >= 0 ? Number(a[i--]) : 0)
      + (j >= 0 ? Number(b[j--]) : 0) + carry;
    digits.push(String(total % 2)); // Keep the low binary bit.
    carry = Math.floor(total / 2); // Pass any overflow to the next column.
  }
  return digits.reverse().join("");
}
```
JavaScript:
```js
function addBinary(a, b) {
  let i = a.length - 1, j = b.length - 1, carry = 0;
  const digits = [];
  while (i >= 0 || j >= 0 || carry > 0) {
    const total = (i >= 0 ? Number(a[i--]) : 0)
      + (j >= 0 ? Number(b[j--]) : 0) + carry;
    digits.push(String(total % 2));
    carry = Math.floor(total / 2); // Carry into the next column.
  }
  return digits.reverse().join("");
}
```
Python uses a list of output digits, which avoids repeatedly prepending to a string:

```python
def add_binary(a, b):
    i, j, carry = len(a) - 1, len(b) - 1, 0
    digits = []
    while i >= 0 or j >= 0 or carry:
        total = (int(a[i]) if i >= 0 else 0) + (int(b[j]) if j >= 0 else 0) + carry
        digits.append(str(total % 2))  # Record the current binary digit.
        carry = total // 2  # Carry into the next column.
        i -= 1
        j -= 1
    return "".join(reversed(digits))
```

# Line-by-line walkthrough
Each index begins on the rightmost digit. The loop continues while either string still has digits or a carry remains. A side that has run out contributes zero. The total generates one result bit and updates carry before the next, more significant column. Finally, reversing the collected low-to-high digits yields the normal left-to-right notation. Inputs `"0"` and `"0"` still produce one zero digit.

# Dry run
Add `111` and `111`, processing right to left:

| column | digit A | digit B | carry in | output bit | carry out |
|---:|---:|---:|---:|---:|---:|
| 0 | 1 | 1 | 0 | 0 | 1 |
| 1 | 1 | 1 | 1 | 1 | 1 |
| 2 | 1 | 1 | 1 | 1 | 1 |
| final | — | — | 1 | 1 | 0 |

# Complexity
Big-integer conversion takes O(n + m) digit work and requires arbitrary-precision support. The direct method processes at most `max(n,m) + 1` columns, O(n + m) time, and stores the O(n + m) output. A final carry may add one digit.

# Refactor story
Integer conversion delegates work to a library and may hit numeric limits. Column addition avoids that dependency and makes carry explicit, at the cost of a few indices and state variables.

# Edge cases and common mistakes
Do not stop when the shorter operand ends, and do not forget the final carry. Collect digits in an array rather than repeatedly prepending. This contract accepts nonnegative binary input; validation, signed values, and leading-zero normalization are separate concerns.

# Follow-up questions
- **How would subtraction work?** Process columns from right to left while tracking a borrow.
- **How could we add hexadecimal strings?** Use base sixteen digits, a digit conversion table, and carry division by sixteen.
- **How do we handle input arriving from a stream?** Reverse traversal is unavailable unless digits are buffered or processed with a stack.
