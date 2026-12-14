import { allowIndexing, siteUrl } from '@/lib/site'

import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  if (!allowIndexing) return { rules: { userAgent: '*', disallow: '/' } }
  return {
    rules: { userAgent: '*', allow: '/', disallow: '/api/' },
    sitemap: new URL('/sitemap.xml', siteUrl).toString(),
  }
}
