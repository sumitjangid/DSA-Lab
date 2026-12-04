def can_finish(num_courses, prerequisites):
    graph = [[] for _ in range(num_courses)]
    degree = [0] * num_courses
    for course, prerequisite in prerequisites:
        graph[prerequisite].append(course)
        degree[course] += 1
    queue = [i for i, value in enumerate(degree) if value == 0]
    completed = 0
    for prerequisite in queue:
        completed += 1
        for course in graph[prerequisite]:
            degree[course] -= 1
            if degree[course] == 0:
                queue.append(course)
    return completed == num_courses
