import { type Element } from 'html-react-parser'

import { Photo } from '@/components/ui/Photo'
import { SmartLink } from '@/components/ui/SmartLink'

import { descendants, textOf } from './dom'

type AuthorBylineProps = {
  node: Element
  rewriteHref: (href: string) => string
}

/** Compact author card built from the captured "كاتب المقال" panel. */
export function AuthorByline({ node, rewriteHref }: AuthorBylineProps) {
  const image = descendants(node, 'img')[0]?.attribs
  const nameNode = descendants(node, 'h3')[0] ?? descendants(node, 'h2')[0]
  const name = nameNode ? textOf(nameNode) : ''
  const bio = descendants(node, 'p').map(textOf).find(Boolean)
  const link = descendants(node, 'a')[0]
  const href = link?.attribs.href ? rewriteHref(link.attribs.href) : undefined

  return (
    <aside
      aria-label="كاتب المقال"
      className="my-8 flex flex-wrap items-center gap-3 rounded-xl border border-line bg-sand px-3 py-3 sm:gap-4 sm:px-4"
    >
      {image?.src && (
        <Photo
          src={image.src}
          alt=""
          className="size-12 shrink-0 rounded-full border-2 border-paper bg-paper shadow-sm"
          sizes="48px"
          contain
        />
      )}
      <div className="min-w-0 flex-1 leading-6">
        <span className="block text-xs font-semibold text-wine">كاتب المقال</span>
        <span className="block truncate font-display text-lg font-bold text-ink">{name}</span>
        {bio && <span className="line-clamp-1 text-xs text-muted">{bio}</span>}
      </div>
      {href && link && (
        <SmartLink
          href={href}
          className="ms-auto min-h-9 shrink-0 rounded-full border border-wine/40 px-3 text-xs font-semibold text-wine no-underline transition-colors hover:bg-wine hover:text-paper"
        >
          {textOf(link)}
        </SmartLink>
      )}
    </aside>
  )
}
