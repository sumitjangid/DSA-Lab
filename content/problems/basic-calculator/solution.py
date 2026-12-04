def calculate(s):
    stack=[]; sign=1; total=0; num=0
    for ch in s:
        if ch.isdigit(): num=num*10+int(ch)
        elif ch=='+': total+=sign*num; num=0; sign=1
        elif ch=='-': total+=sign*num; num=0; sign=-1
        elif ch=='(':
            stack.append(total); stack.append(sign); total=0; sign=1
        elif ch==')':
            total+=sign*num; num=0
            total=stack.pop()*total+stack.pop()
    return total+sign*num
