const failure = 'تعذّر الاشتراك الآن. يرجى المحاولة مجدداً.'
const original = 'https://shjarabclub.ae'

export async function POST(request: Request) {
  if (request.headers.get('sec-fetch-site') === 'cross-site' ||
    !request.headers.get('content-type')?.startsWith('application/json')) {
    return Response.json({ success: false, message: failure }, { status: 403 })
  }
  let email = ''
  try {
    const payload = await request.text()
    if (payload.length <= 1024) {
      const value: unknown = JSON.parse(payload)?.email
      if (typeof value === 'string') email = value.trim()
    }
  } catch { /* handled by field validation */ }
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ success: false, message: 'الرجاء إدخال بريد إلكتروني صحيح.' }, { status: 400 })
  }
  try {
    const response = await fetch(`${original}/api/newsletter`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ email, formId: '415' }),
      cache: 'no-store',
      signal: AbortSignal.timeout(8500),
    })
    const result: { success?: boolean; message?: string } = await response.json()
    if (response.ok && result.success === true) return Response.json({ success: true })
    return Response.json({ success: false, message: result.message || failure }, { status: 502 })
  } catch {
    return Response.json({ success: false, message: failure }, { status: 502 })
  }
}
