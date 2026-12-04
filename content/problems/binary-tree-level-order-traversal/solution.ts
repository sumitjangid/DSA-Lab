export function levelOrder(root: TreeNode | null): number[][] {
  if (!root) return [];
  const result: number[][] = [];
  let level: TreeNode[] = [root];
  while (level.length) {
    const values: number[] = [];
    const next: TreeNode[] = [];
    for (const node of level) {
      values.push(node.val);
      if (node.left) next.push(node.left);
      if (node.right) next.push(node.right);
    }
    result.push(values);
    level = next;
  }
  return result;
}
