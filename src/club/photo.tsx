'use client'

import Image from 'next/image'
import { useState } from 'react'
import { Rosette } from './graphics'

export function Photo({ src, alt, className = '', sizes = '(max-width: 700px) 100vw, 45vw', eager = false, contain = false }: {
  src?: string; alt: string; className?: string; sizes?: string; eager?: boolean; contain?: boolean
}) {
  const [broken, setBroken] = useState('')
  return <div className={`${className.split(' ').includes('absolute') ? '' : 'relative'} isolate overflow-hidden bg-beige ${className}`}>
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-wine" aria-hidden={!!src && broken !== src}>
      <Rosette className="size-16 opacity-45" />
      {(!src || broken === src) && <span className="px-3 text-center text-sm">{alt || 'الصورة غير متاحة'}</span>}
    </div>
    {src && broken !== src && <Image fill alt={alt} src={src} sizes={sizes} fetchPriority={eager ? 'high' : undefined}
      loading={eager ? 'eager' : 'lazy'} onError={() => setBroken(src)}
      className={`transition-transform duration-700 motion-reduce:transition-none ${contain ? 'object-contain' : 'object-cover'}`} />}
  </div>
}
