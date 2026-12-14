'use client'

type FilterChipsProps = {
  options: string[]
  value: string
  onChange: (value: string) => void
  label?: string
}

/** Single-select toggle group rendered as pill buttons. */
export function FilterChips({ options, value, onChange, label = 'التصنيفات' }: FilterChipsProps) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((option) => (
        <button
          type="button"
          key={option}
          aria-pressed={value === option}
          onClick={() => onChange(option)}
          className="min-h-11 rounded-full border border-line bg-paper px-4 text-sm font-semibold text-wine transition hover:border-wine aria-pressed:border-wine aria-pressed:bg-wine aria-pressed:text-paper"
        >
          {option}
        </button>
      ))}
    </div>
  )
}
