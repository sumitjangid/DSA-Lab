def serialize_tree(values):
    if not values:
        return ''
    serialized=['null' if value is None else str(value) for value in values]
    while serialized and serialized[-1]=='null':
        serialized.pop()
    return ','.join(serialized)
