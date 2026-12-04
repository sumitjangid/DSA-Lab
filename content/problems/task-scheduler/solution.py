from collections import Counter

def least_interval(tasks, n):
    counts=Counter(tasks)
    maximum=max(counts.values(), default=0)
    most=sum(count==maximum for count in counts.values())
    return max(len(tasks),(maximum-1)*(n+1)+most)
