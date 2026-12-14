import Link from 'next/link'

import { Icon } from '@/components/ui/Icon'
import { Photo } from '@/components/ui/Photo'
import { TextLink } from '@/components/ui/TextLink'
import type { Card } from '@/types/content'

type RelatedArticlesProps = {
  title: string
  items: Card[]
  /** Listing page for the "view all" link. */
  href: string
  linkLabel: string
}

/** Grid of related entries shown at the end of a detail page. */
export function RelatedArticles({ title, items, href, linkLabel }: RelatedArticlesProps) {
  if (!items.length) return null

  return (
    <section aria-labelledby="related-title" className="mt-12 border-t border-line pt-8">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <h2 id="related-title" className="font-display text-3xl leading-tight font-bold text-ink md:text-4xl">
          {title}
        </h2>
        <TextLink href={href} className="text-sm text-wine">
          {linkLabel}
        </TextLink>
      </div>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <li key={item.path} className="min-w-0">
            <article className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-line bg-paper transition hover:border-gold hover:shadow-[0_8px_26px_#005c6814]">
              <Photo
                src={item.src}
                alt=""
                className="aspect-[16/10] [&_img]:group-hover:scale-[1.035]"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 300px"
              />
              <div className="flex flex-1 flex-col gap-2 p-4">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
                  {item.category && (
                    <span className="rounded-full bg-goldlight px-2.5 py-1 font-semibold text-ink">
                      {item.category}
                    </span>
                  )}
                  {item.date && (
                    <time dateTime={item.iso || undefined} className="inline-flex items-center gap-1.5">
                      <Icon name="calendar" size={14} className="text-wine" />
                      {item.date}
                    </time>
                  )}
                </div>
                <h3 className="line-clamp-2 font-display text-xl leading-snug font-bold text-ink">
                  {/* The stretched link makes the whole card clickable with a single tab stop. */}
                  <Link
                    href={item.path}
                    className="group-hover:underline group-hover:underline-offset-4 after:absolute after:inset-0"
                  >
                    {item.title}
                  </Link>
                </h3>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </section>
  )
}
