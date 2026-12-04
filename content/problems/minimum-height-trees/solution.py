def find_min_height_trees(n, edges):
    if n==1:
        return [0]
    graph=[set() for _ in range(n)]
    for a,b in edges:
        graph[a].add(b); graph[b].add(a)
    leaves=[i for i in range(n) if len(graph[i])==1]
    while n>2:
        n-=len(leaves); next_leaves=[]
        for leaf in leaves:
            neighbor=next(iter(graph[leaf]))
            graph[neighbor].remove(leaf)
            if len(graph[neighbor])==1:
                next_leaves.append(neighbor)
        leaves=next_leaves
    return leaves
