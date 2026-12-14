import { type Element } from 'html-react-parser'

import { Icon } from '@/components/ui/Icon'
import { Photo } from '@/components/ui/Photo'
import { Rosette } from '@/components/ui/Rosette'
import { cn } from '@/lib/cn'

import { descendants, textOf } from './dom'

export type AboutSectionKind = 'team' | 'history' | 'beginnings'

/** Maps the captured "About" section headings to their bespoke layouts. */
export const aboutSectionKinds: Record<string, AboutSectionKind> = {
  'مجلس الإدارة': 'team',
  'تاريخ النادي': 'history',
  البدايات: 'beginnings',
}

type AboutSectionProps = { node: Element; kind: AboutSectionKind }

/** Re-lays out a captured About page section (beginnings, board members, timeline). */
export function AboutSection({ node, kind }: AboutSectionProps) {
  const [headingNode] = descendants(node, 'h2')
  const heading = headingNode ? textOf(headingNode) : ''
  const headings = descendants(node, 'h3').map(textOf)
  const paragraphs = descendants(node, 'p').map(textOf)
  const images = descendants(node, 'img').map(({ attribs }) => attribs)

  if (kind === 'beginnings') {
    const [image] = images
    return (
      <section className="my-0 grid overflow-hidden rounded-2xl border border-line bg-paper md:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)]">
        <div className="self-center p-5 sm:p-8 lg:p-10">
          <span aria-hidden="true" className="block h-1 w-12 rounded-full bg-gold" />
          <h2 className="text-ink">{heading}</h2>
          {paragraphs.map((paragraph) => (
            <p key={paragraph} className="leading-8 text-muted">
              {paragraph}
            </p>
          ))}
        </div>
        {image && (
          <Photo
            src={image.src}
            alt={image.alt ?? ''}
            className="aspect-[4/3] bg-beige md:aspect-auto md:min-h-72"
            contain
          />
        )}
      </section>
    )
  }

  const closingNote = paragraphs[headings.length + 1]

  return (
    <section className="mt-12 rounded-2xl border border-line bg-sand p-5 sm:p-8 lg:p-10">
      <div className="mb-6 max-w-3xl">
        <h2 className="mt-0 text-ink">{heading}</h2>
        <p className="leading-8 text-muted">{paragraphs[0]}</p>
      </div>

      {kind === 'team' ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-6 sm:gap-5">
          {headings.map((name, i) => {
            const lead = i < 2
            return (
              <article
                key={name}
                className={cn(
                  'relative isolate overflow-hidden rounded-xl border border-line bg-paper text-center',
                  lead ? 'sm:col-span-3' : 'sm:col-span-2',
                )}
              >
                <div
                  className={cn(
                    'relative grid place-items-center overflow-hidden bg-linear-to-b from-beige to-sand py-6',
                    lead && 'sm:py-8',
                  )}
                >
                  <Rosette className="pointer-events-none absolute -end-8 -bottom-14 size-44 text-gold opacity-40" />
                  <Photo
                    src={images[i]?.src}
                    alt=""
                    className={cn(
                      'aspect-square rounded-full border-4 border-paper bg-paper shadow-sm [&_img]:object-[center_25%]',
                      lead ? 'w-36 sm:w-44' : 'w-32',
                    )}
                    sizes={lead ? '176px' : '128px'}
                  />
                </div>
                <div className="px-4 pt-3 pb-5">
                  <h3 className="mt-0 mb-1 text-ink">{name}</h3>
                  <p className="my-0 text-sm font-semibold text-wine">{paragraphs[i + 1]}</p>
                </div>
              </article>
            )
          })}
        </div>
      ) : (
        <>
          <ol className="m-0 grid list-none gap-0 border-s border-wine/40">
            {headings.map((title, i) => {
              const image = images[i]
              return (
                <li key={title} className="relative ms-0 mb-0 ps-5 pb-5 last:pb-0 sm:ps-8">
                  <span
                    aria-hidden="true"
                    className="absolute -start-[8px] top-7 size-4 rounded-full border-2 border-sand bg-wine"
                  />
                  <article className="grid items-stretch overflow-hidden rounded-xl border border-line bg-paper md:grid-cols-[minmax(0,1fr)_minmax(0,.42fr)]">
                    <div className="p-4 sm:p-6">
                      <h3 className="mt-0 text-ink">{title}</h3>
                      <p className="mb-0 leading-8 text-muted">{paragraphs[i + 1]}</p>
                    </div>
                    {image && (
                      <Photo
                        src={image.src}
                        alt={image.alt ?? ''}
                        className="aspect-[16/9] md:aspect-auto md:min-h-36"
                        sizes="(max-width: 767px) 90vw, 24vw"
                      />
                    )}
                  </article>
                </li>
              )
            })}
          </ol>
          {closingNote && (
            <p className="mb-0 flex items-start gap-3 rounded-xl border border-line bg-paper p-4 leading-8 text-wine">
              <Icon name="spark" className="mt-1 shrink-0" size={20} />
              {closingNote}
            </p>
          )}
        </>
      )}
    </section>
  )
}
