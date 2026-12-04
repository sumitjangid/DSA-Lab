export function evalRPN(tokens: string[]): number {
  const stack: number[] = [];
  for (const token of tokens) {
    if (token === "+") stack.push(stack.pop()! + stack.pop()!);
    else if (token === "-") {
      const right = stack.pop()!;
      const left = stack.pop()!;
      stack.push(left - right);
    } else if (token === "*") stack.push(stack.pop()! * stack.pop()!);
    else if (token === "/") {
      const right = stack.pop()!;
      const left = stack.pop()!;
      stack.push(left >= 0 && right >= 0 ? Math.floor(left / right) : Math.ceil(left / right));
    } else stack.push(Number(token));
  }
  return stack.pop()!;
}
