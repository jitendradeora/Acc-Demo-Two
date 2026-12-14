import { officialSiteUrl } from '@/lib/site'

const FAILURE = 'تعذّر الاشتراك الآن. يرجى المحاولة مجدداً.'
const INVALID_EMAIL = 'الرجاء إدخال بريد إلكتروني صحيح.'
const MAX_BODY_BYTES = 1024
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

type NewsletterResponse = { success: boolean; message?: string }

const reply = (body: NewsletterResponse, status = 200) => Response.json(body, { status })

async function readEmail(request: Request): Promise<string> {
  try {
    const raw = await request.text()
    if (raw.length > MAX_BODY_BYTES) return ''
    const value: unknown = (JSON.parse(raw) as { email?: unknown } | null)?.email
    return typeof value === 'string' ? value.trim() : ''
  } catch {
    return ''
  }
}

/**
 * Proxies newsletter sign-ups to the club's official endpoint and reports success
 * only when that endpoint confirms it. Nothing is stored by this site.
 */
export async function POST(request: Request) {
  const sameSite = request.headers.get('sec-fetch-site') !== 'cross-site'
  const isJson = request.headers.get('content-type')?.startsWith('application/json')
  if (!sameSite || !isJson) return reply({ success: false, message: FAILURE }, 403)

  const email = await readEmail(request)
  if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
    return reply({ success: false, message: INVALID_EMAIL }, 400)
  }

  try {
    const response = await fetch(`${officialSiteUrl}/api/newsletter`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ email, formId: '415' }),
      cache: 'no-store',
      signal: AbortSignal.timeout(8500),
    })
    const result = (await response.json()) as Partial<NewsletterResponse>
    if (response.ok && result.success === true) return reply({ success: true })
    return reply({ success: false, message: result.message || FAILURE }, 502)
  } catch {
    return reply({ success: false, message: FAILURE }, 502)
  }
}
