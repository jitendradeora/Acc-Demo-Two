import { FilteredCards } from '@/components/content/FilteredCards'
import { Gallery } from '@/components/media/Gallery'
import { ProgramCard } from '@/components/programs/ProgramCard'
import { PageBanner } from '@/components/ui/PageBanner'
import { TextLink } from '@/components/ui/TextLink'
import { books, eventItems, gallery, newsItems, opinionItems, programs, searchable } from '@/lib/content'
import { type CatalogPath, catalogs } from '@/lib/routes'
import { publicationsSiteUrl } from '@/lib/site'

function CatalogBody({ path }: { path: CatalogPath }) {
  switch (path) {
    case '/news':
      return <FilteredCards items={newsItems} search="news" />
    case '/events':
      return <FilteredCards items={eventItems} mode="event" search="events" />
    case '/opinions':
      return <FilteredCards items={opinionItems} />
    case '/search':
      return <FilteredCards items={searchable} search="site" />
    case '/gallery':
      return <Gallery items={gallery} />
    case '/programs':
      return (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {programs.map((program, index) => (
            <ProgramCard key={program.path} program={program} index={index} />
          ))}
        </div>
      )
    case '/publications':
      return (
        <>
          <FilteredCards items={books} mode="book" />
          <TextLink href={publicationsSiteUrl} className="mt-8 text-wine">
            موقع المنشورات الرسمي
          </TextLink>
        </>
      )
  }
}

/** Listing pages: news, events, articles, gallery, programs, publications and search. */
export function CatalogView({ path }: { path: CatalogPath }) {
  const catalog = catalogs[path]
  const description = 'description' in catalog ? catalog.description : undefined

  return (
    <main id="main-content">
      <PageBanner title={catalog.title} description={description} section={catalog.section} />
      <div className="layout-width py-10 md:py-14">
        <CatalogBody path={path} />
      </div>
    </main>
  )
}
