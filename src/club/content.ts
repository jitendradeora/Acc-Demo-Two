import rawHome from './data/home.json'
import rawPages from './data/pages.json'
import rawCollections from './data/collections.json'
import rawUnavailable from './data/unavailable.json'
import type { Card } from './site'

export const home = rawHome
export type PageRecord = Card & { body: string; form: boolean }
export const pages = rawPages as Record<string, PageRecord>
export const { gallery, programs, books, publicationIntro } = rawCollections
export const unavailable = new Set<string>(rawUnavailable)
const editorial = (rawCollections.cards as Card[]).sort((a, b) =>
  (b.iso ?? '').localeCompare(a.iso ?? '') || Number(b.path.split('/').at(-1)) - Number(a.path.split('/').at(-1)))
export const eventItems = editorial.filter((item) => item.path.startsWith('/events/'))
export const opinionItems = editorial.filter((item) => item.path.startsWith('/opinion/'))
const newsPath = /^\/(news|children|culture|sociable|the-club-in-the-media)\//
export const newsItems = editorial.filter((item) => newsPath.test(item.path) &&
  !opinionItems.some((opinion) => opinion.title === item.title))
export const searchable: Card[] = [...newsItems, ...eventItems, ...opinionItems, ...books, ...programs,
  ...Object.values(pages).filter((item) => !newsPath.test(item.path) && !/^\/(events|opinion)\//.test(item.path))
    .map(({ path, title, description }) => ({ path, title, description }))]
