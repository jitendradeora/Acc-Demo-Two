import parse, { Element, type HTMLReactParserOptions } from 'html-react-parser'
import { Photo } from './photo'
import { books, pages, programs } from './content'
import { nav, official, publicationsSite } from './site'
import { Icon, Rosette } from './graphics'

const localRoutes = new Set<string>([...nav.map(([, path]) => path), ...Object.keys(pages),
  ...programs.map((item) => item.path), ...books.map((item) => item.path), '/search'])

function descendants(node: Element, tag: string): Element[] {
  return node.children.flatMap((child) => child instanceof Element ? [
    ...(child.name === tag ? [child] : []), ...descendants(child, tag),
  ] : [])
}

function text(node: Element): string {
  return node.children.map((child) => child instanceof Element ? text(child) : child.type === 'text' ? child.data : '').join('').trim()
}

function AuthorByline({ node }: { node: Element }) {
  const image = descendants(node, 'img')[0]?.attribs
  const name = text(descendants(node, 'h3')[0] ?? descendants(node, 'h2')[0] ?? node)
  const bio = descendants(node, 'p').map(text).find(Boolean)
  const link = descendants(node, 'a')[0]
  return <aside className="author-byline my-6 flex items-center gap-3 rounded-xl border border-line bg-sand px-3 py-2.5 sm:px-4">
    {image?.src && <Photo src={image.src} alt="" className="size-11 shrink-0 rounded-full" sizes="44px" />}
    <div className="min-w-0">
      <p className="text-xs font-semibold text-wine">كاتب المقال</p>
      <p className="truncate font-display text-base leading-6 font-bold text-ink">{name.replace(/^كاتب المقال/, '').trim()}</p>
      {bio && <p className="line-clamp-1 text-xs leading-5 text-muted">{bio}</p>}
      {link?.attribs.href && <a href={link.attribs.href}>{text(link)}</a>}
    </div>
  </aside>
}

function RelatedStories({ node }: { node: Element }) {
  const heading = descendants(node, 'h2').concat(descendants(node, 'h3')).map(text).find((value) => value.includes('ذات صلة')) ?? 'ذات صلة'
  const stories = descendants(node, 'a').filter((link) => link.attribs.href && descendants(link, 'img').length)
  const quote = descendants(node, 'p').map(text).find(Boolean)
  const note = descendants(node, 'span').map(text).find((value) => value.startsWith('—') || value.startsWith('–'))
  return <section className="related-stories my-8">
    <h2 className="mb-4 border-b border-line pb-3 font-display text-2xl font-bold text-ink md:text-3xl">{heading}</h2>
    <div className="grid gap-3 sm:grid-cols-2">
      {stories.map((link) => {
        const image = descendants(link, 'img')[0]?.attribs
        const title = descendants(link, 'h4').concat(descendants(link, 'h3')).map(text).find(Boolean) ?? text(link)
        const meta = descendants(link, 'span').map(text).filter(Boolean)
        const date = meta.find((value) => /\d/.test(value))
        const category = meta.find((value) => value !== date)
        return <a className="related-card group flex items-stretch gap-3 rounded-xl border border-line bg-paper p-2.5 no-underline transition hover:border-wine" href={link.attribs.href} key={link.attribs.href}>
          {image?.src && <Photo src={image.src} alt="" className="size-[4.5rem] shrink-0 rounded-lg" sizes="72px" />}
          <span className="flex min-w-0 flex-col justify-center py-0.5">
            {category && <span className="text-xs font-semibold text-wine">{category}</span>}
            <span className="line-clamp-2 font-display text-base leading-6 font-bold text-ink group-hover:underline">{title}</span>
            {date && <span className="mt-1 text-xs text-muted">{date}</span>}
          </span>
        </a>
      })}
    </div>
    {quote && <blockquote className="mt-4"><p>{quote}</p>{note && <span>{note}</span>}</blockquote>}
  </section>
}

function AboutSection({ node, kind }: { node: Element; kind: 'team' | 'history' | 'beginnings' }) {
  const heading = text(descendants(node, 'h2')[0])
  const headings = descendants(node, 'h3').map(text)
  const paragraphs = descendants(node, 'p').map(text)
  const images = descendants(node, 'img').map(({ attribs }) => attribs)
  if (kind === 'beginnings') return <section className="my-0 grid overflow-hidden rounded-2xl border border-line bg-paper md:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)]">
    <div className="self-center p-5 sm:p-8 lg:p-10">
      <span aria-hidden="true" className="block h-1 w-12 rounded-full bg-gold" />
      <h2 className="text-ink">{heading}</h2>
      {paragraphs.map((paragraph) => <p key={paragraph} className="leading-8 text-muted">{paragraph}</p>)}
    </div>
    {images[0] && <Photo src={images[0].src} alt={images[0].alt ?? ''} className="aspect-[4/3] bg-beige md:aspect-auto md:min-h-72" contain />}
  </section>
  return <section className="mt-12 rounded-2xl border border-line bg-sand p-5 sm:p-8 lg:p-10">
    <div className="mb-6 max-w-3xl"><h2 className="mt-0 text-ink">{heading}</h2><p className="leading-8 text-muted">{paragraphs[0]}</p></div>
    {kind === 'team' ? <div className="grid grid-cols-1 gap-4 sm:grid-cols-6 sm:gap-5">
      {headings.map((name, i) => <article key={name} className={`relative isolate overflow-hidden rounded-xl border border-line bg-paper text-center ${i < 2 ? 'sm:col-span-3' : 'sm:col-span-2'}`}>
        <div className={`relative grid place-items-center overflow-hidden bg-linear-to-b from-beige to-sand py-6 ${i < 2 ? 'sm:py-8' : ''}`}>
          <Rosette className="pointer-events-none absolute -end-8 -bottom-14 size-44 text-gold opacity-40" />
          <Photo src={images[i]?.src} alt="" className={`aspect-square rounded-full border-4 border-paper bg-paper shadow-sm [&_img]:object-[center_25%] ${i < 2 ? 'w-36 sm:w-44' : 'w-32'}`} sizes={i < 2 ? '176px' : '128px'} />
        </div>
        <div className="px-4 pt-3 pb-5"><h3 className="mt-0 mb-1 text-ink">{name}</h3><p className="my-0 text-sm font-semibold text-wine">{paragraphs[i + 1]}</p></div>
      </article>)}
    </div> : <>
      <ol className="m-0 grid list-none gap-0 border-s border-wine/40">
        {headings.map((title, i) => <li key={title} className="relative ms-0 mb-0 pb-5 ps-5 last:pb-0 sm:ps-8">
          <span aria-hidden="true" className="absolute -start-[8px] top-7 size-4 rounded-full border-2 border-sand bg-wine" />
          <article className="grid items-stretch overflow-hidden rounded-xl border border-line bg-paper md:grid-cols-[minmax(0,1fr)_minmax(0,.42fr)]">
            <div className="p-4 sm:p-6"><h3 className="mt-0 text-ink">{title}</h3><p className="mb-0 leading-8 text-muted">{paragraphs[i + 1]}</p></div>
            {images[i] && <Photo src={images[i].src} alt={images[i].alt ?? ''} className="aspect-[16/9] md:aspect-auto md:min-h-36" sizes="(max-width: 767px) 90vw, 24vw" />}
          </article>
        </li>)}
      </ol>
      {paragraphs[headings.length + 1] && <p className="mb-0 flex items-start gap-3 rounded-xl border border-line bg-paper p-4 leading-8 text-wine"><Icon name="spark" className="mt-1 shrink-0" size={20} />{paragraphs[headings.length + 1]}</p>}
    </>}
  </section>
}

export function Source({ body, about = false }: { body: string; about?: boolean }) {
  const options: HTMLReactParserOptions = {
    replace(node) {
      if (!(node instanceof Element)) return
      if (about && node.name === 'section') {
        const firstHeading = descendants(node, 'h2')[0]
        const title = firstHeading && text(firstHeading)
        const kind = title === 'مجلس الإدارة' ? 'team' : title === 'تاريخ النادي' ? 'history' : title === 'البدايات' ? 'beginnings' : undefined
        if (kind) return <AboutSection node={node} kind={kind} />
      }
      const className = node.attribs.class ?? ''
      if (className.split(/\s+/).includes('source-panel') && text(node).includes('كاتب المقال')) return <AuthorByline node={node} />
      if (node.name === 'aside' && text(node).includes('ذات صلة')) return <RelatedStories node={node} />
      if (node.name === 'img') {
        const { src, alt } = node.attribs
        return <Photo src={src} alt={alt ?? ''} className="my-5 aspect-[16/9] bg-sand" sizes="(max-width: 700px) 100vw, 800px" contain />
      }
      if (node.name === 'a') {
        const href = node.attribs.href
        if (!href) return
        const path = href.startsWith(`${official}/`) ? href.slice(official.length) : href
          if (path.startsWith('/') && !path.startsWith('//')) {
          const bare = path.split(/[?#]/, 1)[0]
          let decoded = bare
          try { decoded = decodeURIComponent(bare) } catch { /* retain the original link */ }
          if (decoded === '/publications') {
            node.attribs.href = publicationsSite
            node.attribs.target = '_blank'
            node.attribs.rel = 'noreferrer'
          } else node.attribs.href = localRoutes.has(decoded) ? path : `${official}${path}`
        }
      }
      if (node.name === 'table') {
        node.attribs.class = 'w-full'
      }
    },
  }
  return <div className="source-content">{parse(body, options)}</div>
}
