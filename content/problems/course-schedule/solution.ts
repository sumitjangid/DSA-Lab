export function canFinish(numCourses: number, prerequisites: number[][]): boolean {
  const graph = Array.from({ length: numCourses }, () => [] as number[]);
  const degree = Array(numCourses).fill(0);
  for (const [course, prerequisite] of prerequisites) { graph[prerequisite].push(course); degree[course]++; }
  const queue = degree.map((value, index) => value === 0 ? index : -1).filter((index) => index >= 0);
  let completed = 0;
  for (let i = 0; i < queue.length; i++) {
    completed++;
    for (const course of graph[queue[i]]) if (--degree[course] === 0) queue.push(course);
  }
  return completed === numCourses;
}
