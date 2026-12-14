import { type ReactNode } from 'react'

/** Small eyebrow label with a diamond marker. */
export function Label({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-center gap-2.5 text-sm font-semibold">
      <span className="size-1.5 rotate-45 bg-gold" aria-hidden="true" />
      {children}
    </div>
  )
}
