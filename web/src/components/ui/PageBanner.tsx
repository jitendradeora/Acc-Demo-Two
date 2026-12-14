import Link from 'next/link'

import { Icon } from './Icon'
import { Photo } from './Photo'
import { Rosette } from './Rosette'

type PageBannerProps = {
  title: string
  description?: string
  /** Breadcrumb label for the current section. */
  section?: string
  /** When set, the section label links back to this listing. */
  parent?: string
  image?: string
}

/** Inner-page hero with breadcrumb, page title and optional lead paragraph. */
export function PageBanner({ title, description, section, parent, image }: PageBannerProps) {
  return (
    <section className="relative isolate overflow-hidden border-b border-line bg-sand text-wine">
      {image && (
        <Photo
          src={image}
          alt=""
          className="pointer-events-none absolute inset-y-0 left-0 hidden w-[42%] opacity-35 md:block"
          sizes="42vw"
        />
      )}
      <div className="absolute inset-0 bg-linear-to-l from-sand via-sand/95 to-goldlight/50" />
      <Rosette className="pointer-events-none absolute -top-34 -left-18 size-[420px] text-gold opacity-30" />
      <div className="layout-width relative py-12 md:py-16">
        <nav aria-label="مسار الصفحة" className="mb-4 text-sm text-wine">
          <ol className="flex items-center gap-2">
            <li>
              <Link href="/" className="inline-flex min-h-11 items-center hover:underline">
                الرئيسية
              </Link>
            </li>
            <li aria-hidden="true" className="flex">
              <Icon name="arrow" size={12} />
            </li>
            <li>
              {parent ? (
                <Link href={parent} className="inline-flex min-h-11 items-center hover:underline">
                  {section}
                </Link>
              ) : (
                <span aria-current="page">{section ?? title}</span>
              )}
            </li>
          </ol>
        </nav>
        <h1 className="max-w-4xl font-display text-[clamp(2.8rem,6vw,5rem)] leading-[1.22] font-bold text-ink">
          {title}
        </h1>
        {description && (
          <p className="mt-3 line-clamp-3 max-w-2xl text-base leading-8 text-muted md:text-lg">
            {description}
          </p>
        )}
      </div>
    </section>
  )
}
