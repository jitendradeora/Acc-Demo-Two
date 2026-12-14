import Link from 'next/link'

import { VideoButton } from '@/components/media/VideoButton'
import { Icon } from '@/components/ui/Icon'
import { home } from '@/lib/content'

import { HeroArtwork } from './HeroArtwork'

export function HeroSection() {
  return (
    <section
      aria-labelledby="club-hero-title"
      className="isolate border-b border-line bg-linear-to-bl from-paper via-ivory to-beige"
    >
      <div className="layout-width grid items-center gap-8 py-10 md:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] md:gap-10 md:py-14 lg:gap-16 lg:py-16">
        <div className="hero-intro min-w-0 text-ink">
          <p className="mb-5 flex items-center gap-3 text-sm leading-7 font-semibold text-wine">
            <span aria-hidden="true" className="size-2 shrink-0 rotate-45 bg-wine" />
            الشارقة، الإمارات العربية المتحدة
          </p>
          <h1
            id="club-hero-title"
            className="font-display text-[clamp(2.8rem,6.25vw,6.2rem)] leading-[1.02] font-bold"
          >
            <span className="block">النادي الثقافي</span> <span className="block">العربي</span>
            <span className="sr-only"> بالشارقة</span>
          </h1>
          <div aria-hidden="true" className="mt-5 h-1 w-16 rounded-full bg-gold md:mt-6" />
          <p className="mt-5 max-w-[48ch] text-base leading-8 text-muted lg:text-lg lg:leading-9">
            {home.intro}
          </p>
          <div className="mt-6 flex flex-wrap gap-2.5 sm:gap-3 md:mt-8">
            <Link href="/about" className="button button-wine">
              اكتشف النادي
              <Icon name="arrow" size={17} />
            </Link>
            <Link href="/events" className="button button-outline">
              استكشف الفعاليات
              <Icon name="calendar" size={17} />
            </Link>
          </div>
          <div className="mt-3">
            <VideoButton label={home.video} />
          </div>
        </div>
        <HeroArtwork />
      </div>
    </section>
  )
}
