def add_binary(a, b):
    i, j = len(a) - 1, len(b) - 1
    carry = 0
    digits = []
    while i >= 0 or j >= 0 or carry:
        total = (int(a[i]) if i >= 0 else 0) + (int(b[j]) if j >= 0 else 0) + carry
        digits.append(str(total % 2))
        carry = total // 2
        i -= 1
        j -= 1
    return "".join(reversed(digits))
