import parse, { type DOMNode, domToReact, Element, type HTMLReactParserOptions } from 'html-react-parser'

import { Icon } from '@/components/ui/Icon'
import { Photo } from '@/components/ui/Photo'
import { localRoutes } from '@/lib/routes'
import { officialSiteUrl, publicationsSiteUrl } from '@/lib/site'

import { AboutSection, aboutSectionKinds } from './AboutSection'
import { AuthorByline } from './AuthorByline'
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
  if (decoded === '/publications') return publicationsSiteUrl
  return localRoutes.has(decoded) ? path : `${officialSiteUrl}${path}`
}

const elementChildren = (node: Element) => node.children.filter((child) => child instanceof Element)

/** The captured page repeats its breadcrumb (Home › Section › Title) before the article body. */
function isCapturedBreadcrumbStart(node: Element): boolean {
  const [first] = elementChildren(node)
  return first?.name === 'a' && first.attribs.href === '/' && textOf(first) === 'الرئيسية'
}

/** A row of bare spans (category, date, author) captured above the article image. */
function isMetaRow(node: Element): boolean {
  const children = elementChildren(node)
  return (
    node.name === 'div' &&
    children.length >= 2 &&
    children.length <= 4 &&
    children.length === node.children.length &&
    children.every((child) => child.name === 'span' && child.children.every((c) => !(c instanceof Element)))
  )
}

function ArticleMeta({ node }: { node: Element }) {
  const [category, date, author] = elementChildren(node).map(textOf)
  return (
    <div className="mb-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted">
      {category && (
        <span className="rounded-full bg-goldlight px-3 py-1 text-xs font-semibold text-ink">{category}</span>
      )}
      {date && (
        <span className="inline-flex items-center gap-1.5">
          <Icon name="calendar" size={16} className="text-wine" />
          {date}
        </span>
      )}
      {author && (
        <span className="inline-flex items-center gap-1.5">
          <Icon name="pen" size={16} className="text-wine" />
          {author}
        </span>
      )}
    </div>
  )
}

type RichContentProps = {
  /** Sanitized HTML captured from the official site. */
  html: string
  /** Enables the bespoke About page section layouts. */
  about?: boolean
}

/**
 * Renders captured editorial HTML: optimized images, rewritten links, a compact
 * author byline and a tidy meta row. The captured "related" aside and the empty
 * share widget are dropped; related content is rendered from data by the page.
 */
export function RichContent({ html, about = false }: RichContentProps) {
  const options: HTMLReactParserOptions = {
    replace(node) {
      if (!(node instanceof Element)) return

      if (about && node.name === 'section') {
        const [heading] = descendants(node, 'h2')
        const kind = heading ? aboutSectionKinds[textOf(heading)] : undefined
        if (kind) return <AboutSection node={node} kind={kind} />
      }

      if (node.name === 'aside' && textOf(node).includes('ذات صلة')) return <></>
      if (node.name === 'div' && textOf(node) === 'مشاركة:') return <></>

      const classes = (node.attribs.class ?? '').split(/\s+/)
      if (classes.includes('source-panel') && textOf(node).includes('كاتب المقال')) {
        return <AuthorByline node={node} rewriteHref={rewriteHref} />
      }

      if (node.name === 'div' && isCapturedBreadcrumbStart(node)) {
        const firstBlock = node.children.findIndex(
          (child) => child instanceof Element && child.name === 'div',
        )
        const rest = firstBlock === -1 ? [] : node.children.slice(firstBlock)
        return <div>{domToReact(rest as DOMNode[], options)}</div>
      }

      if (isMetaRow(node)) return <ArticleMeta node={node} />

      if (node.name === 'img') {
        const { src, alt } = node.attribs
        return (
          <Photo
            src={src}
            alt={alt ?? ''}
            className="my-5 aspect-[16/9] rounded-xl bg-sand"
            sizes="(max-width: 700px) 100vw, 860px"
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
