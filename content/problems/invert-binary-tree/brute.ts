export function invertTree(root: TreeNode | null): TreeNode | null {
  if (root === null) return null;
  const queue: TreeNode[] = [root];
  while (queue.length) {
    const node = queue.shift()!;
    const oldLeft = node.left;
    node.left = node.right;
    node.right = oldLeft;
    if (node.left) queue.push(node.left);
    if (node.right) queue.push(node.right);
  }
  return root;
}
