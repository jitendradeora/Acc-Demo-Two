import { socials } from '@/lib/site'

import { Icon } from './Icon'

export function SocialLinks() {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {socials.map(({ icon, label, href }) => (
        <li key={href}>
          <a
            className="icon-button border border-line bg-paper text-wine hover:bg-beige"
            aria-label={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon name={icon} size={17} />
          </a>
        </li>
      ))}
    </ul>
  )
}
