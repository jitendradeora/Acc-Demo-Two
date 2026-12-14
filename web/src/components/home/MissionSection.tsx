import { Icon, type IconName } from '@/components/ui/Icon'
import { Label } from '@/components/ui/Label'
import { Photo } from '@/components/ui/Photo'
import { Rosette } from '@/components/ui/Rosette'
import { TextLink } from '@/components/ui/TextLink'
import { home } from '@/lib/content'

const objectiveIcons: IconName[] = ['book', 'pen', 'spark', 'people']

export function MissionSection() {
  return (
    <section
      id="mission"
      aria-labelledby="mission-title"
      className="layout-width grid gap-10 py-16 md:grid-cols-[1fr_1.02fr] md:items-center md:gap-14 lg:py-24"
    >
      <div>
        <div className="text-wine">
          <Label>عن النادي</Label>
        </div>
        <h2
          id="mission-title"
          className="mt-2 font-display text-[clamp(2.65rem,5vw,4rem)] leading-tight font-bold text-ink"
        >
          رسالة النادي
        </h2>
        <p className="mt-3 line-clamp-3 text-base leading-8 text-muted md:text-lg">{home.mission}</p>
        <ul className="mt-6 grid gap-x-6 sm:grid-cols-2">
          {home.objectives.map((objective, index) => (
            <li
              key={objective}
              className="flex items-start gap-2.5 border-t border-line py-3 text-sm leading-7"
            >
              <Icon name={objectiveIcons[index] ?? 'spark'} size={18} className="mt-1 text-wine" />
              {objective}
            </li>
          ))}
        </ul>
        <TextLink href="/news/688" className="mt-2 text-wine">
          اكتشف المزيد
        </TextLink>
      </div>
      <figure className="relative isolate m-0 pb-3 pl-3 md:pb-5 md:pl-5">
        <div className="absolute inset-0 top-3 right-3 -z-10 border border-gold md:top-5 md:right-5" />
        <Photo src={home.missionImage} alt="رسالة النادي" className="aspect-[5/3.45]" />
        <Rosette className="absolute -bottom-6 -left-6 hidden size-23 bg-ivory p-2 text-wine/70 md:block" />
      </figure>
    </section>
  )
}
