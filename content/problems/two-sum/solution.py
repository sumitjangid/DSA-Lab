def two_sum(nums, target):
    seen = {}
    for i, value in enumerate(nums):
        partner_index = seen.get(target - value)
        if partner_index is not None:
            return [partner_index, i]
        seen[value] = i
    return []
