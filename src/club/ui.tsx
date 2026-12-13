import type { ReactNode } from 'react'
import { Icon, Rosette } from './graphics'
import { Photo } from './photo'
import { aboutFooter, address, club, email, memberLinks, phone, socials } from './site'
import { home } from './content'
import Image from 'next/image'
import { TextLink } from './ui-client'
export { EditorialCard, TextLink } from './ui-client'

export function Label({ children }: { children: ReactNode }) {
  return <div className="flex items-center gap-2.5 text-sm font-semibold"><span className="size-1.5 rotate-45 bg-gold" aria-hidden="true" />{children}</div>
}

export function SectionTitle({ eyebrow, title, href, link }: { eyebrow?: string; title: string; href?: string; link?: string }) {
  return <div className="mb-8 flex flex-wrap items-end justify-between gap-3 border-b border-line pb-5 text-wine md:mb-10">
    <div>{eyebrow && <Label>{eyebrow}</Label>}<h2 className="mt-2 font-display text-[clamp(2rem,3.8vw,3.15rem)] leading-tight font-bold text-ink">{title}</h2></div>
    {href && link && <TextLink href={href}>{link}</TextLink>}
  </div>
}

export function PageBanner({ title, description, section, parent, image }: { title: string; description?: string; section?: string; parent?: string; image?: string }) {
  return <section className="relative isolate overflow-hidden border-b border-line bg-sand text-wine">
    {image && <Photo src={image} alt="" className="pointer-events-none absolute inset-y-0 left-0 hidden w-[42%] opacity-35 md:block" sizes="42vw" />}
    <div className="absolute inset-0 bg-linear-to-l from-sand via-sand/95 to-goldlight/50" />
    <Rosette className="pointer-events-none absolute -left-18 -top-34 size-[420px] text-gold opacity-30" />
    <div className="layout-width relative py-12 md:py-16">
      <nav aria-label="مسار الصفحة" className="mb-4 flex items-center gap-2 text-sm text-wine">
        <a href="/" className="inline-flex min-h-11 items-center hover:underline">الرئيسية</a><Icon name="arrow" size={12} />
        {parent ? <a href={parent} className="inline-flex min-h-11 items-center hover:underline">{section}</a> : <span>{section ?? title}</span>}
      </nav>
      <h1 className="max-w-4xl font-display text-[clamp(2.8rem,6vw,5rem)] leading-[1.22] font-bold text-ink">{title}</h1>
      {description && <p className="mt-3 line-clamp-3 max-w-2xl text-base leading-8 text-muted md:text-lg">{description}</p>}
    </div>
  </section>
}

export function SocialLinks() {
  return <div className="flex flex-wrap gap-1.5">{socials.map(([icon, label, url]) => <a className="icon-button border border-line bg-paper text-wine hover:bg-beige" aria-label={label} href={url} key={url} target="_blank" rel="noreferrer"><Icon name={icon} size={17} /></a>)}</div>
}

export function Footer() {
  return <footer className="border-t border-line bg-ivory text-ink">
    <div className="layout-width grid gap-9 py-12 md:grid-cols-2 xl:grid-cols-[1.4fr_.7fr_.9fr_1.1fr] xl:py-16">
      <div>
        <a href="/" aria-label={club} className="mb-3 flex min-h-11 w-fit items-center"><Image src="/club/logo.webp" width={90} height={56} alt="" /></a>
        <p className="mb-4 line-clamp-3 max-w-sm text-sm leading-7 text-muted">{aboutFooter}</p><SocialLinks />
      </div>
      <div><h2 className="mb-2 text-xl font-bold">روابط سريعة</h2>{[['عن النادي', '/about'], ['الفعاليات', '/events'], ['البرامج', '/programs'], ['تواصل معنا', '/contact']].map(([label, url]) => <a key={url} href={url} className="footer-link">{label}</a>)}</div>
      <div><h2 className="mb-2 text-xl font-bold">انضم إلينا</h2>{memberLinks.map(([label, url]) => <a key={url} href={url} className="footer-link">{label}</a>)}</div>
      <div><h2 className="mb-2 text-xl font-bold">معلومات الاتصال</h2>
        <a className="footer-link gap-2" href={home.mapLink}><Icon name="pin" size={17} />{address}</a>
        <a className="footer-link gap-2" href="tel:+97165560077"><Icon name="phone" size={17} /><bdi dir="ltr">{phone}</bdi></a>
        <a className="footer-link gap-2" href={`mailto:${email}`}><Icon name="mail" size={17} /><bdi dir="ltr">{email}</bdi></a>
      </div>
    </div>
    <div className="layout-width flex flex-wrap items-center justify-between gap-x-4 gap-y-0 border-t border-line py-3 text-sm text-muted">
      <p>© 2026 النادي الثقافي العربي. جميع الحقوق محفوظة.</p>
      <div className="flex flex-wrap gap-5"><a className="footer-link" href="/terms-of-use">شروط الاستخدام</a><a className="footer-link" href="/privacy-policy">سياسة الخصوصية</a></div>
    </div>
  </footer>
}
