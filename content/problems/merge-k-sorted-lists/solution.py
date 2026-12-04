def merge_k_lists(lists):
    answer=[]
    for values in lists:
        answer.extend(values)
    answer.sort()
    return answer
