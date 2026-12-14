import Link from 'next/link'

import { Icon, type IconName } from '@/components/ui/Icon'
import { Label } from '@/components/ui/Label'
import { PageBanner } from '@/components/ui/PageBanner'
import { Rosette } from '@/components/ui/Rosette'
import { contact } from '@/lib/site'
import type { PageRecord } from '@/types/content'

type Service = { icon: IconName; href: string; title: string; text: string }

const services: Service[] = [
  {
    icon: 'spark',
    href: '/membership-benefits',
    title: 'فوائد العضوية',
    text: 'اكتشف جميع المزايا والخدمات الحصرية التي يتمتع بها أعضاء النادي.',
  },
  {
    icon: 'calendar',
    href: '/lecture-hall-booking',
    title: 'حجز قاعات النادي',
    text: 'احجز قاعات النادي لمناسباتك الاجتماعية والثقافية.',
  },
  {
    icon: 'people',
    href: '/condolence-hall-booking',
    title: 'حجز قاعة العزاء',
    text: 'احجز القاعة بسهولة مع بيانات المستأجر والمتوفى.',
  },
  {
    icon: 'pin',
    href: '/facility-booking',
    title: 'حجز المرافق',
    text: 'احجز قاعات ومرافق النادي لفعالياتك الثقافية والأنشطة الخاصة.',
  },
]

const moreServices = [
  { icon: 'book', href: '/service-fees', label: 'معلومات الرسوم' },
  { icon: 'member', href: '/swimming-subscription', label: 'استمارة اشتراك نشاط السباحة' },
  { icon: 'pen', href: '/share', label: 'شارك آراءك واقتراحاتك' },
] as const satisfies ReadonlyArray<{ icon: IconName; href: string; label: string }>

const highlights = [
  'فعاليات وأمسيات ثقافية طوال العام',
  'مرافق ثقافية ورياضية متكاملة',
  'مجتمع من المبدعين والمثقفين',
]

/** Membership and services landing page. */
export function MembershipView({ page }: { page: PageRecord }) {
  return (
    <main id="main-content">
      <PageBanner title={page.title} description={page.description} section="الخدمات" />

      <div className="layout-width grid gap-10 py-10 md:py-14">
        {/* Primary call to action */}
        <section
          aria-labelledby="membership-cta-title"
          className="relative isolate grid gap-8 overflow-hidden rounded-2xl bg-wine p-6 text-paper sm:p-10 md:grid-cols-[1.3fr_1fr] md:items-center"
        >
          <Rosette className="pointer-events-none absolute -bottom-36 -left-24 -z-10 size-[420px] text-gold opacity-30" />
          <div>
            <div className="text-goldlight">
              <Label>العضوية</Label>
            </div>
            <h2
              id="membership-cta-title"
              className="mt-2 font-display text-[clamp(2.2rem,4vw,3.25rem)] leading-tight font-bold"
            >
              كن عضواً في النادي الثقافي العربي
            </h2>
            <p className="mt-3 max-w-xl leading-8 text-cream">
              انضم إلى مجتمع المثقفين والمبدعين العرب عبر نموذج تسجيل بسيط وسريع، واستفد من برامج النادي
              وخدماته المتنوعة.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/membership/registration" className="button button-gold">
                <Icon name="member" size={17} />
                سجل الآن
              </Link>
              <Link href="/membership-benefits" className="button button-light">
                فوائد العضوية
                <Icon name="arrow" size={17} />
              </Link>
            </div>
          </div>
          <ul className="grid gap-3">
            {highlights.map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 rounded-xl border border-gold/40 bg-darkwine/40 px-4 py-3 text-sm leading-7"
              >
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-goldlight text-darkwine">
                  <Icon name="spark" size={15} />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </section>

        {/* Services */}
        <section aria-labelledby="services-title">
          <div className="mb-6 text-wine">
            <Label>خدماتنا</Label>
            <h2
              id="services-title"
              className="mt-2 font-display text-[clamp(2rem,3.8vw,3rem)] leading-tight font-bold text-ink"
            >
              اختر الخدمة المناسبة لك
            </h2>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <li key={service.href}>
                <Link
                  href={service.href}
                  className="group flex h-full flex-col rounded-2xl border border-line bg-paper p-6 transition hover:-translate-y-0.5 hover:border-wine hover:shadow-[0_12px_30px_#005c6814] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                >
                  <span className="grid size-12 place-items-center rounded-xl bg-sand text-wine transition-colors group-hover:bg-wine group-hover:text-paper">
                    <Icon name={service.icon} size={22} />
                  </span>
                  <h3 className="mt-4 font-display text-2xl leading-tight font-bold text-ink">
                    {service.title}
                  </h3>
                  <p className="mt-2 mb-5 text-sm leading-7 text-muted">{service.text}</p>
                  <span className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-wine">
                    انتقل إلى الصفحة
                    <Icon
                      name="arrow"
                      size={16}
                      className="transition-transform group-hover:-translate-x-1 motion-reduce:transition-none"
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* More services and help */}
        <section
          aria-labelledby="more-services-title"
          className="grid gap-6 rounded-2xl border border-line bg-sand p-5 sm:p-8 lg:grid-cols-[1.4fr_1fr] lg:items-center"
        >
          <div>
            <h2 id="more-services-title" className="font-display text-2xl font-bold text-ink md:text-3xl">
              خدمات إضافية
            </h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {moreServices.map(({ icon, href, label }) => (
                <li key={href}>
                  <Link href={href} className="button button-outline bg-paper">
                    <Icon name={icon} size={17} />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-line bg-paper p-5">
            <p className="font-semibold text-ink">هل تحتاج إلى مساعدة؟</p>
            <p className="mt-1 text-sm leading-7 text-muted">
              فريقنا جاهز للإجابة عن استفساراتكم حول العضوية والخدمات.
            </p>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm font-semibold text-wine">
              <a className="inline-flex min-h-11 items-center gap-2 hover:underline" href={contact.phoneHref}>
                <Icon name="phone" size={17} />
                <bdi dir="ltr">{contact.phone}</bdi>
              </a>
              <a
                className="inline-flex min-h-11 items-center gap-2 hover:underline"
                href={`mailto:${contact.email}`}
              >
                <Icon name="mail" size={17} />
                <bdi dir="ltr">{contact.email}</bdi>
              </a>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
