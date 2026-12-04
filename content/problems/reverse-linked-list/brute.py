def reverse_list(head):
    values = []
    while head:
        values.append(head.val)
        head = head.next
    new_head = None
    for value in reversed(values):
        new_head = ListNode(value, new_head)
    return new_head
