import { PageBanner } from '@/components/ui/PageBanner'
import { Rosette } from '@/components/ui/Rosette'
import { TextLink } from '@/components/ui/TextLink'
import type { Program } from '@/types/content'

export function ProgramView({ program }: { program: Program }) {
  return (
    <main id="main-content">
      <PageBanner title={program.title} section="البرامج" parent="/programs" />
      <section className="layout-width py-12">
        <div className="relative isolate overflow-hidden border border-line bg-paper p-8 md:p-12">
          <Rosette className="pointer-events-none absolute -top-18 -left-15 -z-10 size-64 text-gold opacity-30" />
          <p className="max-w-3xl text-lg leading-9 text-ink">{program.description}</p>
          <TextLink href="/programs" className="mt-4 text-wine">
            عرض البرامج
          </TextLink>
        </div>
      </section>
    </main>
  )
}
