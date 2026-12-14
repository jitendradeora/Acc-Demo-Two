'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

import { Icon } from '@/components/ui/Icon'
import { club, logo, primaryNav } from '@/lib/site'
import { isInternalHref } from '@/lib/text'

const DESKTOP_QUERY = '(min-width: 1140px)'
const servicePaths = /^\/(membership-|lecture-|condolence-|facility-|service-|share)/

function isActive(path: string, href: string): boolean {
  if (href === '/') return path === '/'
  return (
    path === href ||
    path.startsWith(`${href}/`) ||
    (href === '/opinions' && path.startsWith('/opinion/')) ||
    (href === '/membership' && servicePaths.test(path))
  )
}

const mobileLinkClass =
  'flex min-h-12 items-center rounded-lg border border-line bg-paper px-4 py-2 text-sm leading-6 font-medium text-ink transition-colors hover:bg-cream aria-[current=page]:border-wine aria-[current=page]:bg-beige aria-[current=page]:font-bold aria-[current=page]:text-wine'

export function Header() {
  const path = usePathname()
  const [open, setOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const mobileNavRef = useRef<HTMLElement>(null)

  // Move focus into the mobile menu when it opens.
  useEffect(() => {
    if (open) mobileNavRef.current?.querySelector('a')?.focus()
  }, [open])

  // Close the mobile menu when the viewport grows to the desktop layout.
  useEffect(() => {
    const desktop = window.matchMedia(DESKTOP_QUERY)
    const closeOnDesktop = () => {
      if (desktop.matches) setOpen(false)
    }
    desktop.addEventListener('change', closeOnDesktop)
    return () => desktop.removeEventListener('change', closeOnDesktop)
  }, [])

  const close = () => setOpen(false)

  const renderLinks = (mobile: boolean) =>
    primaryNav.map(([label, href]) => {
      const className = mobile ? mobileLinkClass : 'nav-link'
      if (!isInternalHref(href)) {
        return (
          <a key={href} href={href} target="_blank" rel="noopener noreferrer" className={className}>
            {label}
            <span className="sr-only"> (يفتح في نافذة جديدة)</span>
          </a>
        )
      }
      return (
        <Link
          key={href}
          href={href}
          aria-current={isActive(path, href) ? 'page' : undefined}
          onClick={close}
          className={className}
        >
          {label}
        </Link>
      )
    })

  return (
    <header
      className="relative z-30 border-b border-line bg-paper"
      onKeyDown={(event) => {
        if (open && event.key === 'Escape') {
          event.preventDefault()
          close()
          toggleRef.current?.focus()
        }
      }}
    >
      <div className="mx-auto flex min-h-[76px] w-[min(100%-2.75rem,1330px)] items-center justify-between gap-4 py-2 min-[1140px]:w-[min(100%-3rem,1330px)] lg:min-h-[88px] xl:gap-6">
        <Link href="/" className="flex min-h-11 shrink-0 items-center rounded-lg" aria-label={club}>
          <Image
            src={logo.src}
            width={logo.width}
            height={logo.height}
            alt=""
            priority
            className="h-auto w-[74px] lg:w-[90px]"
          />
        </Link>

        <nav
          aria-label="القائمة الرئيسية"
          className="hidden min-w-0 flex-1 flex-wrap items-center justify-between gap-x-3 gap-y-1 min-[1140px]:flex xl:gap-x-4"
        >
          {renderLinks(false)}
        </nav>

        <div className="flex shrink-0 items-center gap-2.5 min-[1140px]:border-s min-[1140px]:border-line min-[1140px]:ps-3 sm:gap-3 xl:ps-4">
          <Link
            className="icon-button border border-line bg-sand text-wine hover:border-wine hover:bg-beige"
            href="/search"
            aria-label="البحث"
          >
            <Icon name="search" size={20} />
          </Link>
          <Link
            href="/membership/registration"
            className="button button-wine hidden whitespace-nowrap min-[530px]:inline-flex lg:gap-2 lg:px-3 xl:px-[18px]"
          >
            <Icon name="member" size={17} />
            تسجيل العضوية
          </Link>
          <button
            ref={toggleRef}
            className="icon-button border border-line bg-sand text-wine hover:border-wine hover:bg-beige aria-expanded:border-wine aria-expanded:bg-beige min-[1140px]:hidden"
            type="button"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'إغلاق القائمة' : 'فتح القائمة'}
            onClick={() => setOpen((value) => !value)}
          >
            <Icon name={open ? 'close' : 'menu'} />
          </button>
        </div>
      </div>

      <nav
        ref={mobileNavRef}
        hidden={!open}
        id="mobile-nav"
        aria-label="قائمة الهاتف"
        className="max-h-[calc(100dvh-76px)] overflow-auto border-t border-line bg-sand py-4 min-[1140px]:hidden lg:max-h-[calc(100dvh-88px)]"
      >
        <div className="layout-width">
          <div className="grid grid-cols-2 gap-2.5 sm:gap-3">{renderLinks(true)}</div>
          <Link
            href="/membership/registration"
            onClick={close}
            className="button button-wine mt-4 w-full min-[530px]:hidden"
          >
            <Icon name="member" size={17} />
            تسجيل العضوية
          </Link>
        </div>
      </nav>
    </header>
  )
}
