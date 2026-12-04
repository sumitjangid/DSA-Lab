# In plain words
Valid Parentheses checks whether an expression has complete, correctly nested pairs. An opening bracket waits on top of a stack until the matching closing bracket arrives. For `{[]}`, `{` waits, `[` waits, `]` closes `[`, and `}` closes `{`. In contrast, `([)]` closes `]` while `(` is still the unmatched outer bracket.

# Clarifying questions
- Are there only brackets, or could there be text? Here, the input contains bracket characters.
- Does exact nesting matter? Yes: closing brackets must match the most recently opened bracket.
- Is an empty string valid? It has no unmatched brackets, so yes.
- Are extra closing brackets invalid? Yes, an empty stack gives no matching opening bracket.

# Brute force
Repeatedly remove adjacent valid pairs such as `()`, `[]`, or `{}`. Continue until no pair can be removed. This catches many invalid strings, but rebuilding the string repeatedly is slow.

```ts
while (true) {
  const next = s.replace("()", "").replace("[]", "").replace("{}", "");
  if (next === s) break;
  s = next;
}
```

# The insight
The stack represents what remains open. On an opening bracket, push it. On a closing bracket, pop and compare the opening bracket with the expected pair. This converts nesting into a last-opened, first-closed rule.

# Optimal solution
TypeScript and JavaScript use a string stack; Python also uses a list. The pair map makes the closing character determine the required opening character.

```ts
const pairs: Record<string, string> = { ")": "(", "]": "[", "}": "{" };
const stack: string[] = [];
for (const char of s) {
  if (char === "(" || char === "[" || char === "{") stack.push(char);
  else if (stack.pop() !== pairs[char]) return false;
}
return stack.length === 0;
```

# Line-by-line walkthrough
The pair map is read only on closing characters. The opening branch pushes a character, so nesting order is preserved. The closing branch pops immediately; if the stack is empty, `undefined` or `null` will not match the expected opening character. Finally, an empty stack proves every opening bracket was closed in the correct order.

# Dry run
For `{[]}`: `{` pushes `{`; `[` pushes `[`; `]` pops `[` and matches; `}` pops `{` and matches; the stack is empty.

# Complexity
The brute string-removal version can take O(n²) time because each pass scans and creates strings, although it uses O(n) temporary space. The stack solution takes O(n) time for one character pass and O(n) extra space for unmatched openings.

# Refactor story
Before refactoring, repeated replacement is less direct and rewrites the input. After refactoring, one pass communicates the stack invariant and the pair map. The trade-off is explicit stack memory, usually minor.

# Edge cases and common mistakes
`""` is valid. A closing bracket at the start is invalid. `([)]` is invalid because the inner closing bracket is mismatched. Do not forget to check the final stack. Do not treat matching character types only as “both exist.”

# Follow-up questions
- **Could a counter solve it?** Counters do not distinguish bracket types or nesting.
- **Why is stack the right data structure?** It supports last-in, first-out matching.
- **How would this process a stream?** Push and pop while reading, then require an empty stack at the end.
