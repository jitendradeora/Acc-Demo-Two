import type { Card } from '@/types/content'

import { club, clubEnglish, contact, logo, siteDescription, siteUrl, socials } from './site'

const absolute = (path: string) => new URL(path, siteUrl).toString()

export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: club,
  alternateName: clubEnglish,
  description: siteDescription,
  url: siteUrl,
  logo: absolute(logo.src),
  email: contact.email,
  telephone: contact.phone,
  foundingDate: '1982-01-12',
  address: {
    '@type': 'PostalAddress',
    streetAddress: contact.address,
    addressLocality: 'الشارقة',
    addressCountry: 'AE',
  },
  sameAs: socials.map(({ href }) => href),
}

/** NewsArticle / Event structured data for captured detail pages. */
export function detailSchema(path: string, record: Card, isEvent: boolean) {
  const image = record.src ? absolute(record.src) : undefined
  if (isEvent) {
    return {
      '@context': 'https://schema.org',
      '@type': 'Event',
      name: record.title,
      description: record.description,
      image,
      startDate: record.iso,
      url: absolute(path),
      eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
      location: {
        '@type': 'Place',
        name: club,
        address: { '@type': 'PostalAddress', streetAddress: contact.address, addressCountry: 'AE' },
      },
      organizer: { '@type': 'Organization', name: club, url: siteUrl },
    }
  }
  return {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: record.title,
    description: record.description,
    image: image ? [image] : undefined,
    datePublished: record.iso,
    mainEntityOfPage: absolute(path),
    publisher: {
      '@type': 'Organization',
      name: club,
      logo: { '@type': 'ImageObject', url: absolute(logo.src) },
    },
  }
}
