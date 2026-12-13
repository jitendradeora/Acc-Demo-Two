'use client'

import { type FormEvent, type ReactNode, useEffect, useRef, useState } from 'react'
import { Icon } from './graphics'
import { Photo } from './photo'
import type { Card } from './site'
import { official } from './site'
import { EditorialCard } from './ui-client'

function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const prior = document.activeElement as HTMLElement | null
    const dialog = ref.current
    dialog?.showModal()
    return () => { dialog?.close(); prior?.focus() }
  }, [])
  return <dialog ref={ref} aria-label={title} onCancel={onClose} onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
    className="fixed inset-0 m-auto max-h-[90dvh] w-[min(92vw,850px)] overflow-auto border border-gold bg-paper text-ink shadow-2xl backdrop:bg-darkwine/80">
    <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-2">
      <h2 className="font-display text-xl font-bold text-wine">{title}</h2><button type="button" autoFocus className="icon-button text-wine" onClick={onClose} aria-label="إغلاق"><Icon name="close" /></button>
    </div>{children}
  </dialog>
}

export function VideoButton({ label }: { label: string }) {
  const [open, setOpen] = useState(false)
  return <>
    <button type="button" onClick={() => setOpen(true)} className="group inline-flex min-h-11 items-center gap-2.5 text-start text-sm font-medium text-darkwine hover:underline hover:underline-offset-4">
      <span className="grid size-8 shrink-0 place-items-center rounded-full border border-wine/50 text-wine transition-colors group-hover:bg-wine group-hover:text-paper"><Icon name="play" size={13} /></span>{label}
    </button>
    {open && <Modal title={label} onClose={() => setOpen(false)}><iframe className="aspect-video w-full" title={label} src="https://www.youtube-nocookie.com/embed/DQ_r9x_qGz8?autoplay=1" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen /><a className="m-3 inline-flex min-h-11 items-center text-sm text-wine underline" href="https://youtu.be/DQ_r9x_qGz8">مشاهدة على يوتيوب</a></Modal>}
  </>
}

export function NewsletterForm() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    setStatus('loading')
    setMessage('')
    try {
      const email = new FormData(form).get('email')
      const response = await fetch('/club-api/newsletter', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email }) })
      const result = await response.json()
      if (!response.ok || result.success !== true) throw new Error(result.message)
      setStatus('success')
      setMessage('تم الاشتراك بنجاح!')
      form.reset()
    } catch (error) {
      setStatus('error')
      setMessage(error instanceof Error && /^[\u0600-\u06ff]/.test(error.message)
        ? error.message : 'تعذر الاشتراك الآن. يرجى المحاولة مجدداً.')
    }
  }
  return <form onSubmit={submit} className="min-w-0">
    <label className="mb-2 block text-sm font-medium" htmlFor="newsletter-email">البريد الإلكتروني</label>
    <div className="flex flex-wrap gap-2 sm:flex-nowrap">
      <input className="min-h-12 w-full min-w-0 flex-1 border border-gold bg-paper px-4 text-ink placeholder:text-muted" id="newsletter-email" name="email" type="email" maxLength={254} autoComplete="email" required dir="ltr" placeholder="بريدك الإلكتروني" />
      <button type="submit" className="button button-gold shrink-0" disabled={status === 'loading'}>{status === 'loading' ? 'جاري الاشتراك...' : 'اشترك الآن'}<Icon name="arrow" size={16} /></button>
    </div>
    {message && <p className="mt-3 text-sm" role={status === 'error' ? 'alert' : 'status'}>{message}{status === 'error' && <> <a href={`${official}/news/3471`} className="underline underline-offset-3">اشترك عبر الموقع الرسمي</a></>}</p>}
  </form>
}

function Filters({ filters, current, set, label = 'التصنيفات' }: { filters: string[]; current: string; set: (value: string) => void; label?: string }) {
  return <div role="group" aria-label={label} className="flex flex-wrap gap-2">{filters.map((value) => <button type="button" key={value} aria-pressed={current === value} onClick={() => set(value)}
    className="min-h-11 rounded-full border border-line bg-paper px-4 text-sm font-semibold text-wine transition hover:border-wine aria-pressed:border-wine aria-pressed:bg-wine aria-pressed:text-paper">{value}</button>)}</div>
}

const all = 'الكل'
function normalize(value: string) {
  return value.normalize('NFKC').replace(/[\u064b-\u065f\u0670\u0640]/g, '').replace(/[آأإ]/g, 'ا').replace(/ى/g, 'ي').toLocaleLowerCase().trim()
}

export function FilteredCards({ items, mode = 'news', search }: { items: Card[]; mode?: 'news' | 'event' | 'book'; search?: 'news' | 'events' | 'site' }) {
  const [category, setCategory] = useState(all)
  const [eventTime, setEventTime] = useState(all)
  const [query, setQuery] = useState('')
  const [limit, setLimit] = useState(12)
  const [now, setNow] = useState<number | null>(null)
  useEffect(() => {
    if (mode === 'event') setNow(Date.now())
    if (search) setQuery(new URLSearchParams(window.location.search).get('q') ?? '')
  }, [search, mode])
  const categories = [all, ...Array.from(new Set(items.flatMap((item) => [item.category, ...(item.categories ?? [])]).filter((item): item is string => !!item)))]
  const searchLabel = search === 'events' ? 'البحث في الفعاليات' : search === 'news' ? 'البحث في الأخبار' : 'البحث في الموقع'
  const showCategories = search !== 'site' && categories.length > 1
  const select = (setter: (value: string) => void) => (value: string) => { setter(value); setLimit(12) }
  const keywords = normalize(query).split(/\s+/).filter(Boolean)
  const matches = items.filter((item) => (category === all || item.category === category || item.categories?.includes(category)) &&
    (eventTime === all || (now !== null && item.iso && (eventTime === 'القادمة' ? Date.parse(item.iso) >= now : Date.parse(item.iso) < now))) &&
    keywords.every((word) => normalize([item.title, item.description, item.category, ...(item.categories ?? [])].join(' ')).includes(word)))
  return <>
    {(search || showCategories || mode === 'event') && <div className="mb-7 grid gap-5 rounded-2xl border border-line bg-sand p-4 sm:p-6">
    {search && <form role="search" aria-label={searchLabel} className="max-w-2xl" onSubmit={(e) => {
      e.preventDefault()
      const url = new URL(window.location.href)
      if (query.trim()) url.searchParams.set('q', query.trim()); else url.searchParams.delete('q')
      window.history.replaceState(null, '', url)
    }}><label className="mb-2 block text-sm font-semibold" htmlFor="archive-search">{searchLabel}</label>
      <div className="flex gap-2">
        <input id="archive-search" type="search" placeholder="أدخل كلمة للبحث" value={query} onChange={(e) => select(setQuery)(e.target.value)} className="min-h-12 min-w-0 flex-1 rounded-lg border border-wine/50 bg-paper px-3 text-ink placeholder:text-muted sm:px-4" />
        <button type="submit" className="button button-wine"><Icon name="search" size={17} />بحث</button>
      </div></form>}
    {showCategories && <div><p className="mb-2 text-sm font-semibold">التصنيفات</p><Filters filters={categories} current={category} set={select(setCategory)} /></div>}
    {mode === 'event' && <div><p className="mb-2 text-sm font-semibold">موعد الفعالية</p><Filters filters={[all, 'القادمة', 'أرشيف الفعاليات']} current={eventTime} set={select(setEventTime)} label="موعد الفعالية" /></div>}
    </div>}
    <p className="mb-5 text-sm text-muted" aria-live="polite">{new Intl.NumberFormat('ar-AE').format(matches.length)} نتيجة</p>
    {matches.length ? <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{matches.slice(0, limit).map((item) => <EditorialCard item={item} mode={item.path.startsWith('/events/') ? 'event' : item.path.startsWith('/publications/') ? 'book' : mode} key={item.path} />)}</div>
      : <div className="rounded-xl border border-line bg-paper p-5 sm:p-7"><p>لا توجد نتائج مطابقة.</p><button type="button" className="button button-outline mt-3" onClick={() => {
        setQuery(''); setCategory(all); setEventTime(all); setLimit(12)
        const url = new URL(window.location.href)
        if (search && url.searchParams.has('q')) { url.searchParams.delete('q'); window.history.replaceState(null, '', url) }
      }}>إعادة ضبط البحث والتصفية</button></div>}
    {matches.length > limit && <button className="button button-outline mt-8" type="button" onClick={() => setLimit(limit + 12)}>{mode === 'event' ? 'تحميل المزيد من الفعاليات' : 'عرض المزيد'}<Icon name="down" size={17} /></button>}
  </>
}

type GalleryItem = { title: string; src: string; category: string; alt?: string }
export function Gallery({ items }: { items: GalleryItem[] }) {
  const [category, setCategory] = useState(all)
  const [item, setItem] = useState<GalleryItem | null>(null)
  return <>
    <div className="mb-7"><Filters filters={[all, ...Array.from(new Set(items.map((image) => image.category)))]} current={category} set={setCategory} /></div>
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.filter((image) => category === all || category === image.category).map((image) => <button type="button" key={image.title} onClick={() => setItem(image)} className="group border border-line bg-paper text-start hover:border-gold">
        <Photo src={image.src} alt={image.alt ?? image.title} className="aspect-[4/3] [&_img]:group-hover:scale-105" />
        <div className="flex items-center justify-between gap-4 p-4 text-wine"><div><span className="text-sm text-muted">{image.category}</span><h2 className="font-display text-2xl font-bold">{image.title}</h2></div><Icon name="expand" /></div>
      </button>)}
    </div>{item && <Modal title={item.title} onClose={() => setItem(null)}><Photo src={item.src} alt={item.alt ?? item.title} className="h-[min(65dvh,620px)]" sizes="85vw" contain /></Modal>}
  </>
}
