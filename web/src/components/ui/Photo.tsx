'use client'

import Image from 'next/image'
import { useState } from 'react'

import { cn } from '@/lib/cn'
import { canOptimizeImage } from '@/lib/images'

import { Rosette } from './Rosette'

type PhotoProps = {
  src?: string
  alt: string
  className?: string
  sizes?: string
  /** Load eagerly with high fetch priority (use for the LCP image). */
  priority?: boolean
  /** Letterbox the image instead of cropping it. */
  contain?: boolean
}

/**
 * Responsive image that fills its (aspect-ratio sized) frame and falls back to
 * a branded placeholder when the source is missing or fails to load.
 */
export function Photo({
  src,
  alt,
  className = '',
  sizes = '(max-width: 700px) 100vw, 45vw',
  priority = false,
  contain = false,
}: PhotoProps) {
  const [failedSrc, setFailedSrc] = useState<string>()
  const showImage = Boolean(src) && failedSrc !== src
  const positioned = className.split(' ').includes('absolute')

  return (
    <div className={cn(!positioned && 'relative', 'isolate overflow-hidden bg-beige', className)}>
      <div
        className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-wine"
        aria-hidden={showImage}
      >
        <Rosette className="size-16 opacity-45" />
        {!showImage && <span className="px-3 text-center text-sm">{alt || 'الصورة غير متاحة'}</span>}
      </div>
      {showImage && src && (
        <Image
          fill
          src={src}
          alt={alt}
          sizes={sizes}
          priority={priority}
          unoptimized={!canOptimizeImage(src)}
          onError={() => setFailedSrc(src)}
          className={cn(
            'transition-transform duration-700 motion-reduce:transition-none',
            contain ? 'object-contain' : 'object-cover',
          )}
        />
      )}
    </div>
  )
}
