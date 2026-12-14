'use client'

import { useState } from 'react'

import { Icon } from '@/components/ui/Icon'
import { Modal } from '@/components/ui/Modal'
import { introVideo } from '@/lib/site'

/** Opens the club's intro video in a modal; the YouTube iframe loads only on demand. */
export function VideoButton({ label }: { label: string }) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        className="group inline-flex min-h-11 items-center gap-2.5 text-start text-sm font-medium text-darkwine hover:underline hover:underline-offset-4"
      >
        <span className="grid size-8 shrink-0 place-items-center rounded-full border border-wine/50 text-wine transition-colors group-hover:bg-wine group-hover:text-paper">
          <Icon name="play" size={13} />
        </span>
        {label}
      </button>
      {open && (
        <Modal title={label} onClose={() => setOpen(false)}>
          <iframe
            className="aspect-video w-full"
            title={label}
            src={introVideo.embedUrl}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
          <a
            className="m-3 inline-flex min-h-11 items-center text-sm text-wine underline"
            href={introVideo.watchUrl}
          >
            مشاهدة على يوتيوب
          </a>
        </Modal>
      )}
    </>
  )
}
