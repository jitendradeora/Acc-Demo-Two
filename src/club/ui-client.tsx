import type { ReactNode } from 'react'
import { Icon } from './graphics'
import { Photo } from './photo'
import type { Card } from './site'

export function TextLink({ href, children, className = '' }: { href: string; children: ReactNode; className?: string }) {
  return <a href={href} className={`group inline-flex min-h-11 w-fit items-center gap-2 font-semibold hover:underline hover:underline-offset-4 ${className}`}>{children}<Icon name="arrow" size={17} className="transition-transform group-hover:-translate-x-1 motion-reduce:transition-none" /></a>
}

export function EditorialCard({ item, mode = 'news', featured = false }: { item: Card; mode?: 'news' | 'event' | 'book'; featured?: boolean }) {
  return <article className={`group flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-line bg-paper shadow-[0_8px_26px_#005c6810] transition hover:border-gold ${featured ? 'md:grid md:grid-cols-[1.3fr_1fr]' : ''}`}>
    {item.src && <a href={item.path} aria-label={item.title} className="relative block">
      <Photo src={item.src} alt="" className={`${mode === 'book' ? 'aspect-[4/4.5] bg-beige' : featured ? 'aspect-[4/3] h-full md:aspect-auto md:min-h-80' : 'aspect-[16/10]'} [&_img]:group-hover:scale-[1.035]`} contain={mode === 'book'} />
      {item.category && <span className="absolute right-3 bottom-3 rounded-full bg-goldlight px-3 py-1.5 text-xs font-semibold text-ink">{item.category}</span>}
    </a>}
    <div className="flex min-w-0 flex-1 flex-col items-start p-5 md:p-6">
      {item.date && <time dateTime={item.iso || undefined} className="mb-2 flex items-center gap-2 text-sm text-muted"><Icon name="calendar" size={16} />{item.date}</time>}
      <h3 className={`font-display leading-[1.36] font-bold text-ink ${featured ? 'text-3xl md:text-4xl' : 'text-2xl'}`}><a href={item.path} className="hover:underline hover:underline-offset-4">{item.title}</a></h3>
      {item.description && <p className="mt-2 mb-3 line-clamp-3 w-full text-sm leading-7 text-muted">{item.description}</p>}
      <TextLink href={item.path} className="mt-auto text-sm text-wine">{mode === 'event' ? 'سجل الآن' : mode === 'book' ? 'عرض المنشور' : 'اقرأ المزيد'}</TextLink>
    </div>
  </article>
}
