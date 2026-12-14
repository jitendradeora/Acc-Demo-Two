import { club, clubEnglish, logo, siteDescription } from '@/lib/site'

import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: club,
    short_name: clubEnglish,
    description: siteDescription,
    lang: 'ar-AE',
    dir: 'rtl',
    start_url: '/',
    display: 'standalone',
    background_color: '#f9faf9',
    theme_color: '#005c68',
    icons: [{ src: logo.src, sizes: 'any', type: 'image/webp' }],
  }
}
