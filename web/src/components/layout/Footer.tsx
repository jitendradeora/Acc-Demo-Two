import Image from 'next/image'
import Link from 'next/link'

import { Icon } from '@/components/ui/Icon'
import { SocialLinks } from '@/components/ui/SocialLinks'
import { home } from '@/lib/content'
import {
  club,
  contact,
  legalLinks,
  logo,
  memberLinks,
  type NavLink,
  quickLinks,
  siteDescription,
} from '@/lib/site'

function LinkColumn({ title, links }: { title: string; links: readonly NavLink[] }) {
  return (
    <nav aria-label={title}>
      <h2 className="mb-2 text-xl font-bold">{title}</h2>
      <ul>
        {links.map(([label, href]) => (
          <li key={href}>
            <Link href={href} className="footer-link">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-line bg-ivory text-ink">
      <div className="layout-width grid gap-9 py-12 md:grid-cols-2 xl:grid-cols-[1.4fr_.7fr_.9fr_1.1fr] xl:py-16">
        <div>
          <Link href="/" aria-label={club} className="mb-3 flex min-h-11 w-fit items-center">
            <Image src={logo.src} width={logo.width} height={logo.height} alt="" />
          </Link>
          <p className="mb-4 line-clamp-3 max-w-sm text-sm leading-7 text-muted">{siteDescription}</p>
          <SocialLinks />
        </div>

        <LinkColumn title="روابط سريعة" links={quickLinks} />
        <LinkColumn title="انضم إلينا" links={memberLinks} />

        <div>
          <h2 className="mb-2 text-xl font-bold">معلومات الاتصال</h2>
          <address className="not-italic">
            <a className="footer-link gap-2" href={home.mapLink} target="_blank" rel="noopener noreferrer">
              <Icon name="pin" size={17} />
              {contact.address}
            </a>
            <a className="footer-link gap-2" href={contact.phoneHref}>
              <Icon name="phone" size={17} />
              <bdi dir="ltr">{contact.phone}</bdi>
            </a>
            <a className="footer-link gap-2" href={`mailto:${contact.email}`}>
              <Icon name="mail" size={17} />
              <bdi dir="ltr">{contact.email}</bdi>
            </a>
          </address>
        </div>
      </div>

      <div className="layout-width flex flex-wrap items-center justify-between gap-x-4 gap-y-0 border-t border-line py-3 text-sm text-muted">
        <p>© {year} النادي الثقافي العربي. جميع الحقوق محفوظة.</p>
        <ul className="flex flex-wrap gap-5">
          {legalLinks.map(([label, href]) => (
            <li key={href}>
              <Link className="footer-link" href={href}>
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
