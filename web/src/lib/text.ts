/**
 * Normalizes Arabic text for forgiving search: strips diacritics and tatweel,
 * unifies alef and yaa forms, and lowercases Latin characters.
 */
export function normalizeArabic(value: string): string {
  return value
    .normalize('NFKC')
    .replace(/[ً-ٰٟـ]/g, '')
    .replace(/[آأإ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .toLocaleLowerCase()
    .trim()
}

/** True when the string starts with an Arabic character (used to trust upstream error messages). */
export function isArabic(value: string): boolean {
  return /^[؀-ۿ]/.test(value)
}

export const formatArabicNumber = new Intl.NumberFormat('ar-AE').format

/** Internal, same-origin paths are routed client-side; everything else is a plain anchor. */
export function isInternalHref(href: string): boolean {
  return href.startsWith('/') && !href.startsWith('//')
}
