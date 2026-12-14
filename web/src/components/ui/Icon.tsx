import { cn } from '@/lib/cn'

const paths = {
  arrow: 'M19 12H5m6-6-6 6 6 6',
  back: 'M5 12h14m-6-6 6 6-6 6',
  down: 'm6 9 6 6 6-6',
  up: 'm6 15 6-6 6 6',
  search: 'M21 21l-5-5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z',
  menu: 'M3 6h18M3 12h18M3 18h18',
  close: 'm6 6 12 12M18 6 6 18',
  member: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m11-14a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm6 1v6m-3-3h6',
  book: 'M12 7C8 3 4 4 2 5v14c3-1 6-1 10 2 4-3 7-3 10-2V5c-2-1-6-2-10 2zm0 0v14',
  pen: 'M3 21l4-1 13-13-4-4L3 16v5Zm10-15 4 4',
  people:
    'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m20 0v-2a4 4 0 0 0-3-4M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm8-8a4 4 0 0 1 0 8',
  spark: 'M12 2c0 6-4 10-10 10 6 0 10 4 10 10 0-6 4-10 10-10-6 0-10-4-10-10Z',
  calendar: 'M4 5h16a1 1 0 0 1 1 1v14H3V6a1 1 0 0 1 1-1Zm-1 5h18M8 3v4m8-4v4',
  pin: 'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Zm-5 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  phone: 'M4 3h4l2 5-3 2c1 3 4 6 7 7l2-3 5 2v4c-1 3-8 1-13-4S1 4 4 3Z',
  mail: 'M3 5h18v14H3zM3 6l9 7 9-7',
  play: 'm9 5 11 7-11 7V5Z',
  expand: 'M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5',
  external: 'M13 4h7v7m0-7-9 9m6 0v7H4V7h7',
  instagram:
    'M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Zm9 9a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm2-6h.01',
  youtube: 'M6 5h12a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3Zm4 4 5 3-5 3z',
  x: 'M4 4h4l12 16h-4L4 4Zm16 0-7 8m-2 2-7 6',
  facebook: 'M14 22v-9h3l.5-4H14V7c0-1 .5-2 2-2h2V2h-3a5 5 0 0 0-5 5v2H7v4h3v9',
  linkedin: 'M4 9v11m0-16v.01M10 20V9m0 4a5 5 0 0 1 10 0v7',
} as const

export type IconName = keyof typeof paths

type IconProps = {
  name: IconName
  size?: number
  className?: string
}

/** Decorative stroke icon; always hidden from assistive technology. */
export function Icon({ name, size = 20, className }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className={cn('shrink-0', className)}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.55"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  )
}
