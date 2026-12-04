# In plain words
The width and shorter height of two vertical lines determine the area. Move the pointers inward and keep the largest area found.

# Clarifying questions
- Why move the shorter line? Moving the taller line cannot improve over the current limiting height while also reducing width.
- Are equal heights handled? Move either pointer.
- Is empty input possible? Return 0.

# The insight
Start at maximum width. For two boundaries, only moving the shorter one can possibly find a larger area.

# Complexity
O(n) time and O(1) extra space.
