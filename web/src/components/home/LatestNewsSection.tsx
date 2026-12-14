import Link from 'next/link'

import { Icon } from '@/components/ui/Icon'
import { Photo } from '@/components/ui/Photo'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { TextLink } from '@/components/ui/TextLink'
import { home } from '@/lib/content'

export function LatestNewsSection() {
  const [lead, ...stories] = home.news

  return (
    <section aria-labelledby="latest-news-title" className="layout-width py-14 md:py-20">
      <SectionTitle
        id="latest-news-title"
        eyebrow="الأخبار"
        title="آخر الأخبار"
        href="/news"
        link="عرض كل الأخبار"
      />
      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-7">
        {lead && (
          <article className="overflow-hidden rounded-2xl border border-line bg-darkwine text-paper">
            <Link
              href={lead.path}
              aria-label={lead.title}
              tabIndex={-1}
              className="block focus-visible:outline-offset-[-4px]"
            >
              <Photo src={lead.src} alt="" className="aspect-[16/9]" />
            </Link>
            <div className="p-5 sm:p-7">
              <time className="text-sm text-goldlight">{lead.date}</time>
              <h3 className="mt-2 font-display text-3xl leading-snug font-bold sm:text-4xl">
                <Link className="hover:underline" href={lead.path}>
                  {lead.title}
                </Link>
              </h3>
              <p className="mt-2 line-clamp-3 text-sm leading-7 text-cream">{lead.description}</p>
              <TextLink href={lead.path} className="mt-3 text-sm text-goldlight">
                اقرأ المزيد
              </TextLink>
            </div>
          </article>
        )}
        <ul className="divide-y divide-line rounded-2xl border border-line bg-paper px-4 sm:px-5">
          {stories.map((item) => (
            <li key={item.path}>
              <Link
                href={item.path}
                className="group grid min-h-20 grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-3 sm:grid-cols-[5rem_minmax(0,1fr)_auto]"
              >
                <Photo
                  src={item.src}
                  alt=""
                  className="hidden aspect-square rounded-lg sm:block"
                  sizes="80px"
                />
                <div className="min-w-0">
                  <time className="text-sm text-muted">{item.date}</time>
                  <h3 className="mt-1 text-base leading-7 font-semibold text-ink group-hover:text-wine group-hover:underline">
                    {item.title}
                  </h3>
                </div>
                <Icon name="arrow" size={17} className="text-wine" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
