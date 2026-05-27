export function chunkArray<T>(array: T[], size: number): T[][] {
  const chunks: T[][] = [];
  for (let i = 0; i < array.length; i += size) {
    chunks.push(array.slice(i, i + size));
  }
  return chunks;
}

export function mergeArrayWithoutDuplicates<T>(
  existing: T[] | undefined,
  newValues: T[] | undefined,
): T[] {
  if (!newValues || newValues.length === 0) {
    return existing || [];
  }
  if (!existing || existing.length === 0) {
    return newValues;
  }
  return [...new Set([...existing, ...newValues])];
}
