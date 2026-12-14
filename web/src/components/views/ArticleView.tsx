import Link from 'next/link'

import { RichContent } from '@/components/content/RichContent'
import { NewsletterForm } from '@/components/forms/NewsletterForm'
import { Icon } from '@/components/ui/Icon'
import { PageBanner } from '@/components/ui/PageBanner'
import { TextLink } from '@/components/ui/TextLink'
import { cn } from '@/lib/cn'
import { home } from '@/lib/content'
import { articleContext } from '@/lib/routes'
import { memberLinks, officialSiteUrl } from '@/lib/site'
import type { PageRecord } from '@/types/content'

const widePages = new Set(['/about', '/membership', '/membership-benefits', '/authors', '/service-fees'])

const membershipLinks = [
  ...memberLinks,
  ['معلومات الرسوم', '/service-fees'],
  ['استمارة اشتراك نشاط السباحة', '/swimming-subscription'],
  ['شارك آراءك واقتراحاتك', '/share'],
] as const

/** Captured content pages: news, events, articles, about, services and taxonomy pages. */
export function ArticleView({ path, page }: { path: string; page: PageRecord }) {
  const { isArticle, isEvent, section, parent } = articleContext(path)
  const isTaxonomy = path.startsWith('/category/') || path.startsWith('/tag/')
  const wide = widePages.has(path) || isTaxonomy
  const officialUrl = `${officialSiteUrl}${path}`

  return (
    <main id="main-content">
      <PageBanner
        title={page.title}
        section={section}
        parent={parent}
        description={isArticle || isEvent ? undefined : page.description}
      />
      <div className={cn('layout-width py-10 md:py-14', !wide && 'max-w-[920px]')}>
        {page.date && (
          <p className="mb-4 flex items-center gap-2 text-sm text-muted">
            <Icon name="calendar" size={17} />
            {page.date}
          </p>
        )}

        {page.body && <RichContent html={page.body} about={path === '/about'} />}

        {page.form && (
          <section aria-label="النموذج" className="mt-6 border border-line bg-sand p-5 md:p-7">
            <p className="mb-3 leading-7">النموذج متاح على الموقع الرسمي للنادي.</p>
            <a href={officialUrl} className="button button-wine">
              {path.endsWith('/join') ? 'سجل الآن' : 'فتح النموذج الرسمي'}
              <Icon name="external" size={17} />
            </a>
          </section>
        )}

        {path === '/membership' && (
          <ul className="mt-5 flex flex-wrap gap-2 border-t border-line pt-5">
            {membershipLinks.map(([label, href]) => (
              <li key={label}>
                <Link className="button button-outline" href={href}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        )}

        {isArticle && (
          <section aria-labelledby="article-newsletter-title" className="mt-8 border border-line bg-sand p-6">
            <h2 id="article-newsletter-title" className="font-display text-3xl font-bold">
              {home.newsletterTitle}
            </h2>
            <p className="mb-4 text-sm leading-7 text-muted">{home.newsletterDescription}</p>
            <NewsletterForm />
          </section>
        )}

        <TextLink href={officialUrl} className="mt-5 text-sm text-wine">
          عرض الصفحة على الموقع الرسمي
        </TextLink>
      </div>
    </main>
  )
}
