import { PageBanner } from '@/components/ui/PageBanner'
import { TextLink } from '@/components/ui/TextLink'
import { officialSiteUrl } from '@/lib/site'

/** Placeholder for pages that could not be captured; hands off to the official site. */
export function UnavailableView({ path }: { path: string }) {
  return (
    <main id="main-content">
      <PageBanner title="المحتوى قيد الترحيل" />
      <div className="layout-width py-12">
        <TextLink href={`${officialSiteUrl}${path}`} className="text-wine">
          عرض الصفحة على الموقع الرسمي
        </TextLink>
      </div>
    </main>
  )
}
