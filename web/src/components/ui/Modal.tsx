'use client'

import { type ReactNode, useEffect, useRef } from 'react'

import { Icon } from './Icon'

type ModalProps = {
  title: string
  onClose: () => void
  children: ReactNode
}

/**
 * Native <dialog> modal: focus is trapped by the browser, Escape closes it,
 * clicking the backdrop closes it and focus returns to the opener on unmount.
 */
export function Modal({ title, onClose, children }: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null
    const dialog = ref.current
    dialog?.showModal()
    return () => {
      dialog?.close()
      opener?.focus()
    }
  }, [])

  return (
    <dialog
      ref={ref}
      aria-label={title}
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
      className="fixed inset-0 m-auto max-h-[90dvh] w-[min(92vw,850px)] overflow-auto border border-gold bg-paper text-ink shadow-2xl backdrop:bg-darkwine/80"
    >
      <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-2">
        <h2 className="font-display text-xl font-bold text-wine">{title}</h2>
        <button
          type="button"
          autoFocus
          className="icon-button text-wine"
          onClick={onClose}
          aria-label="إغلاق"
        >
          <Icon name="close" />
        </button>
      </div>
      {children}
    </dialog>
  )
}
