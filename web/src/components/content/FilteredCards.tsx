'use client'

import { type FormEvent, useEffect, useMemo, useState } from 'react'

import { EditorialCard } from '@/components/ui/EditorialCard'
import { FilterChips } from '@/components/ui/FilterChips'
import { Icon } from '@/components/ui/Icon'
import { formatArabicNumber, normalizeArabic } from '@/lib/text'
import type { Card, CardMode } from '@/types/content'

const ALL = 'الكل'
const UPCOMING = 'القادمة'
const PAST = 'أرشيف الفعاليات'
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
  const [eventTime, setEventTime] = useState(ALL)
  const [query, setQuery] = useState('')
  const [limit, setLimit] = useState(PAGE_SIZE)
  // Resolved after hydration so the static HTML never depends on the build time.
  const [now, setNow] = useState<number | null>(null)

  useEffect(() => {
    // Sync client-only state (current time, ?q= parameter) after hydration.
    /* eslint-disable react-hooks/set-state-in-effect */
    if (mode === 'event') setNow(Date.now())
    if (search) setQuery(new URLSearchParams(window.location.search).get('q') ?? '')
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [search, mode])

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
  const showToolbar = Boolean(search) || showCategories || mode === 'event'

  const matches = useMemo(() => {
    const keywords = normalizeArabic(query).split(/\s+/).filter(Boolean)
    return items.filter((item) => {
      if (category !== ALL && item.category !== category && !item.categories?.includes(category)) return false
      if (eventTime !== ALL) {
        if (now === null || !item.iso) return false
        const upcoming = Date.parse(item.iso) >= now
        if ((eventTime === UPCOMING) !== upcoming) return false
      }
      if (!keywords.length) return true
      const haystack = normalizeArabic(
        [item.title, item.description, item.category, ...(item.categories ?? [])].join(' '),
      )
      return keywords.every((word) => haystack.includes(word))
    })
  }, [items, category, eventTime, now, query])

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
    setEventTime(ALL)
    setLimit(PAGE_SIZE)
    if (search && new URL(window.location.href).searchParams.has('q')) setQueryParam('')
  }

  return (
    <>
      {showToolbar && (
        <div className="mb-7 grid gap-5 rounded-2xl border border-line bg-sand p-4 sm:p-6">
          {search && (
            <form role="search" aria-label={searchLabel} className="max-w-2xl" onSubmit={handleSearch}>
              <label className="mb-2 block text-sm font-semibold" htmlFor="archive-search">
                {searchLabel}
              </label>
              <div className="flex gap-2">
                <input
                  id="archive-search"
                  type="search"
                  placeholder="أدخل كلمة للبحث"
                  value={query}
                  onChange={(event) => withReset(setQuery)(event.target.value)}
                  className="min-h-12 min-w-0 flex-1 rounded-lg border border-wine/50 bg-paper px-3 text-ink placeholder:text-muted sm:px-4"
                />
                <button type="submit" className="button button-wine">
                  <Icon name="search" size={17} />
                  بحث
                </button>
              </div>
            </form>
          )}
          {showCategories && (
            <div>
              <p className="mb-2 text-sm font-semibold">التصنيفات</p>
              <FilterChips options={categories} value={category} onChange={withReset(setCategory)} />
            </div>
          )}
          {mode === 'event' && (
            <div>
              <p className="mb-2 text-sm font-semibold">موعد الفعالية</p>
              <FilterChips
                options={[ALL, UPCOMING, PAST]}
                value={eventTime}
                onChange={withReset(setEventTime)}
                label="موعد الفعالية"
              />
            </div>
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
