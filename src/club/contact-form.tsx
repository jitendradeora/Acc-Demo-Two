'use client'

import { type FormEvent, useState } from 'react'
import { Icon } from './graphics'
import { email, official } from './site'

const fields = [
  { name: 'name', label: 'الاسم بالكامل', placeholder: 'أدخل اسمك', type: 'text', autoComplete: 'name' },
  { name: 'email', label: 'البريد الإلكتروني', placeholder: 'example@mail.com', type: 'email', autoComplete: 'email' },
  { name: 'subject', label: 'الموضوع', placeholder: 'كيف يمكننا مساعدتك؟', type: 'text', autoComplete: 'off' },
] as const

export function ContactForm() {
  const [prepared, setPrepared] = useState(false)
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const subject = String(form.get('subject') ?? '').trim()
    const body = [String(form.get('message') ?? '').trim(), '', `${form.get('name')}`, `${form.get('email')}`].join('\r\n')
    setPrepared(true)
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }
  return <div className="border border-line bg-paper p-5 md:p-8">
    <h2 className="font-display text-3xl font-bold text-wine">إرسال الرسالة</h2>
    <p className="my-3 text-sm leading-7 text-muted">يفتح هذا النموذج رسالة في تطبيق البريد الإلكتروني. للإرسال المباشر استخدم <a className="font-semibold text-wine underline" href={`${official}/contact`}>نموذج الموقع الرسمي</a>.</p>
    <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
      {fields.map(({ name, label, placeholder, type, autoComplete }) => <label className={name === 'subject' ? 'sm:col-span-2' : ''} key={name}>
        <span className="mb-2 block text-sm font-semibold text-wine">{label} *</span>
        <input required className="min-h-12 w-full min-w-0 border border-line bg-ivory px-3.5 text-sm" name={name} type={type} maxLength={250} autoComplete={autoComplete} placeholder={placeholder} dir={type === 'email' ? 'ltr' : undefined} />
      </label>)}
      <label className="sm:col-span-2"><span className="mb-2 block text-sm font-semibold text-wine">الرسالة *</span>
        <textarea name="message" required maxLength={3500} rows={5} placeholder="اكتب رسالتك هنا .." className="w-full border border-line bg-ivory p-3.5 text-sm" />
      </label>
      <button className="button button-wine w-fit" type="submit">إرسال الرسالة<Icon name="mail" size={17} /></button>
      {prepared && <p role="status" className="text-sm leading-7 text-muted sm:col-span-2">أُعدّت مسودة الرسالة. أكمل الإرسال من تطبيق البريد الإلكتروني.</p>}
    </form>
  </div>
}
