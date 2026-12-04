def longest_palindrome(s):
    counts = {}
    for char in s:
        counts[char] = counts.get(char, 0) + 1
    length = 0
    has_center = False
    for count in counts.values():
        length += (count // 2) * 2
        if count % 2 == 1:
            has_center = True
    return length + (1 if has_center else 0)
