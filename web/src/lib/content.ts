import rawCollections from '@/data/collections.json'
import rawHome from '@/data/home.json'
import rawPages from '@/data/pages.json'
import rawUnavailable from '@/data/unavailable.json'
import type { Book, Card, GalleryItem, PageRecord, Program } from '@/types/content'

/**
 * Build-time snapshot of the club's editorial content.
 * Refresh it with `scripts/snapshot-club.py` at the repository root, then copy
 * the generated JSON into `src/data/` and rebuild.
 */

export const home = rawHome
export const pages = rawPages as Record<string, PageRecord>
export const programs = rawCollections.programs as Program[]
export const books = rawCollections.books as Book[]
export const gallery = rawCollections.gallery as GalleryItem[]
export const publicationIntro = rawCollections.publicationIntro
export const unavailable = new Set<string>(rawUnavailable)

const lastSegment = (path: string) => Number(path.split('/').at(-1))

const editorial = [...(rawCollections.cards as Card[])].sort(
  (a, b) => (b.iso ?? '').localeCompare(a.iso ?? '') || lastSegment(b.path) - lastSegment(a.path),
)

const newsPath = /^\/(news|children|culture|sociable|the-club-in-the-media)\//

export const eventItems = editorial.filter((item) => item.path.startsWith('/events/'))
export const opinionItems = editorial.filter((item) => item.path.startsWith('/opinion/'))
export const newsItems = editorial.filter(
  (item) => newsPath.test(item.path) && !opinionItems.some((opinion) => opinion.title === item.title),
)

export const searchable: Card[] = [
  ...newsItems,
  ...eventItems,
  ...opinionItems,
  ...books,
  ...programs,
  ...Object.values(pages)
    .filter((item) => !newsPath.test(item.path) && !/^\/(events|opinion)\//.test(item.path))
    .map(({ path, title, description }) => ({ path, title, description })),
]

/** Home page event cards: the curated home events first, topped up with the latest events. */
export const homeEventCards: Card[] = (() => {
  const unique = [...new Map([...eventItems, ...home.events].map((item) => [item.path, item])).values()]
  const curated = home.events as Card[]
  return [...curated, ...unique.filter((item) => !curated.some(({ path }) => path === item.path))].slice(0, 4)
})()

export const findProgram = (path: string) => programs.find((item) => item.path === path)
export const findBook = (path: string) => books.find((item) => item.path === path)

/**
 * Related entries for a detail page: same collection (news, articles or events),
 * ranked by shared categories, then by closeness in publication date.
 */
export function relatedItems(path: string, limit = 3): Card[] {
  const pool = path.startsWith('/events/')
    ? eventItems
    : path.startsWith('/opinion/')
      ? opinionItems
      : newsPath.test(path)
        ? newsItems
        : []
  const current = pool.find((item) => item.path === path) ?? (pages[path] as Card | undefined)
  if (!current) return []
  const tags = new Set([current.category, ...(current.categories ?? [])].filter(Boolean))
  const time = current.iso ? Date.parse(current.iso) : Date.now()
  return pool
    .filter((item) => item.path !== path)
    .map((item) => ({
      item,
      shared: [item.category, ...(item.categories ?? [])].filter((tag) => tag && tags.has(tag)).length,
      distance: Math.abs((item.iso ? Date.parse(item.iso) : 0) - time),
    }))
    .sort((a, b) => b.shared - a.shared || a.distance - b.distance)
    .slice(0, limit)
    .map(({ item }) => item)
}
