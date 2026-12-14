import { ContactForm } from '@/components/forms/ContactForm'
import { Icon } from '@/components/ui/Icon'
import { PageBanner } from '@/components/ui/PageBanner'
import { SocialLinks } from '@/components/ui/SocialLinks'
import { home } from '@/lib/content'
import { contact } from '@/lib/site'

const contactLink = 'inline-flex min-h-11 items-center gap-3 hover:underline'

export function ContactView() {
  return (
    <main id="main-content">
      <PageBanner title="تواصل معنا" description="نحن هنا للإجابة على استفساراتكم واقتراحاتكم." />
      <div className="layout-width grid items-start gap-6 py-12 md:grid-cols-[.75fr_1.25fr]">
        <div className="border border-line bg-sand p-6 text-wine md:p-8">
          <h2 className="mb-4 font-display text-3xl font-bold text-ink">معلومات الاتصال</h2>
          <div className="grid gap-2 [&_h3]:text-ink">
            <h3 className="font-semibold">العنوان</h3>
            <p className="flex items-start gap-3 leading-7">
              <Icon name="pin" className="mt-1" />
              {contact.address}
            </p>
            <a
              className="button button-outline mt-1 mb-3 w-full justify-start bg-paper text-start"
              href={home.mapLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name="pin" size={17} />
              <span className="flex-1">صفحة النادي على خرائط جوجل</span>
              <Icon name="external" size={15} />
              <span className="sr-only">(يفتح في نافذة جديدة)</span>
            </a>
            <h3 className="font-semibold">اتصل بنا</h3>
            <a className={contactLink} href={contact.phoneHref}>
              <Icon name="phone" />
              <bdi dir="ltr">{contact.phone}</bdi>
            </a>
            <h3 className="font-semibold">البريد الإلكتروني</h3>
            <a className={contactLink} href={`mailto:${contact.email}`}>
              <Icon name="mail" />
              <bdi dir="ltr">{contact.email}</bdi>
            </a>
          </div>
          <div className="mt-4">
            <SocialLinks />
          </div>
        </div>

        <ContactForm />
      </div>
    </main>
  )
}
