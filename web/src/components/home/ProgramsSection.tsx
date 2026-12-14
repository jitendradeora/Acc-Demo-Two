import { ProgramCard } from '@/components/programs/ProgramCard'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { home, programs } from '@/lib/content'

export function ProgramsSection() {
  return (
    <section aria-labelledby="home-programs-title" className="border-y border-line bg-paper py-14 md:py-20">
      <div className="layout-width">
        <SectionTitle
          id="home-programs-title"
          eyebrow="البرامج والخدمات"
          title="برامجنا"
          href="/programs"
          link="عرض البرامج"
        />
        <p className="mb-7 max-w-2xl text-base leading-8 text-muted">{home.programIntro}</p>
        <div className="grid items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {programs.map((program, index) => (
            <ProgramCard key={program.path} program={program} index={index} variant="compact" />
          ))}
          <ProgramCard
            variant="compact"
            tone="sand"
            icon="member"
            program={{
              path: '/membership',
              title: 'الخدمات',
              description: 'اختر الطريقة التي تناسبك للمشاركة في أنشطة النادي والاستفادة من خدماته المتنوعة.',
            }}
            linkLabel="عرض الخدمات"
            clamp={false}
          />
        </div>
      </div>
    </section>
  )
}
