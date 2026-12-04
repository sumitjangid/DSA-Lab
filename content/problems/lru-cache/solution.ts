export class LRUCache {
  private capacity: number;
  private values = new Map<number, number>();
  constructor(capacity: number) { this.capacity = capacity; }
  get(key: number): number {
    if (!this.values.has(key)) return -1;
    const value = this.values.get(key)!;
    this.values.delete(key);
    this.values.set(key, value);
    return value;
  }
  put(key: number, value: number): void {
    if (this.values.has(key)) this.values.delete(key);
    this.values.set(key, value);
    if (this.values.size > this.capacity) {
      const leastRecent = this.values.keys().next().value as number;
      this.values.delete(leastRecent);
    }
  }
}
