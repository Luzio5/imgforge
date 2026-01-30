export class MemoryStore<T extends { id: string }> {
  private items = new Map<string, T>();

  all(): T[] {
    return Array.from(this.items.values());
  }

  get(id: string): T | undefined {
    return this.items.get(id);
  }

  set(item: T): void {
    this.items.set(item.id, item);
  }

  delete(id: string): void {
    this.items.delete(id);
  }
}
