import { eventItems, home, programs } from '@/club/content'
import { Icon, Rosette } from '@/club/graphics'
import { NewsletterForm, VideoButton } from '@/club/interactions'
import { Photo } from '@/club/photo'
import { memberLinks } from '@/club/site'
import { EditorialCard, Label, SectionTitle, TextLink } from '@/club/ui'
import type { Metadata } from 'next'

const bannerPhoto = '/club/c62ba21cef17a9.webp'

export const metadata: Metadata = {
  alternates: { canonical: '/' },
  openGraph: { locale: 'ar_AE', images: [bannerPhoto] },
}

const objectiveIcons = ['book', 'pen', 'spark', 'people'] as const
const programIcons = ['spark', 'people', 'book', 'pen', 'member'] as const
const featuredEvents = [...new Map([...eventItems, ...home.events].map((item) => [item.path, item])).values()]
const homeEventCards = [...home.events, ...featuredEvents.filter((item) => !home.events.some(({ path }) => path === item.path))].slice(0, 4)

export default function HomePage() {
  return <main id="main-content">
    <HomeHero />

    <aside className="border-b border-line bg-paper">
      <div className="layout-width flex min-h-15 flex-wrap items-center justify-between gap-x-4 py-2 text-wine">
        <Label>في المشهد الثقافي</Label><TextLink href={home.spotlightUrl} className="text-sm">{home.spotlight}</TextLink>
      </div>
    </aside>

    <section id="mission" className="layout-width grid gap-10 py-16 md:grid-cols-[1fr_1.02fr] md:items-center md:gap-14 lg:py-24">
      <div>
        <div className="text-wine"><Label>عن النادي</Label></div>
        <h2 className="mt-2 font-display text-[clamp(2.65rem,5vw,4rem)] leading-tight font-bold text-ink">رسالة النادي</h2>
        <p className="mt-3 line-clamp-3 text-base leading-8 text-muted md:text-lg">{home.mission}</p>
        <ul className="mt-6 grid gap-x-6 sm:grid-cols-2">
          {home.objectives.map((objective, index) => <li key={objective} className="flex items-start gap-2.5 border-t border-line py-3 text-sm leading-7"><Icon name={objectiveIcons[index]} size={18} className="mt-1 text-wine" />{objective}</li>)}
        </ul>
        <TextLink href="/news/688" className="mt-2 text-wine">اكتشف المزيد</TextLink>
      </div>
      <figure className="relative isolate m-0 pb-3 pl-3 md:pb-5 md:pl-5">
        <div className="absolute inset-0 top-3 right-3 -z-10 border border-gold md:top-5 md:right-5" />
        <Photo src={home.missionImage} alt="رسالة النادي" className="aspect-[5/3.45]" />
        <Rosette className="absolute -bottom-6 -left-6 hidden size-23 bg-ivory p-2 text-wine/70 md:block" />
      </figure>
    </section>

    <section className="border-y border-line bg-sand py-14 md:py-20">
      <div className="layout-width">
        <SectionTitle eyebrow="الفعاليات" title="فعالياتنا" href="/events" link="عرض كل الفعاليات" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{homeEventCards.map((item) => <EditorialCard key={item.path} item={item} mode="event" />)}</div>
      </div>
    </section>

    <LatestNews />

    <section className="border-y border-line bg-paper py-14 md:py-20">
      <div className="layout-width">
        <SectionTitle eyebrow="البرامج والخدمات" title="برامجنا" href="/programs" link="عرض البرامج" />
        <p className="mb-7 max-w-2xl text-base leading-8 text-muted">{home.programIntro}</p>
        <div className="grid items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {programs.map((item, index) => <article key={item.path} className="flex flex-col items-start rounded-xl border border-line bg-ivory p-5">
            <Icon name={programIcons[index]} className="text-wine" size={26} /><h3 className="mt-3 font-display text-2xl font-bold text-ink">{item.title}</h3>
            <p className="mb-3 line-clamp-3 text-sm leading-7 text-muted">{item.description}</p><TextLink href={item.path} className="mt-auto text-sm text-wine">اكتشف المزيد</TextLink>
          </article>)}
          <article className="flex flex-col items-start rounded-xl border border-line bg-sand p-5"><Icon name="member" className="text-wine" size={26} /><h3 className="mt-3 font-display text-2xl font-bold text-ink">الخدمات</h3><p className="mb-3 text-sm leading-7 text-muted">اختر الطريقة التي تناسبك للمشاركة في أنشطة النادي والاستفادة من خدماته المتنوعة.</p><TextLink href="/membership" className="mt-auto text-sm text-wine">عرض الخدمات</TextLink></article>
        </div>
      </div>
    </section>

    <section className="relative isolate overflow-hidden bg-wine py-14 text-paper md:py-20">
      <Rosette className="pointer-events-none absolute -bottom-42 -left-20 size-[480px] text-gold opacity-30" />
      <div className="layout-width relative grid gap-7 md:grid-cols-[1.2fr_1fr] md:items-center">
        <div><div className="text-goldlight"><Label>انضم إلينا</Label></div><h2 className="mt-1 font-display text-[clamp(2.65rem,5vw,4rem)] leading-tight font-bold">انضم إلى عائلة النادي</h2><p className="mt-3 max-w-lg leading-8 text-cream">اختر الطريقة التي تناسبك للمشاركة في أنشطة النادي والاستفادة من خدماته المتنوعة.</p></div>
        <div className="grid gap-2 sm:grid-cols-2">{memberLinks.map(([label, href], i) => <a key={href} href={href} className={`button justify-between ${i === 0 ? 'button-gold' : 'button-light'}`}>{label}<Icon name="arrow" size={17} /></a>)}</div>
      </div>
    </section>

    <section className="border-b border-line bg-sand py-12 text-wine md:py-16">
      <div className="layout-width grid items-center gap-7 md:grid-cols-[1fr_1fr] md:gap-12">
        <div className="flex items-start gap-4"><span className="grid size-12 shrink-0 place-items-center border border-gold"><Icon name="mail" size={25} /></span>
          <div><h2 className="font-display text-3xl font-bold text-ink md:text-4xl">{home.newsletterTitle}</h2><p className="mt-2 text-sm leading-7 text-muted">{home.newsletterDescription}</p></div>
        </div>
        <NewsletterForm />
      </div>
    </section>
  </main>
}

function HomeHero() {
  return <section aria-labelledby="club-hero-title" className="isolate border-b border-line bg-linear-to-bl from-paper via-ivory to-beige">
    <div className="layout-width grid items-center gap-8 py-10 md:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] md:gap-10 md:py-14 lg:gap-16 lg:py-16">
      <div className="hero-intro min-w-0 text-ink">
        <div className="mb-5 flex items-center gap-3 text-sm leading-7 font-semibold text-wine">
          <span aria-hidden="true" className="size-2 shrink-0 rotate-45 bg-wine" />
          الشارقة، الإمارات العربية المتحدة
        </div>
        <h1 id="club-hero-title" className="font-display text-[clamp(2.8rem,6.25vw,6.2rem)] leading-[1.02] font-bold">
          <span className="block">النادي الثقافي</span>{' '}
          <span className="block">العربي</span><span className="sr-only"> بالشارقة</span>
        </h1>
        <div aria-hidden="true" className="mt-5 h-1 w-16 rounded-full bg-gold md:mt-6" />
        <p className="mt-5 max-w-[48ch] text-base leading-8 text-muted lg:text-lg lg:leading-9">{home.intro}</p>
        <div className="mt-6 flex flex-wrap gap-2.5 sm:gap-3 md:mt-8">
          <a href="/about" className="button button-wine">اكتشف النادي<Icon name="arrow" size={17} /></a>
          <a href="/events" className="button button-outline">استكشف الفعاليات<Icon name="calendar" size={17} /></a>
        </div>
        <div className="mt-3"><VideoButton label={home.video} /></div>
      </div>
      <div aria-hidden="true" className="relative isolate overflow-hidden rounded-2xl border border-wine bg-linear-to-br from-darkwine via-darkwine to-wine shadow-[0_18px_44px_#073f4626]">
        <svg viewBox="0 0 520 460" className="mx-auto block w-full max-w-[540px]" fill="none">
          <defs>
            <pattern id="hero-lattice" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M20 0 40 20 20 40 0 20Z M20 0v40M0 20h40" stroke="#5ab5a2" strokeOpacity=".25" strokeWidth="1" /></pattern>
            <linearGradient id="hero-arch" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#bdfbbc" stopOpacity=".24" /><stop offset="1" stopColor="#5ab5a2" stopOpacity=".03" /></linearGradient>
          </defs>
          <path fill="url(#hero-lattice)" d="M0 0h520v460H0z" />
          <rect x="22" y="22" width="476" height="416" rx="8" stroke="#bdfbbc" strokeOpacity=".5" />
          <path d="M111 416V221C111 135 185 99 260 42c75 57 149 93 149 179v195Z" fill="#073f46" stroke="#bdfbbc" strokeWidth="2" />
          <path d="M130 416V223c0-75 65-111 130-158 65 47 130 83 130 158v193Z" fill="url(#hero-arch)" stroke="#5ab5a2" />
          <path d="M149 416V229c0-66 52-99 111-143 59 44 111 77 111 143v187M89 416h342" stroke="#bdfbbc" strokeOpacity=".55" />
          <g transform="translate(260 245)" stroke="#bdfbbc" strokeWidth="1.5">
            <circle r="96" strokeOpacity=".4" /><circle r="89" strokeOpacity=".65" />
            <path d="M0-84 24-57 59-59 57-24 84 0 57 24 59 59 24 57 0 84-24 57-59 59-57 24-84 0-57-24-59-59-24-57Z" fill="#5ab5a2" fillOpacity=".15" />
            <path d="M0-59 16-38 42-42 38-16 59 0 38 16 42 42 16 38 0 59-16 38-42 42-38 16-59 0-38-16-42-42-16-38Z" />
            <path d="M0-31 31 0 0 31-31 0Z" fill="#bdfbbc" /><circle r="9" fill="#073f46" />
          </g>
          <path d="m72 62 8 8-8 8-8-8Zm376 0 8 8-8 8-8-8ZM72 383l8 8-8 8-8-8Zm376 0 8 8-8 8-8-8Z" fill="#bdfbbc" />
        </svg>
      </div>
    </div>
  </section>
}

function LatestNews() {
  const [lead, ...stories] = home.news
  return <section aria-label="آخر الأخبار" className="layout-width py-14 md:py-20">
    <SectionTitle eyebrow="الأخبار" title="آخر الأخبار" href="/news" link="عرض كل الأخبار" />
    <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-7">
      {lead && <article className="overflow-hidden rounded-2xl border border-line bg-darkwine text-paper">
        <a href={lead.path} aria-label={lead.title} className="block focus-visible:outline-offset-[-4px]"><Photo src={lead.src} alt="" className="aspect-[16/9]" /></a>
        <div className="p-5 sm:p-7">
          <time className="text-sm text-goldlight">{lead.date}</time>
          <h3 className="mt-2 font-display text-3xl leading-snug font-bold sm:text-4xl"><a className="hover:underline" href={lead.path}>{lead.title}</a></h3>
          <p className="mt-2 line-clamp-3 text-sm leading-7 text-cream">{lead.description}</p>
          <TextLink href={lead.path} className="mt-3 text-sm text-goldlight">اقرأ المزيد</TextLink>
        </div>
      </article>}
      <ul className="divide-y divide-line rounded-2xl border border-line bg-paper px-4 sm:px-5">
        {stories.map((item) => <li key={item.path}>
          <a href={item.path} className="group grid min-h-20 grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-3 sm:grid-cols-[5rem_minmax(0,1fr)_auto]">
            <Photo src={item.src} alt="" className="hidden aspect-square rounded-lg sm:block" sizes="80px" />
            <div className="min-w-0"><time className="text-sm text-muted">{item.date}</time><h3 className="mt-1 text-base leading-7 font-semibold text-ink group-hover:text-wine group-hover:underline">{item.title}</h3></div>
            <Icon name="arrow" size={17} className="text-wine" />
          </a>
        </li>)}
      </ul>
    </div>
  </section>
}
