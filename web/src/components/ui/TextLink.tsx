import { type ReactNode } from 'react'

import { cn } from '@/lib/cn'

import { Icon } from './Icon'
import { SmartLink } from './SmartLink'

type TextLinkProps = {
  href: string
  children: ReactNode
  className?: string
}

/** Inline call-to-action link with a trailing arrow that nudges on hover. */
export function TextLink({ href, children, className }: TextLinkProps) {
  return (
    <SmartLink
      href={href}
      className={cn(
        'group inline-flex min-h-11 w-fit items-center gap-2 font-semibold hover:underline hover:underline-offset-4',
        className,
      )}
    >
      {children}
      <Icon
        name="arrow"
        size={17}
        className="transition-transform group-hover:-translate-x-1 motion-reduce:transition-none"
      />
    </SmartLink>
  )
}
