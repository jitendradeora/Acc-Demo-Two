import { ContactForm } from '@/components/forms/ContactForm'
import { Icon } from '@/components/ui/Icon'
import { PageBanner } from '@/components/ui/PageBanner'
import { SocialLinks } from '@/components/ui/SocialLinks'
import { TextLink } from '@/components/ui/TextLink'
import { home } from '@/lib/content'
import { contact } from '@/lib/site'

const contactLink = 'inline-flex min-h-11 items-center gap-3 hover:underline'

export function ContactView() {
  return (
    <main id="main-content">
      <PageBanner title="تواصل معنا" description="نحن هنا للإجابة على استفساراتكم واقتراحاتكم." />
      <div className="layout-width grid gap-6 py-12 md:grid-cols-[.75fr_1.25fr]">
        <div className="border border-line bg-sand p-6 text-wine md:p-8">
          <h2 className="mb-4 font-display text-3xl font-bold text-ink">معلومات الاتصال</h2>
          <div className="grid gap-2 [&_h3]:text-ink">
            <h3 className="font-semibold">العنوان</h3>
            <a
              className={`${contactLink} leading-7`}
              href={home.mapLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name="pin" />
              {contact.address}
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

        <div className="border border-line bg-paper md:col-span-2">
          <iframe
            title="موقع النادي الثقافي العربي - الشارقة على خرائط جوجل"
            src={home.map}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="h-80 w-full border-0"
          />
          <div className="px-5">
            <TextLink href={home.mapLink} className="text-wine">
              افتح في خرائط جوجل
            </TextLink>
          </div>
        </div>
      </div>
    </main>
  )
}
