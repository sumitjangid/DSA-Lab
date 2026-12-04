def length_of_longest_substring(text):
    last = {}
    start = 0
    longest = 0
    for end, char in enumerate(text):
        if char in last and last[char] >= start:
            start = last[char] + 1
        last[char] = end
        longest = max(longest, end - start + 1)
    return longest
