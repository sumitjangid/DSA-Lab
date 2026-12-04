export function reverseList(head: ListNode | null): ListNode | null {
  const values: number[] = [];
  for (let node = head; node; node = node.next) values.push(node.val);
  let reversed: ListNode | null = null;
  for (let i = values.length - 1; i >= 0; i--) {
    reversed = new ListNode(values[i], reversed);
  }
  return reversed;
}
