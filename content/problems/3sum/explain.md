# In plain words
Find every unique group of three values that adds to zero. The values come from different positions, and the answer should not contain duplicate value groups.

# Clarifying questions
- May values repeat? Yes, but equal groups should appear once.
- Is index 0 ever reused? No, each position is separate.
- Can the returned groups be in any order? Usually yes.
- Do we need to sort the input? Sorting is useful for duplicate skipping and two-pointer movement.

# Brute force
Check every combination of three positions. It finds duplicates easily too, but sorting and set deduplication add extra work and O(n³) combinations.

# The insight
Fix one sorted value and search the remaining sorted range with two pointers. If the sum is too small, increase the left pointer. If it is too large, decrease the right pointer. Skip repeated fixed values and repeated pointer values.

# Optimal solution
Sorting lets the pointers move based on the sign of the current sum. Duplicate checks run after a match and before selecting the next fixed value.

# Line-by-line walkthrough
Fix `i`, then set left and right around the remaining range. At sum zero, store the triplet and skip equal left/right values. A negative sum needs a larger left value; a positive sum needs a smaller right value.

# Dry run
For [-1,0,1,2,-1,-4], sorting gives [-4,-1,-1,0,1,2]. Fix -1, then left -1 and right 2 produce zero. Next left 0 and right 1 produce zero for -1,0,1.

# Complexity
Sorting costs O(n log n). The outer loop and inner pointer movement take O(n²). Extra space is O(n) in common implementations due to sorting and the result; the extra working space can be O(log n) for in-place sorting.

# Refactor story
Sorting and pointers replace triple nested loops. The cost trade-off is mutating or copying the input; in return, duplicate handling becomes deterministic.

# Edge cases and common mistakes
Do not skip duplicate pointer values after only one side. Do not use the same index for two pointers. Do not return duplicate groups because the input contains duplicate values.

# Follow-up questions
- **Why sort first?** It gives ordered pointer movement and simple duplicate skipping.
- **Could 3Sum run in O(n)?** No known sorting-free general method improves the usual comparison model beyond the fixed pointer approach.
