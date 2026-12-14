import Link from 'next/link'

import { Icon } from '@/components/ui/Icon'
import { Label } from '@/components/ui/Label'
import { Rosette } from '@/components/ui/Rosette'
import { cn } from '@/lib/cn'
import { memberLinks } from '@/lib/site'

export function JoinSection() {
  return (
    <section
      aria-labelledby="join-title"
      className="relative isolate overflow-hidden bg-wine py-14 text-paper md:py-20"
    >
      <Rosette className="pointer-events-none absolute -bottom-42 -left-20 size-[480px] text-gold opacity-30" />
      <div className="layout-width relative grid gap-7 md:grid-cols-[1.2fr_1fr] md:items-center">
        <div>
          <div className="text-goldlight">
            <Label>انضم إلينا</Label>
          </div>
          <h2
            id="join-title"
            className="mt-1 font-display text-[clamp(2.65rem,5vw,4rem)] leading-tight font-bold"
          >
            انضم إلى عائلة النادي
          </h2>
          <p className="mt-3 max-w-lg leading-8 text-cream">
            اختر الطريقة التي تناسبك للمشاركة في أنشطة النادي والاستفادة من خدماته المتنوعة.
          </p>
        </div>
        <div className="grid gap-2 sm:grid-cols-2">
          {memberLinks.map(([label, href], index) => (
            <Link
              key={href}
              href={href}
              className={cn('button justify-between', index === 0 ? 'button-gold' : 'button-light')}
            >
              {label}
              <Icon name="arrow" size={17} />
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
