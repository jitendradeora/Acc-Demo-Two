'use client'

import { type FormEvent, useEffect, useMemo, useState } from 'react'

import { EditorialCard } from '@/components/ui/EditorialCard'
import { FilterChips } from '@/components/ui/FilterChips'
import { Icon } from '@/components/ui/Icon'
import { cn } from '@/lib/cn'
import { formatArabicNumber, normalizeArabic } from '@/lib/text'
import type { Card, CardMode } from '@/types/content'

const ALL = 'الكل'
const PAGE_SIZE = 12

type SearchScope = 'news' | 'events' | 'site'

const searchLabels: Record<SearchScope, string> = {
  news: 'البحث في الأخبار',
  events: 'البحث في الفعاليات',
  site: 'البحث في الموقع',
}

type FilteredCardsProps = {
  items: Card[]
  mode?: CardMode
  /** Enables the keyword search box (synced with the `?q=` query parameter). */
  search?: SearchScope
}

function cardMode(item: Card, fallback: CardMode): CardMode {
  if (item.path.startsWith('/events/')) return 'event'
  if (item.path.startsWith('/publications/')) return 'book'
  return fallback
}

function setQueryParam(value: string) {
  const url = new URL(window.location.href)
  if (value) url.searchParams.set('q', value)
  else url.searchParams.delete('q')
  window.history.replaceState(null, '', url)
}

/** Client-side searchable, filterable and paginated card grid. */
export function FilteredCards({ items, mode = 'news', search }: FilteredCardsProps) {
  const [category, setCategory] = useState(ALL)
  const [query, setQuery] = useState('')
  const [limit, setLimit] = useState(PAGE_SIZE)

  useEffect(() => {
    // Read the ?q= parameter after hydration so the static HTML stays query-independent.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (search) setQuery(new URLSearchParams(window.location.search).get('q') ?? '')
  }, [search])

  const categories = useMemo(
    () => [
      ALL,
      ...new Set(
        items.flatMap((item) => [item.category, ...(item.categories ?? [])]).filter((c): c is string => !!c),
      ),
    ],
    [items],
  )

  const searchLabel = search ? searchLabels[search] : searchLabels.site
  const showCategories = search !== 'site' && categories.length > 1
  const showToolbar = Boolean(search) || showCategories

  const matches = useMemo(() => {
    const keywords = normalizeArabic(query).split(/\s+/).filter(Boolean)
    return items.filter((item) => {
      if (category !== ALL && item.category !== category && !item.categories?.includes(category)) return false
      if (!keywords.length) return true
      const haystack = normalizeArabic(
        [item.title, item.description, item.category, ...(item.categories ?? [])].join(' '),
      )
      return keywords.every((word) => haystack.includes(word))
    })
  }, [items, category, query])

  const withReset =
    <T,>(setter: (value: T) => void) =>
    (value: T) => {
      setter(value)
      setLimit(PAGE_SIZE)
    }

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setQueryParam(query.trim())
  }

  function resetAll() {
    setQuery('')
    setCategory(ALL)
    setLimit(PAGE_SIZE)
    if (search && new URL(window.location.href).searchParams.has('q')) setQueryParam('')
  }

  return (
    <>
      {showToolbar && (
        <div className="mb-7 flex flex-col gap-3 rounded-2xl border border-line bg-sand p-3 sm:p-4 md:flex-row md:items-center md:gap-4">
          {showCategories && (
            <div className="order-2 min-w-0 flex-1 md:order-1">
              <FilterChips
                options={categories}
                value={category}
                onChange={withReset(setCategory)}
                scrollable
              />
            </div>
          )}
          {search && (
            <form
              role="search"
              aria-label={searchLabel}
              onSubmit={handleSearch}
              className={cn(
                'order-1 md:order-2',
                showCategories ? 'w-full md:w-80 md:shrink-0 lg:w-96' : 'w-full max-w-2xl',
              )}
            >
              <label className="sr-only" htmlFor="archive-search">
                {searchLabel}
              </label>
              <div className="relative">
                <input
                  id="archive-search"
                  type="search"
                  placeholder={searchLabel}
                  value={query}
                  onChange={(event) => withReset(setQuery)(event.target.value)}
                  className="min-h-12 w-full rounded-full border border-wine/40 bg-paper ps-4 pe-13 text-sm text-ink placeholder:text-muted focus:border-wine"
                />
                <button
                  type="submit"
                  aria-label="بحث"
                  className="absolute inset-y-1 end-1 grid aspect-square place-items-center rounded-full bg-wine text-paper transition-colors hover:bg-darkwine"
                >
                  <Icon name="search" size={17} />
                </button>
              </div>
            </form>
          )}
        </div>
      )}

      <p className="mb-5 text-sm text-muted" aria-live="polite">
        {formatArabicNumber(matches.length)} نتيجة
      </p>

      {matches.length ? (
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {matches.slice(0, limit).map((item) => (
            <li key={item.path} className="min-w-0">
              <EditorialCard item={item} mode={cardMode(item, mode)} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="rounded-xl border border-line bg-paper p-5 sm:p-7">
          <p>لا توجد نتائج مطابقة.</p>
          <button type="button" className="button button-outline mt-3" onClick={resetAll}>
            إعادة ضبط البحث والتصفية
          </button>
        </div>
      )}

      {matches.length > limit && (
        <button
          className="button button-outline mt-8"
          type="button"
          onClick={() => setLimit(limit + PAGE_SIZE)}
        >
          {mode === 'event' ? 'تحميل المزيد من الفعاليات' : 'عرض المزيد'}
          <Icon name="down" size={17} />
        </button>
      )}
    </>
  )
}
