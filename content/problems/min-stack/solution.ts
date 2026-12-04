export class MinStack {
  private values: number[] = [];
  private minimums: number[] = [];
  push(value: number): void { this.values.push(value); this.minimums.push(Math.min(value, this.minimums.at(-1) ?? value)); }
  pop(): void { this.values.pop(); this.minimums.pop(); }
  top(): number { return this.values.at(-1)!; }
  getMin(): number { return this.minimums.at(-1)!; }
}
