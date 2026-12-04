def subsets(nums):
    answer=[[]]
    for value in nums:
        answer += [subset+[value] for subset in answer]
    return answer
