def eval_rpn(tokens):
    stack = []
    for token in tokens:
        if token == '+':
            stack.append(stack.pop() + stack.pop())
        elif token == '-':
            right = stack.pop()
            left = stack.pop()
            stack.append(left - right)
        elif token == '*':
            stack.append(stack.pop() * stack.pop())
        elif token == '/':
            right = stack.pop()
            left = stack.pop()
            stack.append(int(left / right))
        else:
            stack.append(int(token))
    return stack[-1]
