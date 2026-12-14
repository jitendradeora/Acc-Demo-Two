'use client'

import { useEffect, useState } from 'react'

import { Icon } from '@/components/ui/Icon'

export const PAGE_BOTTOM_ID = 'page-bottom'

/** Floating shortcut to the footer, shown once the reader is halfway down the page. */
export function ScrollToBottom() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const update = () => {
      const root = document.documentElement
      const distance = root.scrollHeight - root.clientHeight
      setVisible(distance > 0 && window.scrollY >= distance / 2)
    }
    update()
    const observer = new ResizeObserver(update)
    observer.observe(document.body)
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  if (!visible) return null

  return (
    <a
      href={`#${PAGE_BOTTOM_ID}`}
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
        const target = document.getElementById(PAGE_BOTTOM_ID)
        if (!target) return
        event.preventDefault()
        target.focus({ preventScroll: true })
        target.scrollIntoView({ block: 'end', behavior: 'instant' })
      }}
      className="fixed end-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-20 inline-flex min-h-11 items-center gap-2 rounded-full border border-paper/45 bg-darkwine px-4 text-sm font-semibold text-paper shadow-lg hover:bg-wine focus-visible:outline-offset-4 sm:end-6 sm:bottom-6"
    >
      <Icon name="down" size={17} />
      انتقل إلى أسفل الصفحة
    </a>
  )
}
