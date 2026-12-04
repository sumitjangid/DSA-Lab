def max_sub_array(nums):
    best_ending_here = best_overall = nums[0]
    for i in range(1, len(nums)):
        value = nums[i]
        best_ending_here = max(value, best_ending_here + value)
        best_overall = max(best_overall, best_ending_here)
    return best_overall
