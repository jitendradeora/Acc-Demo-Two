'use client'

import { useEffect, useState } from 'react'

import { Icon } from '@/components/ui/Icon'

/** Scroll distance (px) after which the button appears. */
const SHOW_AFTER = 400

/** Floating icon-only "back to top" button, shown once the reader has scrolled down. */
export function ScrollToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const update = () => setVisible(window.scrollY > SHOW_AFTER)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  if (!visible) return null

  return (
    <button
      type="button"
      onClick={() => {
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
        // Return keyboard focus to the top of the page as well.
        document.querySelector<HTMLElement>('#root a[href="/"]')?.focus({ preventScroll: true })
      }}
      aria-label="العودة إلى أعلى الصفحة"
      title="العودة إلى أعلى الصفحة"
      className="icon-button fixed end-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-20 border border-paper/45 bg-darkwine text-paper shadow-lg hover:bg-wine focus-visible:outline-offset-4 sm:end-6 sm:bottom-6"
    >
      <Icon name="up" size={18} />
    </button>
  )
}
