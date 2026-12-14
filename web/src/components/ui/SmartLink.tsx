import Link from 'next/link'
import { type ComponentPropsWithoutRef } from 'react'

import { isInternalHref } from '@/lib/text'

type SmartLinkProps = ComponentPropsWithoutRef<'a'> & { href: string }

/** Uses next/link for in-app paths and a plain anchor for external, mailto: and tel: links. */
export function SmartLink({ href, ...props }: SmartLinkProps) {
  if (isInternalHref(href)) return <Link href={href} {...props} />
  return <a href={href} {...props} />
}
