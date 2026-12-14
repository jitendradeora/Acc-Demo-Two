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
    // Serve images straight from their source: the local photos are already
    // compressed WebP and the club's remote media sits behind a CDN, so the
    // hosting platform's image optimizer (and its quotas) is not needed.
    unoptimized: true,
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
