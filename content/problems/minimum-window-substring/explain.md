# In plain words
Slide a right boundary forward until all required characters are included. Then shrink the left boundary while retaining coverage, recording the shortest window.

# Clarifying questions
- Do counts include repeated required characters? Yes.
- Is case-sensitive matching required? Yes.
- Can the answer be empty? Return empty string if no window exists.

# The insight
Maintain required and window character counts. Move right to acquire coverage and left to discard only redundant characters.

# Complexity
Each end moves forward monotonically, so time is O(n+m). Extra counts use O(m).
