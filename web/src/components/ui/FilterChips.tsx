'use client'

import { cn } from '@/lib/cn'

type FilterChipsProps = {
  options: string[]
  value: string
  onChange: (value: string) => void
  label?: string
  /** Keep the chips on one line and scroll horizontally instead of wrapping. */
  scrollable?: boolean
}

/** Single-select toggle group rendered as pill buttons. */
export function FilterChips({
  options,
  value,
  onChange,
  label = 'التصنيفات',
  scrollable = false,
}: FilterChipsProps) {
  const group = (
    <div role="group" aria-label={label} className={cn('flex gap-2', scrollable ? 'w-max' : 'flex-wrap')}>
      {options.map((option) => (
        <button
          type="button"
          key={option}
          aria-pressed={value === option}
          onClick={() => onChange(option)}
          className="min-h-11 shrink-0 rounded-full border border-line bg-paper px-4 text-sm font-semibold whitespace-nowrap text-wine transition hover:border-wine aria-pressed:border-wine aria-pressed:bg-wine aria-pressed:text-paper"
        >
          {option}
        </button>
      ))}
    </div>
  )

  if (!scrollable) return group
  return (
    <div className="-m-1 [scrollbar-width:none] overflow-x-auto p-1 [&::-webkit-scrollbar]:hidden">
      {group}
    </div>
  )
}
