import { Icon, type IconName } from '@/components/ui/Icon'
import { TextLink } from '@/components/ui/TextLink'
import { cn } from '@/lib/cn'
import type { Program } from '@/types/content'

const programIcons: IconName[] = ['spark', 'people', 'book', 'pen', 'member']

type ProgramCardProps = {
  program: Program
  index?: number
  icon?: IconName
  /** `compact` is used on the home page, `full` on the programs listing. */
  variant?: 'compact' | 'full'
  tone?: 'ivory' | 'sand'
  linkLabel?: string
  clamp?: boolean
}

export function ProgramCard({
  program,
  index = 0,
  icon,
  variant = 'full',
  tone = 'ivory',
  linkLabel = 'اكتشف المزيد',
  clamp = true,
}: ProgramCardProps) {
  const compact = variant === 'compact'
  const Heading = compact ? 'h3' : 'h2'

  return (
    <article
      className={cn(
        'flex flex-col items-start rounded-xl border border-line',
        compact ? (tone === 'sand' ? 'bg-sand p-5' : 'bg-ivory p-5') : 'bg-paper p-6',
      )}
    >
      <Icon
        name={icon ?? programIcons[index] ?? 'spark'}
        size={compact ? 26 : 30}
        className={cn('text-wine', !compact && 'mb-3')}
      />
      <Heading className={cn('font-display font-bold text-ink', compact ? 'mt-3 text-2xl' : 'text-3xl')}>
        {program.title}
      </Heading>
      <p
        className={cn(
          compact ? 'mb-3 text-sm leading-7' : 'mt-2 mb-4 leading-8',
          clamp && 'line-clamp-3',
          'text-muted',
        )}
      >
        {program.description}
      </p>
      <TextLink href={program.path} className={cn('mt-auto text-wine', compact && 'text-sm')}>
        {linkLabel}
      </TextLink>
    </article>
  )
}
