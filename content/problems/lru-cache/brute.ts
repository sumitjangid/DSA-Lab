export class LRUCache {
  private capacity: number;
  private entries: Array<[number, number]> = [];
  constructor(capacity: number) { this.capacity = capacity; }
  get(key: number): number {
    const index = this.entries.findIndex((entry) => entry[0] === key);
    if (index === -1) return -1;
    const [entry] = this.entries.splice(index, 1);
    this.entries.push(entry);
    return entry[1];
  }
  put(key: number, value: number): void {
    const index = this.entries.findIndex((entry) => entry[0] === key);
    if (index !== -1) this.entries.splice(index, 1);
    this.entries.push([key, value]);
    if (this.entries.length > this.capacity) this.entries.shift();
  }
}
