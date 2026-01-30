export function nowIso(): string {
  return new Date().toISOString();
}

export function simpleId(prefix: string): string {
  return `${prefix}_${Math.random().toString(36).slice(2, 10)}`;
}
