'use client'

import { type FormEvent, useState } from 'react'

import { Icon } from '@/components/ui/Icon'
import { cn } from '@/lib/cn'
import { contact, officialSiteUrl } from '@/lib/site'

const fields = [
  { name: 'name', label: 'الاسم بالكامل', placeholder: 'أدخل اسمك', type: 'text', autoComplete: 'name' },
  {
    name: 'email',
    label: 'البريد الإلكتروني',
    placeholder: 'example@mail.com',
    type: 'email',
    autoComplete: 'email',
  },
  {
    name: 'subject',
    label: 'الموضوع',
    placeholder: 'كيف يمكننا مساعدتك؟',
    type: 'text',
    autoComplete: 'off',
  },
] as const

const fieldLabel = 'mb-2 block text-sm font-semibold text-wine'

/**
 * Prepares an email draft in the visitor's mail client. Nothing is collected or
 * stored by this site; the official form remains available for direct sending.
 */
export function ContactForm() {
  const [prepared, setPrepared] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const value = (key: string) => String(form.get(key) ?? '').trim()
    const body = [value('message'), '', value('name'), value('email')].join('\r\n')
    setPrepared(true)
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(value('subject'))}&body=${encodeURIComponent(body)}`
  }

  return (
    <div className="border border-line bg-paper p-5 md:p-8">
      <h2 className="font-display text-3xl font-bold text-wine">إرسال الرسالة</h2>
      <p className="my-3 text-sm leading-7 text-muted">
        يفتح هذا النموذج رسالة في تطبيق البريد الإلكتروني. للإرسال المباشر استخدم{' '}
        <a className="font-semibold text-wine underline" href={`${officialSiteUrl}/contact`}>
          نموذج الموقع الرسمي
        </a>
        .
      </p>
      <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
        {fields.map(({ name, label, placeholder, type, autoComplete }) => (
          <label className={cn(name === 'subject' && 'sm:col-span-2')} key={name}>
            <span className={fieldLabel}>
              {label} <span aria-hidden="true">*</span>
            </span>
            <input
              required
              className="min-h-12 w-full min-w-0 border border-line bg-ivory px-3.5 text-sm"
              name={name}
              type={type}
              maxLength={250}
              autoComplete={autoComplete}
              placeholder={placeholder}
              dir={type === 'email' ? 'ltr' : undefined}
            />
          </label>
        ))}
        <label className="sm:col-span-2">
          <span className={fieldLabel}>
            الرسالة <span aria-hidden="true">*</span>
          </span>
          <textarea
            name="message"
            required
            maxLength={3500}
            rows={5}
            placeholder="اكتب رسالتك هنا .."
            className="w-full border border-line bg-ivory p-3.5 text-sm"
          />
        </label>
        <button className="button button-wine w-fit" type="submit">
          إرسال الرسالة
          <Icon name="mail" size={17} />
        </button>
        {prepared && (
          <p role="status" className="text-sm leading-7 text-muted sm:col-span-2">
            أُعدّت مسودة الرسالة. أكمل الإرسال من تطبيق البريد الإلكتروني.
          </p>
        )}
      </form>
    </div>
  )
}
