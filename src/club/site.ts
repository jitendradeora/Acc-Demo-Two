export const official = 'https://shjarabclub.ae'
export const publicationsSite = 'https://publications.shjarabclub.ae/'
export const club = 'النادي الثقافي العربي'
export const address = 'منطقة المجاز 3، شارع 14، بالقرب من حديقة الصفيا، خلف كورنيش الشارقة.'
export const phone = '+971 6 556 0077'
export const email = 'info@shjarabclub.ae'
export const aboutFooter = 'مؤسسة ثقافية عربية رائدة تهدف إلى تعزيز الهوية الثقافية العربية وفتح آفاق الحوار الإبداعي والفكري، وتعمل تحت مظلة دائرة الثقافة في حكومة الشارقة'
export const nav = [
  ['الرئيسية', '/'], ['عن النادي', '/about'], ['الأخبار', '/news'], ['الفعاليات', '/events'],
  ['الأرشيف', '/gallery'], ['المقالات', '/opinions'], ['البرامج', '/programs'],
  ['الخدمات', '/membership'], ['تواصل معنا', '/contact'], ['المنشورات', publicationsSite],
] as const
export const memberLinks = [
  ['تسجيل العضوية', '/membership/registration'], ['فوائد العضوية', '/membership-benefits'],
  ['شارك آراءك', '/lecture-hall-booking'], ['حجز المرافق', '/condolence-hall-booking'],
] as const
export const socials = [
  ['youtube', 'يوتيوب', 'https://www.youtube.com/@shjarabclub'],
  ['instagram', 'إنستغرام', 'https://www.instagram.com/shjarabclub'],
  ['x', 'إكس', 'https://x.com/shjarabclub'],
  ['facebook', 'فيسبوك', 'https://www.facebook.com/shjarabclub'],
  ['linkedin', 'لينكد إن', 'https://www.linkedin.com/company/shjarabclub'],
] as const
export type Card = {
  path: string
  title: string
  src?: string
  date?: string
  iso?: string
  category?: string
  categories?: string[]
  description?: string
  reader?: string
}
