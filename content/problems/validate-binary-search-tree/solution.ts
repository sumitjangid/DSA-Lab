export function isValidBST(root: TreeNode | null): boolean {
  function visit(node: TreeNode | null, lower: number, upper: number): boolean {
    if (!node) return true;
    if (node.val <= lower || node.val >= upper) return false;
    return visit(node.left, lower, node.val) && visit(node.right, node.val, upper);
  }
  return visit(root, -Infinity, Infinity);
}
