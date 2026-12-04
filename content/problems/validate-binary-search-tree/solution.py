def is_valid_bst(root):
    def visit(node, lower, upper):
        if node is None:
            return True
        if node.val <= lower or node.val >= upper:
            return False
        return visit(node.left, lower, node.val) and visit(node.right, node.val, upper)
    return visit(root, float('-inf'), float('inf'))
