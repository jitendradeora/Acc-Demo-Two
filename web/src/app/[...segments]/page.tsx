import { notFound } from 'next/navigation'

import { JsonLd } from '@/components/seo/JsonLd'
import { ArticleView } from '@/components/views/ArticleView'
import { BookView } from '@/components/views/BookView'
import { CatalogView } from '@/components/views/CatalogView'
import { ContactView } from '@/components/views/ContactView'
import { MembershipView } from '@/components/views/MembershipView'
import { ProgramView } from '@/components/views/ProgramView'
import { UnavailableView } from '@/components/views/UnavailableView'
import { articleContext, catalogs, innerPaths, resolveRoute, segmentsToPath } from '@/lib/routes'
import { detailSchema } from '@/lib/seo'
import { club } from '@/lib/site'

import type { Metadata } from 'next'

type Props = { params: Promise<{ segments: string[] }> }

/** Every inner page is pre-rendered; unknown paths return the 404 page. */
export const dynamicParams = false

export function generateStaticParams() {
  return innerPaths.map((path) => ({ segments: path.slice(1).split('/') }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const path = segmentsToPath((await params).segments)
  const route = resolveRoute(path)
  if (!route) return {}

  let title: string = club
  let description: string | undefined
  let image: string | undefined

  switch (route.kind) {
    case 'catalog': {
      const catalog = catalogs[route.path]
      title = catalog.title
      description = 'description' in catalog ? catalog.description : undefined
      break
    }
    case 'book':
      title = route.book.title
      description = route.book.description
      image = route.book.src
      break
    case 'program':
      title = route.program.title
      description = route.program.description
      break
    case 'contact':
    case 'membership':
    case 'page': {
      const page = route.kind === 'contact' ? undefined : route.page
      title = page?.title ?? 'تواصل معنا'
      description = page?.description
      image = page?.src
      break
    }
  }

  const isArticle = route.kind === 'page' && articleContext(path).isArticle

  return {
    title,
    description,
    alternates: { canonical: path },
    robots: route.kind === 'unavailable' ? { index: false, follow: true } : undefined,
    openGraph: {
      type: isArticle ? 'article' : 'website',
      title,
      description,
      url: path,
      images: image ? [image] : undefined,
    },
  }
}

export default async function InnerPage({ params }: Props) {
  const path = segmentsToPath((await params).segments)
  const route = resolveRoute(path)
  if (!route) notFound()

  switch (route.kind) {
    case 'unavailable':
      return <UnavailableView path={path} />
    case 'catalog':
      return <CatalogView path={route.path} />
    case 'book':
      return <BookView book={route.book} />
    case 'program':
      return <ProgramView program={route.program} />
    case 'contact':
      return <ContactView />
    case 'membership':
      return <MembershipView page={route.page} />
    case 'page': {
      const { isArticle, isEvent } = articleContext(path)
      return (
        <>
          <ArticleView path={path} page={route.page} />
          {(isArticle || isEvent) && <JsonLd data={detailSchema(path, route.page, isEvent)} />}
        </>
      )
    }
  }
}
