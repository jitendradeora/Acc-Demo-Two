import { Label } from '@/components/ui/Label'
import { TextLink } from '@/components/ui/TextLink'
import { home } from '@/lib/content'

export function SpotlightBar() {
  return (
    <aside aria-label="في المشهد الثقافي" className="border-b border-line bg-paper">
      <div className="layout-width flex min-h-15 flex-wrap items-center justify-between gap-x-4 py-2 text-wine">
        <Label>في المشهد الثقافي</Label>
        <TextLink href={home.spotlightUrl} className="text-sm">
          {home.spotlight}
        </TextLink>
      </div>
    </aside>
  )
}
