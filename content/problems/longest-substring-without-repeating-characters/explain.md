# In plain words
We need the length of the longest contiguous part of a string that contains no repeated character. For `pwwkew`, `wke` is length 3. The answer is a length, not the substring itself.

# Clarifying questions
- Are characters case-sensitive? Yes; `A` and `a` are different.
- Can the input be empty? Yes, with answer 0.
- Are Unicode characters supported? The sliding window can store any string character, with the exact interpretation depending on Unicode units.
- Do repeats outside the current window matter? No; only repeats after `start` affect the window.

# Brute force
Try every start position and expand until the first repeat. This is easy but may repeat character checks many times for one string.

# The insight
A window `[start, end]` should contain no repeats. As `end` advances, move `start` past the previous position of a repeated character. A map remembers the latest position so this move is immediate.

# Optimal solution
The map stores the latest index of every character. Before updating `start`, it checks whether the previous position is still inside the current window.

# Line-by-line walkthrough
`start` begins the current unique window. `end` expands the window one character at a time. If a character appeared at or after `start`, the window restarts after it. The longest width is stored after every expansion.

# Dry run
For `dvdf`, the window reaches `dv` length 2. The next `d` repeats, so `start` moves from 0 to 1, producing `vd` then `vdf` length 3.

# Complexity
The solution visits each end position once and moves `start` forward monotonically. Time is O(n). The map stores at most k recent characters, so extra space is O(k).

# Refactor story
The brute force recomputes each possible substring. The sliding-window refactor carries only the active window and latest positions forward.

# Edge cases and common mistakes
Do not forget to update the longest value after moving `start`. Do not retain a previous repeated index that occurs before `start`. Do not count every character in the full string as needing one unique window.

# Follow-up questions
- **Why can `start` move without a loop?** Each character has a latest index, so at most that position needs to be skipped.
- **Could a set work?** Yes, it can remove characters until a repeat is gone, but bookkeeping differs.
