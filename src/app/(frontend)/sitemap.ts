import type { MetadataRoute } from 'next'
import { books, pages, programs } from '@/club/content'
import { nav, official } from '@/club/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const site = process.env.NEXT_PUBLIC_SITE_URL || official
  const paths = new Set<string>([
    ...nav.map(([, path]) => path), ...Object.keys(pages),
    ...programs.map(({ path }) => path), ...books.map(({ path }) => path),
  ])
  return [...paths].map((path) => ({ url: new URL(path, site).toString() }))
}
