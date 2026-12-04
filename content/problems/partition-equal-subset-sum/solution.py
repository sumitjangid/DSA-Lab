def can_partition(nums):
    total=sum(nums)
    if total%2:
        return False
    target=total//2; dp=[False]*(target+1); dp[0]=True
    for value in nums:
        for total_value in range(target,value-1,-1):
            dp[total_value]=dp[total_value] or dp[total_value-value]
    return dp[target]
