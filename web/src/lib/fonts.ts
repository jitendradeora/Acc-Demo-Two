import { IBM_Plex_Sans_Arabic, Noto_Naskh_Arabic } from 'next/font/google'

/** Body and UI text. */
export const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-plex-arabic',
  fallback: ['Tahoma', 'Arial', 'sans-serif'],
})

/** Headings and display type. */
export const naskhArabic = Noto_Naskh_Arabic({
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-naskh-arabic',
  fallback: ['Times New Roman', 'serif'],
})
