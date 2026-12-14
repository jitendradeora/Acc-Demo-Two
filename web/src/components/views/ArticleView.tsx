import { RelatedArticles } from '@/components/content/RelatedArticles'
import { RichContent } from '@/components/content/RichContent'
import { NewsletterForm } from '@/components/forms/NewsletterForm'
import { Icon } from '@/components/ui/Icon'
import { PageBanner } from '@/components/ui/PageBanner'
import { TextLink } from '@/components/ui/TextLink'
import { cn } from '@/lib/cn'
import { home, relatedItems } from '@/lib/content'
import { articleContext } from '@/lib/routes'
import { officialSiteUrl } from '@/lib/site'
import type { PageRecord } from '@/types/content'

const widePages = new Set(['/about', '/membership-benefits', '/authors', '/service-fees'])

const relatedCopy: Record<string, { title: string; link: string }> = {
  '/events': { title: 'فعاليات ذات صلة', link: 'عرض كل الفعاليات' },
  '/opinions': { title: 'مقالات ذات صلة', link: 'عرض كل المقالات' },
  '/news': { title: 'أخبار ذات صلة', link: 'عرض كل الأخبار' },
}

/** Captured content pages: news, events, articles, about, services and taxonomy pages. */
export function ArticleView({ path, page }: { path: string; page: PageRecord }) {
  const { isArticle, isEvent, section, parent } = articleContext(path)
  const isTaxonomy = path.startsWith('/category/') || path.startsWith('/tag/')
  const wide = widePages.has(path) || isTaxonomy
  const officialUrl = `${officialSiteUrl}${path}`
  const related = parent ? relatedCopy[parent] : undefined

  return (
    <main id="main-content">
      <PageBanner
        title={page.title}
        section={section}
        parent={parent}
        description={isArticle || isEvent ? undefined : page.description}
      />
      <div className={cn('layout-width py-10 md:py-14', !wide && 'max-w-[920px]')}>
        {/* Articles carry their own category/date/author row inside the captured body. */}
        {page.date && !isArticle && (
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

        {related && parent && (
          <RelatedArticles
            title={related.title}
            items={relatedItems(path)}
            href={parent}
            linkLabel={related.link}
          />
        )}

        {isArticle && (
          <section
            aria-labelledby="article-newsletter-title"
            className="mt-12 rounded-2xl border border-line bg-sand p-6"
          >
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
