import { optimizedImageHosts } from './src/lib/images'
import { publicationsSiteUrl } from './src/lib/site'

import type { NextConfig } from 'next'

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
]

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: optimizedImageHosts.map((hostname) => ({ protocol: 'https', hostname })),
  },
  async redirects() {
    // Publications live on the club's dedicated publications site.
    return [{ source: '/publications', destination: publicationsSiteUrl, permanent: false }]
  },
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }]
  },
}

export default nextConfig
