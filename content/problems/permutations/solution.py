def permute(nums):
    if not nums:
        return []
    result = []
    def build(current):
        if len(current) == len(nums):
            result.append(current[:])
            return
        for value in nums:
            if value not in current:
                build(current + [value])
    build([])
    return result
