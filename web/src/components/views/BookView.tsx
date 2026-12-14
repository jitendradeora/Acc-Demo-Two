import { Icon } from '@/components/ui/Icon'
import { PageBanner } from '@/components/ui/PageBanner'
import { Photo } from '@/components/ui/Photo'
import { publicationsSiteUrl } from '@/lib/site'
import type { Book } from '@/types/content'

export function BookView({ book }: { book: Book }) {
  return (
    <main id="main-content">
      <PageBanner title={book.title} section="المنشورات" parent={publicationsSiteUrl} />
      <div className="layout-width grid items-start gap-8 py-12 md:grid-cols-[minmax(220px,.72fr)_1fr]">
        <Photo
          src={book.src}
          alt={book.title}
          className="aspect-[3/4] max-h-[620px] border border-line bg-sand"
          priority
          contain
        />
        <div className="border border-line bg-paper p-6 md:p-10">
          <p className="text-sm text-muted">{book.category}</p>
          {book.description && <p className="mt-3 mb-5 leading-8 whitespace-pre-line">{book.description}</p>}
          <a href={book.reader} className="button button-wine" target="_blank" rel="noopener noreferrer">
            اقرأ المنشور <Icon name="external" size={17} />
            <span className="sr-only">(يفتح في نافذة جديدة)</span>
          </a>
        </div>
      </div>
    </main>
  )
}
