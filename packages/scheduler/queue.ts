export class TaskQueue {
  private items: string[] = [];
  push(id: string) { this.items.push(id); }
  pop(): string | undefined { return this.items.shift(); }
}
