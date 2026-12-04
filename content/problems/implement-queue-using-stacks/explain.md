# In plain words
A queue returns values in the order they were added, while a stack removes the most recently added value. Two stacks can combine to provide both behaviors. One stack collects new values; the other exposes the oldest values for removal.

# Clarifying questions
- Which queue operations are required? Add at the back, inspect/remove at the front, and report emptiness.
- Can we use only stack operations? Yes; arrays are used only with push and pop at their ends.
- Are operations valid, such as popping a non-empty queue? The test sequence follows the problem contract.
- Should every operation take strict constant time? The transfer can take O(n) once, but each value is transferred at most once.

# Brute force
Store values in a stack and reverse the full stack whenever a pop is requested. This preserves order but repeatedly moves values, so many interleaved operations can cost O(n) per pop.

# The insight
Maintain an incoming stack and an outgoing stack. Push only onto incoming. For pop or peek, transfer all incoming values to outgoing only when outgoing is empty. Reversing once changes newest-first stack order into oldest-first queue order. Never transfer while outgoing still contains items, because those are already older.

# Optimal solution
`moveIfNeeded` performs the one-time transfer. `pop` and `peek` call it before reading the end of `outgoing`; `empty` checks both stacks.

```ts
private moveIfNeeded(): void {
  if (this.outgoing.length === 0) {
    while (this.incoming.length > 0) {
      this.outgoing.push(this.incoming.pop()!);
    }
  }
}
```

# Line-by-line walkthrough
`push` adds to the incoming stack. A pop first transfers only if the outgoing stack is empty, then removes its top. Peek performs the same preparation but does not remove. Empty is true only when neither stack holds an item. The transfer condition ensures earlier queue items remain ahead of newer ones.

# Dry run
Push `4`, then `8`: incoming is `[4,8]` with `8` at the top. On peek, transfer gives outgoing `[8,4]`, whose top is `4`, the queue front. Pop removes `4`. A later push of `9` stays in incoming; outgoing still contains `8`, so it must be served first.

# Complexity
Each pushed value enters incoming once and moves to outgoing at most once, so over `n` operations total work is O(n), or O(1) amortized per operation. A single pop or peek can trigger O(n) transfer. The two stacks together hold O(n) values.

# Refactor story
Repeatedly reversing one stack makes each front operation expensive. Separating input and output phases pays the reversal once per batch. The trade-off is that operation latency is occasionally linear even though amortized cost is constant.

# Edge cases and common mistakes
Do not refill outgoing when it still has values. Check both stacks for emptiness. Keep `peek` non-mutating with respect to queue order. Avoid assuming that the incoming stack's top is the queue front.

# Follow-up questions
- **Can every operation be worst-case O(1)?** This two-stack approach does not guarantee that; a transfer can be linear.
- **Why is the amortized cost constant?** Each element crosses stacks at most once before being removed.
- **What does empty mean?** Both stacks must contain zero elements.
