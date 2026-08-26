export function slugOf(collectionId: string): string {
  if (!collectionId.includes('/')) return collectionId;
  return collectionId.split('/')[1] ?? collectionId;
}
