def exist(board, word):
    rows=len(board); cols=len(board[0]) if rows else 0
    def visit(r,c,i):
        if i==len(word): return True
        if r<0 or c<0 or r>=rows or c>=cols or board[r][c]!=word[i]: return False
        saved=board[r][c]; board[r][c]=''
        found=visit(r+1,c,i+1) or visit(r-1,c,i+1) or visit(r,c+1,i+1) or visit(r,c-1,i+1)
        board[r][c]=saved
        return found
    for r in range(rows):
        for c in range(cols):
            if visit(r,c,0): return True
    return False
