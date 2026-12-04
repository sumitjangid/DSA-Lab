export function floodFill(image: number[][], sr: number, sc: number, color: number): number[][] {
  const original = image[sr][sc];
  if (original === color) return image;

  const queue: Array<[number, number]> = [[sr, sc]];
  image[sr][sc] = color;
  for (let head = 0; head < queue.length; head++) {
    const [row, col] = queue[head];
    for (const [nextRow, nextCol] of [[row - 1, col], [row + 1, col], [row, col - 1], [row, col + 1]]) {
      if (nextRow >= 0 && nextRow < image.length &&
          nextCol >= 0 && nextCol < image[nextRow].length &&
          image[nextRow][nextCol] === original) {
        image[nextRow][nextCol] = color;
        queue.push([nextRow, nextCol]);
      }
    }
  }
  return image;
}
