import { PageBanner, TextLink } from '@/club/ui'

export default function NotFound() {
  return <main id="main-content">
    <PageBanner title="الصفحة غير موجودة" />
    <div className="layout-width flex min-h-56 flex-wrap items-start gap-5 py-10 text-wine">
      <TextLink href="/">العودة إلى الرئيسية</TextLink><TextLink href="/search">البحث في الموقع</TextLink>
    </div>
  </main>
}
