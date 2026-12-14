import parse, { Element, type HTMLReactParserOptions } from 'html-react-parser'

import { Photo } from '@/components/ui/Photo'
import { localRoutes } from '@/lib/routes'
import { officialSiteUrl } from '@/lib/site'

import { AboutSection, aboutSectionKinds } from './AboutSection'
import { descendants, textOf } from './dom'

/**
 * Rewrites a captured link: club paths served here stay local, all other club
 * paths hand off to the official site, and external URLs are left untouched.
 */
function rewriteHref(href: string): string {
  const path = href.startsWith(`${officialSiteUrl}/`) ? href.slice(officialSiteUrl.length) : href
  if (!path.startsWith('/') || path.startsWith('//')) return href
  const bare = path.split(/[?#]/, 1)[0] ?? path
  let decoded = bare
  try {
    decoded = decodeURIComponent(bare)
  } catch {
    // Keep the original path when it is not valid percent-encoding.
  }
  return localRoutes.has(decoded) ? path : `${officialSiteUrl}${path}`
}

type RichContentProps = {
  /** Sanitized HTML captured from the official site. */
  html: string
  /** Enables the bespoke About page section layouts. */
  about?: boolean
}

/** Renders captured editorial HTML with optimized images and rewritten links. */
export function RichContent({ html, about = false }: RichContentProps) {
  const options: HTMLReactParserOptions = {
    replace(node) {
      if (!(node instanceof Element)) return

      if (about && node.name === 'section') {
        const [heading] = descendants(node, 'h2')
        const kind = heading ? aboutSectionKinds[textOf(heading)] : undefined
        if (kind) return <AboutSection node={node} kind={kind} />
      }

      if (node.name === 'img') {
        const { src, alt } = node.attribs
        return (
          <Photo
            src={src}
            alt={alt ?? ''}
            className="my-5 aspect-[16/9] bg-sand"
            sizes="(max-width: 700px) 100vw, 800px"
            contain
          />
        )
      }

      if (node.name === 'a' && node.attribs.href) {
        node.attribs.href = rewriteHref(node.attribs.href)
      }

      if (node.name === 'table') {
        node.attribs.class = 'w-full'
      }
    },
  }

  return <div className="source-content">{parse(html, options)}</div>
}
