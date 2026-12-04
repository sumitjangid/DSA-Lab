# In plain words
Given sorted, non-overlapping intervals and one new interval, insert the new interval and merge every overlap. Intervals on the left stay unchanged, the middle expands to include overlaps, and intervals on the right stay unchanged.

# Clarifying questions
- Are the input intervals sorted? Yes, by start position.
- Are they disjoint? Yes, unless the plan expects the new interval to create overlaps.
- Is an interval with touching endpoints merged? Yes, [1,2] and [2,3] overlap at the boundary.
- Should input intervals be modified? It is safer to produce a new result array.

# Brute force
The simplest idea is to append the new interval, sort all intervals, and merge adjacent intervals. It is easy to understand, but sorting the extra interval may be unnecessary because the input is already ordered.

# The insight
Three phases are enough: copy intervals ending before the new interval starts, merge intervals starting no later than the new interval ends, then copy the remaining suffix. This preserves the existing order and handles boundaries naturally.

# Optimal solution
Expand the new interval only while the next interval starts within or before its current end. A while loop advances once for every interval, so the result remains ordered.

```ts
export function insertInterval(intervals: number[][], newInterval: number[]): number[][] {
  const result: number[][] = [];
  let i = 0;
  while (i < intervals.length && intervals[i][1] < newInterval[0]) result.push(intervals[i++]);
  while (i < intervals.length && intervals[i][0] <= newInterval[1]) {
    newInterval = [Math.min(newInterval[0], intervals[i][0]), Math.max(newInterval[1], intervals[i][1])];
    i++;
  }
  result.push(newInterval);
  while (i < intervals.length) result.push(intervals[i++]);
  return result;
}
```

# Line-by-line walkthrough
The first loop skips intervals that end strictly before insertion begins. The merge loop replaces the bounds with the smallest start and largest end. The right-loop copies all intervals that could not overlap after the last merge.

# Dry run
For intervals [[1,2],[3,5],[6,7],[8,10],[12,16]] and [4,8], [1,2] remains separate. [3,5] joins [4,8], then [6,7] and [8,10] join, giving [3,10]. [12,16] remains separate.

# Complexity
Each pass visits each interval at most once. Time is O(n) and extra space is O(n) for the returned array.

# Refactor story
Appending and re-sorting uses the same merge pattern but adds O(n log n). Three ordered passes preserve the input order and are linear.

# Edge cases and common mistakes
Do not miss touching intervals. Do not treat interval overlap as only strictly overlapping interiors. Do not forget empty input or intervals entirely after the insertion.

# Follow-up questions
- **Why can a binary search help?** It can find the overlap range faster if the insertion point is the only concern, though copying the answer still costs O(n).
- **What if intervals are unsorted?** Sort them first, introducing O(n log n).
