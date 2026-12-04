def k_closest(points, k):
    return [point for point, _ in sorted(((point, point[0] * point[0] + point[1] * point[1]) for point in points), key=lambda item: item[1])[:k]]
