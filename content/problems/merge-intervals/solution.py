def merge_intervals(intervals):
    intervals.sort(key=lambda interval: interval[0])
    result = []
    for interval in intervals:
        if not result or result[-1][1] < interval[0]:
            result.append(interval[:])
        else:
            result[-1][1] = max(result[-1][1], interval[1])
    return result
