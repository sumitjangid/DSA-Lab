def level_order(root):
    if not root:
        return []
    result = []
    level = [root]
    while level:
        values = []
        next_level = []
        for node in level:
            values.append(node.val)
            if node.left:
                next_level.append(node.left)
            if node.right:
                next_level.append(node.right)
        result.append(values)
        level = next_level
    return result
