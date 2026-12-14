/**
 * Remote hosts whose images are served through the Next.js image optimizer.
 * Images from any other host (embedded in captured article bodies) are rendered
 * as-is so an unknown host can never break a page.
 */
export const optimizedImageHosts = ['shjarabclub.ae', 'online.fliphtml5.com'] as const

export function canOptimizeImage(src: string): boolean {
  if (src.startsWith('/') && !src.startsWith('//')) return true
  try {
    const { protocol, hostname } = new URL(src)
    return protocol === 'https:' && (optimizedImageHosts as readonly string[]).includes(hostname)
  } catch {
    return false
  }
}
