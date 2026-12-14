'use client'

import { useMemo, useState } from 'react'

import { FilterChips } from '@/components/ui/FilterChips'
import { Icon } from '@/components/ui/Icon'
import { Modal } from '@/components/ui/Modal'
import { Photo } from '@/components/ui/Photo'
import type { GalleryItem } from '@/types/content'

const ALL = 'الكل'

export function Gallery({ items }: { items: GalleryItem[] }) {
  const [category, setCategory] = useState(ALL)
  const [active, setActive] = useState<GalleryItem | null>(null)

  const categories = useMemo(() => [ALL, ...new Set(items.map((image) => image.category))], [items])
  const visible = items.filter((image) => category === ALL || category === image.category)

  return (
    <>
      <div className="mb-7">
        <FilterChips options={categories} value={category} onChange={setCategory} />
      </div>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((image) => (
          <li key={image.title}>
            <button
              type="button"
              onClick={() => setActive(image)}
              aria-haspopup="dialog"
              className="group block h-full w-full border border-line bg-paper text-start hover:border-gold"
            >
              <Photo
                src={image.src}
                alt={image.alt ?? image.title}
                className="aspect-[4/3] [&_img]:group-hover:scale-105"
              />
              <span className="flex items-center justify-between gap-4 p-4 text-wine">
                <span>
                  <span className="block text-sm text-muted">{image.category}</span>
                  <span className="block font-display text-2xl font-bold">{image.title}</span>
                </span>
                <Icon name="expand" />
              </span>
            </button>
          </li>
        ))}
      </ul>
      {active && (
        <Modal title={active.title} onClose={() => setActive(null)}>
          <Photo
            src={active.src}
            alt={active.alt ?? active.title}
            className="h-[min(65dvh,620px)]"
            sizes="85vw"
            contain
          />
        </Modal>
      )}
    </>
  )
}
