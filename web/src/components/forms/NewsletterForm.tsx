'use client'

import { type FormEvent, useId, useState } from 'react'

import { Icon } from '@/components/ui/Icon'
import { newsletterFallbackUrl } from '@/lib/site'
import { isArabic } from '@/lib/text'

type Status = 'idle' | 'loading' | 'success' | 'error'

const genericError = 'تعذر الاشتراك الآن. يرجى المحاولة مجدداً.'

export function NewsletterForm() {
  const inputId = useId()
  const [status, setStatus] = useState<Status>('idle')
  const [message, setMessage] = useState('')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    setStatus('loading')
    setMessage('')
    try {
      const email = new FormData(form).get('email')
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      const result = (await response.json()) as { success?: boolean; message?: string }
      if (!response.ok || result.success !== true) throw new Error(result.message)
      setStatus('success')
      setMessage('تم الاشتراك بنجاح!')
      form.reset()
    } catch (error) {
      setStatus('error')
      setMessage(error instanceof Error && isArabic(error.message) ? error.message : genericError)
    }
  }

  const loading = status === 'loading'

  return (
    <form onSubmit={handleSubmit} className="min-w-0" aria-busy={loading}>
      <label className="mb-2 block text-sm font-medium" htmlFor={inputId}>
        البريد الإلكتروني
      </label>
      <div className="flex flex-wrap gap-2 sm:flex-nowrap">
        <input
          className="min-h-12 w-full min-w-0 flex-1 border border-gold bg-paper px-4 text-ink placeholder:text-muted"
          id={inputId}
          name="email"
          type="email"
          maxLength={254}
          autoComplete="email"
          required
          dir="ltr"
          placeholder="بريدك الإلكتروني"
        />
        <button type="submit" className="button button-gold shrink-0" disabled={loading}>
          {loading ? 'جاري الاشتراك...' : 'اشترك الآن'}
          <Icon name="arrow" size={16} />
        </button>
      </div>
      {message && (
        <p className="mt-3 text-sm" role={status === 'error' ? 'alert' : 'status'}>
          {message}
          {status === 'error' && (
            <>
              {' '}
              <a href={newsletterFallbackUrl} className="underline underline-offset-3">
                اشترك عبر الموقع الرسمي
              </a>
            </>
          )}
        </p>
      )}
    </form>
  )
}
