def can_construct(ransom_note, magazine):
    counts = {}
    for char in magazine:
        counts[char] = counts.get(char, 0) + 1
    for char in ransom_note:
        if counts.get(char, 0) == 0:
            return False
        counts[char] -= 1
    return True
