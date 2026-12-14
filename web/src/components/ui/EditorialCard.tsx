import Link from 'next/link'

import { cn } from '@/lib/cn'
import type { Card, CardMode } from '@/types/content'

import { Icon } from './Icon'
import { Photo } from './Photo'
import { TextLink } from './TextLink'

const ctaLabel: Record<CardMode, string> = {
  news: 'اقرأ المزيد',
  event: 'سجل الآن',
  book: 'عرض المنشور',
}

type EditorialCardProps = {
  item: Card
  mode?: CardMode
  featured?: boolean
}

export function EditorialCard({ item, mode = 'news', featured = false }: EditorialCardProps) {
  const imageFrame =
    mode === 'book'
      ? 'aspect-[4/4.5] bg-beige'
      : featured
        ? 'aspect-[4/3] h-full md:aspect-auto md:min-h-80'
        : 'aspect-[16/10]'

  return (
    <article
      className={cn(
        'group flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-line bg-paper shadow-[0_8px_26px_#005c6810] transition hover:border-gold',
        featured && 'md:grid md:grid-cols-[1.3fr_1fr]',
      )}
    >
      {item.src && (
        <Link href={item.path} aria-label={item.title} tabIndex={-1} className="relative block">
          <Photo
            src={item.src}
            alt=""
            className={cn(imageFrame, '[&_img]:group-hover:scale-[1.035]')}
            contain={mode === 'book'}
          />
          {item.category && (
            <span className="absolute right-3 bottom-3 rounded-full bg-goldlight px-3 py-1.5 text-xs font-semibold text-ink">
              {item.category}
            </span>
          )}
        </Link>
      )}
      <div className="flex min-w-0 flex-1 flex-col items-start p-5 md:p-6">
        {item.date && (
          <time dateTime={item.iso || undefined} className="mb-2 flex items-center gap-2 text-sm text-muted">
            <Icon name="calendar" size={16} />
            {item.date}
          </time>
        )}
        <h3
          className={cn(
            'font-display leading-[1.36] font-bold text-ink',
            featured ? 'text-3xl md:text-4xl' : 'text-2xl',
          )}
        >
          <Link href={item.path} className="hover:underline hover:underline-offset-4">
            {item.title}
          </Link>
        </h3>
        {item.description && (
          <p className="mt-2 mb-3 line-clamp-3 w-full text-sm leading-7 text-muted">{item.description}</p>
        )}
        <TextLink href={item.path} className="mt-auto text-sm text-wine">
          {ctaLabel[mode]}
        </TextLink>
      </div>
    </article>
  )
}
