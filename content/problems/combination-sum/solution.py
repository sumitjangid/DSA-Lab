def combination_sum(candidates, target):
    result = []
    candidates.sort()
    def build(start, remaining, current):
        if remaining == 0:
            result.append(current[:])
            return
        for i in range(start, len(candidates)):
            if candidates[i] > remaining:
                break
            build(i, remaining-candidates[i], current+[candidates[i]])
    build(0, target, [])
    return result
