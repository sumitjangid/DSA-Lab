# In plain words
Parse plus, minus, and parentheses with standard left-to-right sum semantics.

# Clarifying questions
- Is multiplication present? No.
- Are spaces allowed? Ignore them.
- Can nested parentheses occur? Yes.

# The insight
Carry current sign and total. On `(` save outer total and sign, reset for the inner group, then restore them on `)`.

# Complexity
O(n) time and O(n) stack depth.
