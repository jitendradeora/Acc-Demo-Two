import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { books, eventItems, gallery, home, newsItems, opinionItems, pages, programs, publicationIntro, searchable, unavailable } from '@/club/content'
import { Icon, Rosette } from '@/club/graphics'
import { FilteredCards, Gallery, NewsletterForm } from '@/club/interactions'
import { ContactForm } from '@/club/contact-form'
import { Photo } from '@/club/photo'
import { Source } from '@/club/source'
import { address, club, email, memberLinks, official, phone } from '@/club/site'
import { PageBanner, SocialLinks, TextLink } from '@/club/ui'

const fixed = {
  '/news': ['الأخبار', 'أخبار النادي'],
  '/events': ['الفعاليات', 'فعالياتنا'],
  '/opinions': ['المقالات', 'المقالات'],
  '/gallery': ['الأرشيف', 'معرض الصور', home.galleryIntro],
  '/programs': ['البرامج', 'برامجنا', home.programIntro],
  '/publications': ['المنشورات', 'المنشورات', publicationIntro],
  '/search': ['البحث', 'البحث في الموقع'],
} as Record<string, string[]>
const known = [...new Set([
  ...Object.keys(fixed), ...Object.keys(pages), ...programs.map((item) => item.path),
  ...books.map((item) => item.path), ...unavailable,
])]
export const dynamicParams = false
export function generateStaticParams() {
  return known.map((path) => ({ segments: path.slice(1).split('/') }))
}

type Props = { params: Promise<{ segments: string[] }> }
function routePath(segments: string[]) {
  return '/' + segments.map((segment) => {
    try { return decodeURIComponent(segment) } catch { return segment }
  }).join('/')
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const path = routePath((await params).segments)
  const record = pages[path] ?? programs.find((item) => item.path === path) ?? books.find((item) => item.path === path)
  const title = fixed[path]?.[1] ?? record?.title ?? club
  const description = fixed[path]?.[2] ?? record?.description
  return { title, description, alternates: { canonical: path }, robots: unavailable.has(path) ? { index: false, follow: true } : undefined, openGraph: { title, description, locale: 'ar_AE', images: record && 'src' in record && record.src ? [record.src] : undefined } }
}

const programIcons = ['spark', 'people', 'book', 'pen', 'member'] as const

export default async function InnerPage({ params }: Props) {
  const path = routePath((await params).segments)
  const catalog = fixed[path]
  const page = pages[path]
  const book = books.find((item) => item.path === path)
  const program = programs.find((item) => item.path === path)
  if (unavailable.has(path)) return <main id="main-content">
    <PageBanner title="المحتوى قيد الترحيل" /><div className="layout-width py-12">
      <TextLink href={`${official}${path}`} className="text-wine">عرض الصفحة على الموقع الرسمي</TextLink>
    </div>
  </main>
  if (!catalog && !page && !book && !program) notFound()

  if (catalog) {
    const [section, title, description] = catalog
    return <main id="main-content"><PageBanner {...{ title, description, section }} />
      <div className="layout-width py-10 md:py-14">
        {path === '/news' && <FilteredCards items={newsItems} search="news" />}
        {path === '/events' && <FilteredCards items={eventItems} mode="event" search="events" />}
        {path === '/opinions' && <FilteredCards items={opinionItems} />}
        {path === '/search' && <FilteredCards items={searchable} search="site" />}
        {path === '/gallery' && <Gallery items={gallery} />}
        {path === '/programs' && <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {programs.map((item, index) => <article key={item.path} className="flex flex-col items-start rounded-xl border border-line bg-paper p-6">
            <Icon name={programIcons[index]} size={30} className="mb-3 text-wine" /><h2 className="font-display text-3xl font-bold text-ink">{item.title}</h2><p className="mt-2 mb-4 line-clamp-3 leading-8 text-muted">{item.description}</p><TextLink href={item.path} className="mt-auto text-wine">اكتشف المزيد</TextLink>
          </article>)}
        </div>}
        {path === '/publications' && <><FilteredCards items={books} mode="book" /><TextLink href="https://publications.shjarabclub.ae" className="mt-8 text-wine">موقع المنشورات الرسمي</TextLink></>}
      </div>
    </main>
  }

  if (book) return <main id="main-content"><PageBanner title={book.title} section="المنشورات" parent="/publications" />
    <div className="layout-width grid items-start gap-8 py-12 md:grid-cols-[minmax(220px,.72fr)_1fr]">
      <Photo src={book.src} alt={book.title} className="aspect-[3/4] max-h-[620px] border border-line bg-sand" contain />
      <div className="border border-line bg-paper p-6 md:p-10"><p className="text-sm text-muted">{book.category}</p>
        {book.description && <p className="mt-3 mb-5 whitespace-pre-line leading-8">{book.description}</p>}
        <a href={book.reader} className="button button-wine">اقرأ المنشور <Icon name="external" size={17} /></a>
      </div>
    </div>
  </main>

  if (program) return <main id="main-content"><PageBanner title={program.title} section="البرامج" parent="/programs" />
    <section className="layout-width py-12"><div className="relative isolate overflow-hidden border border-line bg-paper p-8 md:p-12">
      <Rosette className="pointer-events-none absolute -left-15 -top-18 -z-10 size-64 text-gold opacity-30" /><p className="max-w-3xl text-lg leading-9 text-ink">{program.description}</p>
      <TextLink href="/programs" className="mt-4 text-wine">عرض البرامج</TextLink>
    </div></section>
  </main>

  if (path === '/contact') return <main id="main-content"><PageBanner title="تواصل معنا" description="نحن هنا للإجابة على استفساراتكم واقتراحاتكم." />
    <div className="layout-width grid gap-6 py-12 md:grid-cols-[.75fr_1.25fr]">
      <div className="border border-line bg-sand p-6 text-wine md:p-8">
        <h2 className="mb-4 font-display text-3xl font-bold text-ink">معلومات الاتصال</h2>
        <div className="grid gap-2 [&_h3]:text-ink">
          <h3 className="font-semibold">العنوان</h3><a className="inline-flex min-h-11 items-center gap-3 leading-7 hover:underline" href={home.mapLink}><Icon name="pin" />{address}</a>
          <h3 className="font-semibold">اتصل بنا</h3><a className="inline-flex min-h-11 items-center gap-3 hover:underline" href="tel:+97165560077"><Icon name="phone" /><bdi>{phone}</bdi></a>
          <h3 className="font-semibold">البريد الإلكتروني</h3><a className="inline-flex min-h-11 items-center gap-3 hover:underline" href={`mailto:${email}`}><Icon name="mail" /><bdi>{email}</bdi></a>
        </div><div className="mt-4"><SocialLinks /></div>
      </div>
      <ContactForm />
      <div className="border border-line bg-paper md:col-span-2"><iframe title="موقع النادي الثقافي العربي - الشارقة على خرائط جوجل" src={home.map} loading="lazy" allowFullScreen className="h-80 w-full border-0" /><div className="px-5"><TextLink href={home.mapLink} className="text-wine">افتح في خرائط جوجل</TextLink></div></div>
    </div>
  </main>

  if (!page) notFound()
  const isEvent = path.startsWith('/events/')
  const isArticle = /^\/(news|opinion|children|culture|sociable|the-club-in-the-media)\//.test(path)
  const section = isEvent ? 'الفعاليات' : path.startsWith('/opinion/') ? 'المقالات' : isArticle ? 'الأخبار' : undefined
  const parent = isEvent ? '/events' : path.startsWith('/opinion/') ? '/opinions' : isArticle ? '/news' : undefined
  const wide = ['/about', '/membership', '/membership-benefits', '/authors', '/service-fees'].includes(path)
  const categories = path.startsWith('/category/') || path.startsWith('/tag/')
  return <main id="main-content">
    <PageBanner title={page.title} section={section} parent={parent} description={isArticle || isEvent ? undefined : page.description} />
    <div className={`layout-width py-10 md:py-14 ${wide || categories ? '' : 'max-w-[920px]'}`}>
      {page.date && <div className="mb-4 flex items-center gap-2 text-sm text-muted"><Icon name="calendar" size={17} />{page.date}</div>}
      {page.body && <Source body={page.body} about={path === '/about'} />}
      {page.form && <section className="mt-6 border border-line bg-sand p-5 md:p-7">
        <p className="mb-3 leading-7">النموذج متاح على الموقع الرسمي للنادي.</p>
        <a href={`${official}${path}`} className="button button-wine">{path.endsWith('/join') ? 'سجل الآن' : 'فتح النموذج الرسمي'}<Icon name="external" size={17} /></a>
      </section>}
      {path === '/membership' && <div className="mt-5 flex flex-wrap gap-2 border-t border-line pt-5">{[...memberLinks, ['معلومات الرسوم', '/service-fees'], ['استمارة اشتراك نشاط السباحة', '/swimming-subscription'], ['شارك آراءك واقتراحاتك', '/share']].map(([label, href]) => <a className="button button-outline" href={href} key={label}>{label}</a>)}</div>}
      {isArticle && <section className="mt-8 border border-line bg-sand p-6">
        <h2 className="font-display text-3xl font-bold">{home.newsletterTitle}</h2><p className="mb-4 text-sm leading-7 text-muted">{home.newsletterDescription}</p><NewsletterForm />
      </section>}
      <TextLink href={`${official}${path}`} className="mt-5 text-sm text-wine">عرض الصفحة على الموقع الرسمي</TextLink>
    </div>
  </main>
}
