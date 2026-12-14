export const officialSiteUrl = 'https://shjarabclub.ae'
export const publicationsSiteUrl = 'https://publications.shjarabclub.ae/'

/** Public origin of this deployment, used for canonical URLs, Open Graph and the sitemap. */
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || officialSiteUrl

/** The redesign is a preview: search engines are kept out unless explicitly enabled. */
export const allowIndexing = process.env.SITE_INDEXING === 'true'

export const club = 'النادي الثقافي العربي'
export const clubEnglish = 'Arabic Cultural Club of Sharjah'
export const siteDescription =
  'مؤسسة ثقافية عربية رائدة تهدف إلى تعزيز الهوية الثقافية العربية وفتح آفاق الحوار الإبداعي والفكري، وتعمل تحت مظلة دائرة الثقافة في حكومة الشارقة'

export const contact = {
  address: 'منطقة المجاز 3، شارع 14، بالقرب من حديقة الصفيا، خلف كورنيش الشارقة.',
  phone: '+971 6 556 0077',
  phoneHref: 'tel:+97165560077',
  email: 'info@shjarabclub.ae',
} as const

export const logo = { src: '/club/logo.webp', width: 90, height: 56 } as const

export type NavLink = readonly [label: string, href: string]

export const primaryNav = [
  ['الرئيسية', '/'],
  ['عن النادي', '/about'],
  ['الأخبار', '/news'],
  ['الفعاليات', '/events'],
  ['الأرشيف', '/gallery'],
  ['المقالات', '/opinions'],
  ['البرامج', '/programs'],
  ['الخدمات', '/membership'],
  ['تواصل معنا', '/contact'],
  ['المنشورات', publicationsSiteUrl],
] as const satisfies readonly NavLink[]

export const memberLinks = [
  ['تسجيل العضوية', '/membership/registration'],
  ['فوائد العضوية', '/membership-benefits'],
  ['شارك آراءك', '/lecture-hall-booking'],
  ['حجز المرافق', '/condolence-hall-booking'],
] as const satisfies readonly NavLink[]

export const quickLinks = [
  ['عن النادي', '/about'],
  ['الفعاليات', '/events'],
  ['البرامج', '/programs'],
  ['تواصل معنا', '/contact'],
] as const satisfies readonly NavLink[]

export const legalLinks = [
  ['شروط الاستخدام', '/terms-of-use'],
  ['سياسة الخصوصية', '/privacy-policy'],
] as const satisfies readonly NavLink[]

export const socials = [
  { icon: 'youtube', label: 'يوتيوب', href: 'https://www.youtube.com/@shjarabclub' },
  { icon: 'instagram', label: 'إنستغرام', href: 'https://www.instagram.com/shjarabclub' },
  { icon: 'x', label: 'إكس', href: 'https://x.com/shjarabclub' },
  { icon: 'facebook', label: 'فيسبوك', href: 'https://www.facebook.com/shjarabclub' },
  { icon: 'linkedin', label: 'لينكد إن', href: 'https://www.linkedin.com/company/shjarabclub' },
] as const

export const introVideo = {
  embedUrl: 'https://www.youtube-nocookie.com/embed/DQ_r9x_qGz8?autoplay=1',
  watchUrl: 'https://youtu.be/DQ_r9x_qGz8',
} as const

/** Newsletter fallback: the official subscription page, offered when the upstream API fails. */
export const newsletterFallbackUrl = `${officialSiteUrl}/news/3471`
