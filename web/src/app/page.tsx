import { EventsSection } from '@/components/home/EventsSection'
import { HeroSection } from '@/components/home/HeroSection'
import { JoinSection } from '@/components/home/JoinSection'
import { LatestNewsSection } from '@/components/home/LatestNewsSection'
import { MissionSection } from '@/components/home/MissionSection'
import { NewsletterSection } from '@/components/home/NewsletterSection'
import { ProgramsSection } from '@/components/home/ProgramsSection'
import { SpotlightBar } from '@/components/home/SpotlightBar'

import type { Metadata } from 'next'

const bannerPhoto = '/club/c62ba21cef17a9.webp'

export const metadata: Metadata = {
  alternates: { canonical: '/' },
  openGraph: { url: '/', images: [bannerPhoto] },
}

export default function HomePage() {
  return (
    <main id="main-content">
      <HeroSection />
      <SpotlightBar />
      <MissionSection />
      <EventsSection />
      <LatestNewsSection />
      <ProgramsSection />
      <JoinSection />
      <NewsletterSection />
    </main>
  )
}
