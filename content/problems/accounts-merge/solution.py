def accounts_merge(accounts):
    parent = list(range(len(accounts)))
    def find(x):
        if parent[x] != x:
            parent[x] = find(parent[x])
        return parent[x]
    def union(a, b):
        parent[find(b)] = find(a)
    owner = {}
    for i, account in enumerate(accounts):
        for email in account[1:]:
            if email in owner:
                union(owner[email], i)
            else:
                owner[email] = i
    groups = {}
    names = {}
    for i, account in enumerate(accounts):
        root = find(i)
        groups.setdefault(root, set()).update(account[1:])
        names[root] = account[0]
    return [[names[root]] + sorted(emails) for root, emails in groups.items()]
