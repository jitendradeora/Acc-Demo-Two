import { EditorialCard } from '@/components/ui/EditorialCard'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { homeEventCards } from '@/lib/content'

export function EventsSection() {
  return (
    <section aria-labelledby="home-events-title" className="border-y border-line bg-sand py-14 md:py-20">
      <div className="layout-width">
        <SectionTitle
          id="home-events-title"
          eyebrow="الفعاليات"
          title="فعالياتنا"
          href="/events"
          link="عرض كل الفعاليات"
        />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {homeEventCards.map((item) => (
            <li key={item.path} className="min-w-0">
              <EditorialCard item={item} mode="event" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
