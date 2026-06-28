export function isValidArray<T>(array: T[] | null | undefined): array is T[] {
  return Array.isArray(array) && array.length > 0;
}

export function isBrowser(): boolean {
  return typeof window !== "undefined";
}