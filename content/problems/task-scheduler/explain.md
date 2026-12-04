# In plain words
Schedule tasks with at least n different time slots between equal tasks. Compute the minimum length, where idle slots may occur.

# Clarifying questions
- Can an abundant task determine a lower bound? Yes.
- Do multiple maximum-frequency tasks extend the final block? They share the last round.
- Can idle slots be avoided by other tasks? The formula takes the larger of task count and theoretical minimum.

# The insight
Place the maximum-frequency task every n+1 slots. If several tasks share that maximum, include all of them in the final row.

# Complexity
O(number of tasks) to count and O(1) category count space.
