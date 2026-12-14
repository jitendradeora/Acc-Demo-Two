import { NewsletterForm } from '@/components/forms/NewsletterForm'
import { Icon } from '@/components/ui/Icon'
import { home } from '@/lib/content'

export function NewsletterSection() {
  return (
    <section
      aria-labelledby="newsletter-title"
      className="border-b border-line bg-sand py-12 text-wine md:py-16"
    >
      <div className="layout-width grid items-center gap-7 md:grid-cols-[1fr_1fr] md:gap-12">
        <div className="flex items-start gap-4">
          <span aria-hidden="true" className="grid size-12 shrink-0 place-items-center border border-gold">
            <Icon name="mail" size={25} />
          </span>
          <div>
            <h2 id="newsletter-title" className="font-display text-3xl font-bold text-ink md:text-4xl">
              {home.newsletterTitle}
            </h2>
            <p className="mt-2 text-sm leading-7 text-muted">{home.newsletterDescription}</p>
          </div>
        </div>
        <NewsletterForm />
      </div>
    </section>
  )
}
