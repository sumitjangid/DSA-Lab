def kth_smallest(root,k):
    count=[0]; answer=[0]
    def visit(node):
        if node is None or count[0]>=k:
            return
        visit(node.left)
        count[0]+=1
        if count[0]==k:
            answer[0]=node.val
            return
        visit(node.right)
    visit(root)
    return answer[0]
