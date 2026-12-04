export class MyQueue {
  private incoming: number[] = [];
  private outgoing: number[] = [];

  push(value: number): void {
    this.incoming.push(value);
  }

  pop(): number {
    this.moveIfNeeded();
    return this.outgoing.pop()!;
  }

  peek(): number {
    this.moveIfNeeded();
    return this.outgoing[this.outgoing.length - 1];
  }

  empty(): boolean {
    return this.incoming.length === 0 && this.outgoing.length === 0;
  }

  private moveIfNeeded(): void {
    if (this.outgoing.length === 0) {
      while (this.incoming.length > 0) this.outgoing.push(this.incoming.pop()!);
    }
  }
}
