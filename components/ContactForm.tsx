'use client'

import { useRef, useState, type FormEvent } from 'react'
import { contact, profile } from '@/lib/portfolio'

// Messages are sent with Web3Forms (https://web3forms.com), so the site can stay
// static. The access key is public by design; it is read at build time from
// NEXT_PUBLIC_WEB3FORMS_KEY (see README).
const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? ''
const ENDPOINT = 'https://api.web3forms.com/submit'

type Field = 'name' | 'email' | 'message'
type Status = 'idle' | 'sending' | 'sent' | 'failed'

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(values: Record<Field, string>) {
  const errors: Partial<Record<Field, string>> = {}
  if (!values.name.trim()) errors.name = 'Add your name.'
  if (!EMAIL.test(values.email.trim())) errors.email = 'Add the full address, like name@company.com.'
  if (!values.message.trim()) errors.message = 'Write a few lines about what you need.'
  return errors
}

export default function ContactForm() {
  const [values, setValues] = useState<Record<Field, string>>({ name: '', email: '', message: '' })
  const [topic, setTopic] = useState(contact.topics[0])
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({})
  const [status, setStatus] = useState<Status>('idle')
  const form = useRef<HTMLFormElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)

  const update = (field: Field) => (event: { target: { value: string } }) => {
    setValues((current) => ({ ...current, [field]: event.target.value }))
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }))
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const found = validate(values)
    setErrors(found)
    const firstInvalid = (['name', 'email', 'message'] as Field[]).find((field) => found[field])
    if (firstInvalid) {
      form.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus()
      return
    }
    const botcheck = (form.current?.elements.namedItem('botcheck') as HTMLInputElement | null)?.checked ?? false

    setStatus('sending')
    try {
      if (!ACCESS_KEY) throw new Error('NEXT_PUBLIC_WEB3FORMS_KEY is not set.')
      const response = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: `Portfolio message: ${topic}`,
          from_name: 'Portfolio contact form',
          name: values.name.trim(),
          email: values.email.trim(),
          topic,
          message: values.message.trim(),
          botcheck,
        }),
      })
      const result = await response.json().catch(() => ({}))
      if (!response.ok || !result.success) throw new Error(result.message || `Request failed with ${response.status}`)
      setStatus('sent')
      requestAnimationFrame(() => heading.current?.focus())
    } catch (error) {
      console.error('Contact form:', error)
      setStatus('failed')
    }
  }

  function reset() {
    setValues({ name: '', email: '', message: '' })
    setTopic(contact.topics[0])
    setStatus('idle')
  }

  if (status === 'sent') {
    return (
      <div className="form-done" role="status">
        <h3 ref={heading} tabIndex={-1}>Thanks, your message is on its way.</h3>
        <p>I’ll reply to the address you gave me. If it is urgent, email <a href={`mailto:${profile.email}`}>{profile.email}</a> directly.</p>
        <button className="text-button" type="button" onClick={reset}>Send another message</button>
      </div>
    )
  }

  return (
    <form className="contact-form" ref={form} onSubmit={submit} noValidate>
      <div className="form-row">
        <div className={`field${errors.name ? ' has-error' : ''}`}>
          <label htmlFor="contact-name">Name</label>
          <input id="contact-name" name="name" autoComplete="name" placeholder="Your name" value={values.name} onChange={update('name')} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'contact-name-error' : undefined} />
          {errors.name && <p className="field-error" id="contact-name-error">{errors.name}</p>}
        </div>
        <div className={`field${errors.email ? ' has-error' : ''}`}>
          <label htmlFor="contact-email">Email</label>
          <input id="contact-email" name="email" type="email" autoComplete="email" placeholder="you@company.com" value={values.email} onChange={update('email')} aria-invalid={!!errors.email} aria-describedby={errors.email ? 'contact-email-error' : undefined} />
          {errors.email && <p className="field-error" id="contact-email-error">{errors.email}</p>}
        </div>
      </div>

      <fieldset className="topics">
        <legend>What is it about?</legend>
        {contact.topics.map((option) => (
          <label key={option} className="topic">
            <input type="radio" name="topic" value={option} checked={topic === option} onChange={() => setTopic(option)} />
            <span>{option}</span>
          </label>
        ))}
      </fieldset>

      <div className={`field${errors.message ? ' has-error' : ''}`}>
        <label htmlFor="contact-message">Message</label>
        <textarea id="contact-message" name="message" rows={4} placeholder="What are you working on, what data do you have, and where does the model need to run?" value={values.message} onChange={update('message')} aria-invalid={!!errors.message} aria-describedby={errors.message ? 'contact-message-error' : undefined} />
        {errors.message && <p className="field-error" id="contact-message-error">{errors.message}</p>}
      </div>

      <input className="visually-hidden" type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      {status === 'failed' && (
        <div className="form-failed" role="alert">
          <h3>Your message didn’t go through.</h3>
          <p>Check your connection and press send again. Everything you wrote is still in the form.</p>
        </div>
      )}

      <div className="form-submit">
        <button className="button button-light" type="submit" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : status === 'failed' ? 'Try again' : 'Send message'}
        </button>
        <p>Your message goes straight to my inbox.</p>
      </div>
    </form>
  )
}
