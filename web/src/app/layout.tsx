import { type ReactNode } from 'react'

import { Analytics } from '@/components/layout/Analytics'
import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'
import { PAGE_BOTTOM_ID, ScrollToBottom } from '@/components/layout/ScrollToBottom'
import { JsonLd } from '@/components/seo/JsonLd'
import { cn } from '@/lib/cn'
import { naskhArabic, plexArabic } from '@/lib/fonts'
import { organizationSchema } from '@/lib/seo'
import { allowIndexing, club, clubEnglish, logo, siteDescription, siteUrl } from '@/lib/site'

import type { Metadata, Viewport } from 'next'

import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: club, template: `%s | ${club}` },
  description: siteDescription,
  applicationName: club,
  keywords: ['النادي الثقافي العربي', 'الشارقة', 'ثقافة', 'فعاليات', 'أدب', clubEnglish],
  robots: allowIndexing ? { index: true, follow: true } : { index: false, follow: false },
  icons: { icon: logo.src, apple: logo.src },
  openGraph: {
    type: 'website',
    siteName: club,
    title: club,
    description: siteDescription,
    locale: 'ar_AE',
    url: '/',
  },
  twitter: { card: 'summary_large_image', site: '@shjarabclub' },
  formatDetection: { telephone: false, email: false, address: false },
}

export const viewport: Viewport = {
  themeColor: '#005c68',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ar-AE" dir="rtl" className={cn(plexArabic.variable, naskhArabic.variable)}>
      <body className="min-h-screen bg-ivory text-ink antialiased">
        <a className="skip-link" href="#main-content">
          انتقل إلى المحتوى
        </a>
        <div id="root">
          <Header />
          {children}
          <Footer />
          <div id={PAGE_BOTTOM_ID} tabIndex={-1} />
          <ScrollToBottom />
        </div>
        <JsonLd data={organizationSchema} />
        <Analytics />
      </body>
    </html>
  )
}
