'use client'

import { CheckCircle2, Send } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'

type Errors = Partial<Record<'name' | 'phone' | 'message', string>>

export function ContactForm() {
  const [values, setValues] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
  })
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  function update(field: keyof typeof values, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }))
    setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    const next: Errors = {}
    if (values.name.trim().length < 2) next.name = 'Please enter your name.'
    if (!/^[0-9]{10}$/.test(values.phone.trim()))
      next.phone = 'Enter a valid 10-digit mobile number.'
    if (values.message.trim().length < 10)
      next.message = 'Please tell us a little more (10+ characters).'

    setErrors(next)
    if (Object.keys(next).length > 0) return

    setSent(true)
    setValues({ name: '', phone: '', email: '', message: '' })
  }

  if (sent) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-2xl border border-primary/30 bg-primary/5 px-6 py-14 text-center">
        <CheckCircle2 className="size-11 text-primary" aria-hidden="true" />
        <h3 className="font-serif text-xl font-bold sm:text-2xl">
          Message received
        </h3>
        <p className="max-w-md text-pretty text-sm leading-relaxed text-muted-foreground">
          Thank you for reaching out. We will call you back shortly during store
          hours.
        </p>
        <Button variant="outline" size="lg" onClick={() => setSent(false)}>
          Send another message
        </Button>
      </div>
    )
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-5 sm:p-6"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          id="name"
          label="Your name"
          value={values.name}
          onChange={(v) => update('name', v)}
          error={errors.name}
          placeholder="Priya Sharma"
          required
        />
        <Field
          id="phone"
          label="Mobile number"
          type="tel"
          inputMode="numeric"
          value={values.phone}
          onChange={(v) => update('phone', v.replace(/\D/g, '').slice(0, 10))}
          error={errors.phone}
          placeholder="9876543210"
          required
        />
      </div>
      <Field
        id="email"
        label="Email (optional)"
        type="email"
        value={values.email}
        onChange={(v) => update('email', v)}
        placeholder="you@example.com"
      />
      <div className="flex flex-col gap-1.5">
        <label htmlFor="message" className="text-sm font-medium">
          Your message <span className="text-primary">*</span>
        </label>
        <textarea
          id="message"
          rows={5}
          value={values.message}
          onChange={(e) => update('message', e.target.value)}
          placeholder="Tell us what you need, or share your grocery list…"
          aria-invalid={Boolean(errors.message)}
          className="w-full resize-y rounded-xl border border-border bg-background px-3.5 py-3 text-sm leading-relaxed outline-none transition-colors placeholder:text-muted-foreground focus:border-primary/60 aria-invalid:border-destructive"
        />
        {errors.message && (
          <p className="text-xs text-destructive">{errors.message}</p>
        )}
      </div>
      <Button type="submit" size="lg" className="h-11 font-semibold">
        <Send className="size-4" aria-hidden="true" />
        Send message
      </Button>
      <p className="text-xs leading-relaxed text-muted-foreground">
        We usually reply within a few hours during store hours. For urgent
        orders, use the WhatsApp button.
      </p>
    </form>
  )
}

function Field({
  id,
  label,
  value,
  onChange,
  error,
  placeholder,
  type = 'text',
  inputMode,
  required,
}: {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  error?: string
  placeholder?: string
  type?: string
  inputMode?: 'numeric' | 'text' | 'email' | 'tel'
  required?: boolean
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium">
        {label} {required && <span className="text-primary">*</span>}
      </label>
      <input
        id={id}
        type={type}
        inputMode={inputMode}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
        className="h-11 w-full rounded-xl border border-border bg-background px-3.5 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary/60 aria-invalid:border-destructive"
      />
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  )
}
