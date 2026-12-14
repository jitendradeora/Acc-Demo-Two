import { PageBanner } from '@/components/ui/PageBanner'
import { TextLink } from '@/components/ui/TextLink'

import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'الصفحة غير موجودة',
  robots: { index: false, follow: true },
}

export default function NotFound() {
  return (
    <main id="main-content">
      <PageBanner title="الصفحة غير موجودة" />
      <div className="layout-width flex min-h-56 flex-wrap items-start gap-5 py-10 text-wine">
        <TextLink href="/">العودة إلى الرئيسية</TextLink>
        <TextLink href="/search">البحث في الموقع</TextLink>
      </div>
    </main>
  )
}
