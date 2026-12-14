import { Label } from './Label'
import { TextLink } from './TextLink'

type SectionTitleProps = {
  eyebrow?: string
  title: string
  href?: string
  link?: string
  /** Id for the heading so the parent section can reference it via aria-labelledby. */
  id?: string
}

export function SectionTitle({ eyebrow, title, href, link, id }: SectionTitleProps) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-3 border-b border-line pb-5 text-wine md:mb-10">
      <div>
        {eyebrow && <Label>{eyebrow}</Label>}
        <h2
          id={id}
          className="mt-2 font-display text-[clamp(2rem,3.8vw,3.15rem)] leading-tight font-bold text-ink"
        >
          {title}
        </h2>
      </div>
      {href && link && <TextLink href={href}>{link}</TextLink>}
    </div>
  )
}
