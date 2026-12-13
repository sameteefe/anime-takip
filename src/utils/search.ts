export function normalizeForSearch(text: string): string {
  return text.trim().replace(/İ/g, 'i').toLowerCase().replace(/ı/g, 'i')
}
