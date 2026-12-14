import { books, pages, programs } from '@/lib/content'
import { catalogs } from '@/lib/routes'
import { primaryNav, siteUrl } from '@/lib/site'

import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = new Set<string>([
    ...primaryNav.map(([, path]) => path),
    ...Object.keys(catalogs),
    ...Object.keys(pages),
    ...programs.map(({ path }) => path),
    ...books.map(({ path }) => path),
  ])
  return [...paths].map((path) => ({
    url: new URL(path, siteUrl).toString(),
    lastModified: pages[path]?.iso ? new Date(pages[path].iso) : undefined,
  }))
}
