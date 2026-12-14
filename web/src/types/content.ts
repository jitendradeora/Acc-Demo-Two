/** A listable editorial entry: news story, event, article, publication or program. */
export type Card = {
  path: string
  title: string
  src?: string
  date?: string
  /** ISO-8601 timestamp used for sorting and upcoming/past event filtering. */
  iso?: string
  category?: string
  categories?: string[]
  description?: string
  /** External reader URL (publications only). */
  reader?: string
}

/** A page captured from the club's official site. `body` is sanitized HTML. */
export type PageRecord = Card & {
  body: string
  /** True when the original page hosts a form that is handed off to the official site. */
  form: boolean
}

export type Program = Required<Pick<Card, 'path' | 'title' | 'description'>>

export type Book = Card & { category: string; reader: string }

export type GalleryItem = {
  title: string
  src: string
  category: string
  alt?: string
}

export type CardMode = 'news' | 'event' | 'book'
