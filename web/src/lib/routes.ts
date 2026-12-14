import type { Book, PageRecord, Program } from '@/types/content'

import { books, findBook, findProgram, home, pages, programs, unavailable } from './content'
import { primaryNav } from './site'

/** Listing pages rendered from collections rather than from a captured page body. */
export const catalogs = {
  '/news': { section: 'الأخبار', title: 'أخبار النادي' },
  '/events': { section: 'الفعاليات', title: 'فعالياتنا' },
  '/opinions': { section: 'المقالات', title: 'المقالات' },
  '/gallery': { section: 'الأرشيف', title: 'معرض الصور', description: home.galleryIntro },
  '/programs': { section: 'البرامج', title: 'برامجنا', description: home.programIntro },
  '/search': { section: 'البحث', title: 'البحث في الموقع' },
} as const satisfies Record<string, { section: string; title: string; description?: string }>

export type CatalogPath = keyof typeof catalogs

export type ResolvedRoute =
  | { kind: 'unavailable'; path: string }
  | { kind: 'catalog'; path: CatalogPath }
  | { kind: 'book'; path: string; book: Book }
  | { kind: 'program'; path: string; program: Program }
  | { kind: 'contact'; path: string }
  | { kind: 'membership'; path: string; page: PageRecord }
  | { kind: 'page'; path: string; page: PageRecord }

const isCatalog = (path: string): path is CatalogPath => path in catalogs

/** Every inner path that is pre-rendered at build time. */
export const innerPaths: string[] = [
  ...new Set([
    ...Object.keys(catalogs),
    ...Object.keys(pages),
    ...programs.map((item) => item.path),
    ...books.map((item) => item.path),
    ...unavailable,
  ]),
]

/** Paths served by this site; links to any other club path hand off to the official site. */
export const localRoutes = new Set<string>([
  ...primaryNav.map(([, path]) => path),
  ...Object.keys(pages),
  ...programs.map((item) => item.path),
  ...books.map((item) => item.path),
  '/search',
])

export function segmentsToPath(segments: string[]): string {
  return (
    '/' +
    segments
      .map((segment) => {
        try {
          return decodeURIComponent(segment)
        } catch {
          return segment
        }
      })
      .join('/')
  )
}

export function resolveRoute(path: string): ResolvedRoute | undefined {
  if (unavailable.has(path)) return { kind: 'unavailable', path }
  if (isCatalog(path)) return { kind: 'catalog', path }
  const book = findBook(path)
  if (book) return { kind: 'book', path, book }
  const program = findProgram(path)
  if (program) return { kind: 'program', path, program }
  if (path === '/contact') return { kind: 'contact', path }
  const page = pages[path]
  if (page && path === '/membership') return { kind: 'membership', path, page }
  if (page) return { kind: 'page', path, page }
  return undefined
}

/** Section breadcrumb for captured article and event pages. */
export function articleContext(path: string) {
  const isEvent = path.startsWith('/events/')
  const isOpinion = path.startsWith('/opinion/')
  const isArticle = /^\/(news|opinion|children|culture|sociable|the-club-in-the-media)\//.test(path)
  if (isEvent) return { isEvent, isArticle, section: 'الفعاليات', parent: '/events' }
  if (isOpinion) return { isEvent, isArticle, section: 'المقالات', parent: '/opinions' }
  if (isArticle) return { isEvent, isArticle, section: 'الأخبار', parent: '/news' }
  return { isEvent, isArticle, section: undefined, parent: undefined }
}
