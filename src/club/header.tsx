'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { club, nav } from './site'
import { Icon } from './graphics'

export function Header() {
  const path = usePathname()
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const mobile = useRef<HTMLElement>(null)
  useEffect(() => { if (open) mobile.current?.querySelector('a')?.focus() }, [open])
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1140px)')
    const closeOnDesktop = () => { if (desktop.matches) setOpen(false) }
    desktop.addEventListener('change', closeOnDesktop)
    return () => desktop.removeEventListener('change', closeOnDesktop)
  }, [])
  const active = (href: string) => href === '/' ? path === href : path === href || path.startsWith(href + '/') ||
    (href === '/opinions' && path.startsWith('/opinion/')) ||
    (href === '/membership' && /^\/(membership-|lecture-|condolence-|facility-|service-|share)/.test(path))
  const links = (mobileView = false) => nav.map(([label, href]) => {
    const external = href.startsWith('http')
    return <a key={href} href={href} aria-current={!external && active(href) ? 'page' : undefined}
      target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined}
      onClick={() => setOpen(false)}
      className={mobileView ? 'flex min-h-12 items-center rounded-lg border border-line bg-paper px-4 py-2 text-sm leading-6 font-medium text-ink transition-colors hover:bg-cream aria-[current=page]:border-wine aria-[current=page]:bg-beige aria-[current=page]:font-bold aria-[current=page]:text-wine' : 'nav-link'}>{label}{external && <span className="sr-only"> (يفتح في موقع جديد)</span>}</a>
  })
  return <header className="relative z-30 border-b border-line bg-paper" onKeyDown={(event) => {
    if (open && event.key === 'Escape') { event.preventDefault(); setOpen(false); toggle.current?.focus() }
  }}>
    <div className="mx-auto flex min-h-[76px] w-[min(100%-2.75rem,1330px)] items-center justify-between gap-4 py-2 lg:min-h-[88px] min-[1140px]:w-[min(100%-3rem,1330px)] xl:gap-6">
      <a href="/" className="flex min-h-11 shrink-0 items-center rounded-lg" aria-label={club}>
        <Image src="/club/logo.webp" width={90} height={56} alt="" className="h-auto w-[74px] lg:w-[90px]" />
      </a>
      <nav aria-label="القائمة الرئيسية" className="hidden min-w-0 flex-1 flex-wrap items-center justify-between gap-x-3 gap-y-1 min-[1140px]:flex xl:gap-x-4">{links()}</nav>
      <div className="flex shrink-0 items-center gap-2.5 sm:gap-3 min-[1140px]:border-s min-[1140px]:border-line min-[1140px]:ps-3 xl:ps-4">
        <a className="icon-button border border-line bg-sand text-wine hover:border-wine hover:bg-beige" href="/search" aria-label="البحث"><Icon name="search" size={20} /></a>
        <a href="/membership/registration" className="button button-wine hidden whitespace-nowrap min-[530px]:inline-flex lg:gap-2 lg:px-3 xl:px-[18px]"><Icon name="member" size={17} />تسجيل العضوية</a>
        <button ref={toggle} className="icon-button border border-line bg-sand text-wine hover:border-wine hover:bg-beige aria-expanded:border-wine aria-expanded:bg-beige min-[1140px]:hidden" type="button" aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? 'إغلاق القائمة' : 'فتح القائمة'} onClick={() => setOpen((value) => !value)}><Icon name={open ? 'close' : 'menu'} /></button>
      </div>
    </div>
    <nav ref={mobile} hidden={!open} id="mobile-nav" aria-label="قائمة الهاتف" className="max-h-[calc(100dvh-76px)] overflow-auto border-t border-line bg-sand py-4 lg:max-h-[calc(100dvh-88px)] min-[1140px]:hidden">
      <div className="layout-width">
        <div className="grid grid-cols-2 gap-2.5 sm:gap-3">{links(true)}</div>
        <a href="/membership/registration" className="button button-wine mt-4 w-full min-[530px]:hidden"><Icon name="member" size={17} />تسجيل العضوية</a>
      </div>
    </nav>
  </header>
}
