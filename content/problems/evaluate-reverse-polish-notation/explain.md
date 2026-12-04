# In plain words
Reverse Polish notation writes an operator after its operands. `2 1 + 3 *` means `(2+1)*3`. The result is 9. A stack holds values until an operator combines the latest two.

# Clarifying questions
- Are division results truncated toward zero? Yes, the standard problem uses truncation rather than floor division.
- Are tokens guaranteed valid? Yes; every expression produces one valid result.
- Can negative numbers appear? Yes, as token strings such as `-11`.
- How are operand order and subtraction handled? Pop right first and left second.

# Brute force
This is inherently an expression stack problem; recursively parsing postfix text is possible but usually adds call-stack and substring work.

# The insight
Postfix expression values are operands until an operator appears. The latest two operands are the operation inputs. A stack gives exactly those operands in reverse completion order.

# Optimal solution
Push numbers. Pop two values for operators. Addition and multiplication commute, while subtraction and division require preserving left/right order.

# Line-by-line walkthrough
A number becomes an integer on the stack. For `-` and `/`, pop the right operand then the left, then combine with the original order. For division, truncation toward zero differs from JavaScript/Python floor behavior.

# Dry run
`2 1 + 3 *`: push 2, push 1, `+` gives 3, push 3, `*` gives 9.

# Complexity
One pass processes n tokens. Time is O(n). The stack stores at most one value per pending operand, so space is O(n).

# Refactor story
Recursion can mirror the postfix structure, but it adds call-stack overhead and may be less direct. The stack keeps each operand exactly until its operator arrives.

# Edge cases and common mistakes
Do not pop left before right for subtraction or division. Do not use `Math.floor` for negative division without checking truncation semantics. Do not leave extra values on the stack.

# Follow-up questions
- **Why does postfix avoid parentheses?** Operator position defines operand order and precedence.
- **Could recursion solve this?** Yes, but iteration is simpler and more predictable.
