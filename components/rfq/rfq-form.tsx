'use client'

import { useRouter } from 'next/navigation'
import { useCallback, useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { Field, FieldGroup, FieldLabel, FieldError, FieldDescription } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Spinner } from '@/components/ui/spinner'
import { getProduct, formatDimsCm } from '@/lib/products'
import { trackConversionEvent } from '@/lib/analytics-events'
import { useQuote } from '@/components/quote/quote-provider'
import { Captcha } from './captcha'

type Status = 'idle' | 'submitting'

export function RfqForm() {
  const router = useRouter()
  const { basket, remove, clear, prefill } = useQuote()
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState('')
  const [captchaRefresh, setCaptchaRefresh] = useState(0)
  const [captchaInput, setCaptchaInput] = useState('')
  const [challenge, setChallenge] = useState<{ scope: string; token: string } | null>(null)
  const [values, setValues] = useState({
    company: '',
    email: '',
    phone: '',
    specs: '',
    quantity: '',
    notes: '',
  })
  const specsRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    if (!prefill.nonce) return
    setValues((v) => ({ ...v, specs: prefill.text, quantity: v.quantity || '500 pcs' }))
  }, [prefill])

  const handleChallengeChange = useCallback((next: { scope: string; token: string } | null) => {
    setChallenge(next)
  }, [])

  const set = (key: keyof typeof values) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setValues((v) => ({ ...v, [key]: e.target.value }))

  const refreshCaptcha = () => {
    setCaptchaRefresh((n) => n + 1)
    setCaptchaInput('')
  }

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError('')
    if (!challenge || captchaInput.trim().length !== 4) {
      setError('Please enter the 4-character verification code.')
      return
    }
    setStatus('submitting')
    try {
      const res = await fetch('/api/rfq', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...values,
          products: basket.map((slug) => getProduct(slug)?.name ?? slug),
          captchaScope: challenge.scope,
          captchaToken: challenge.token,
          captchaAnswer: captchaInput.trim(),
        }),
      })
      const data = (await res.json()) as { ok: boolean; reference?: string; error?: string }
      if (!res.ok || !data.ok) {
        setError(data.error ?? 'Unable to submit inquiry. Please verify your entries and try again.')
        setStatus('idle')
        refreshCaptcha()
        return
      }
      trackConversionEvent('generate_lead', {
        form_id: 'rfq',
        locale: 'en',
        has_products: basket.length > 0,
      })
      clear()
      setValues({ company: '', email: '', phone: '', specs: '', quantity: '', notes: '' })
      setCaptchaInput('')
      router.push(data.reference ? `/thank-you?ref=${encodeURIComponent(data.reference)}` : '/thank-you')
    } catch {
      setError('Network error. Please try again or email info@yaguangmetal.com.')
      setStatus('idle')
    }
  }

  return (
    <form onSubmit={onSubmit} className="rounded-xl border border-hairline p-6 sm:p-8 lg:p-10" noValidate={false}>
      <FieldGroup className="gap-6">
        <div className="grid gap-6 sm:grid-cols-2">
          <Field>
            <FieldLabel htmlFor="rfq-company">Company</FieldLabel>
            <Input id="rfq-company" name="company" required autoComplete="organization" value={values.company} onChange={set('company')} />
          </Field>
          <Field>
            <FieldLabel htmlFor="rfq-email">Email</FieldLabel>
            <Input id="rfq-email" name="email" type="email" required autoComplete="email" value={values.email} onChange={set('email')} />
          </Field>
        </div>

        <Field>
          <FieldLabel htmlFor="rfq-phone">Telephone / Mobile</FieldLabel>
          <Input id="rfq-phone" name="phone" type="tel" required autoComplete="tel" placeholder="+country code number" value={values.phone} onChange={set('phone')} />
        </Field>

        {basket.length > 0 && (
          <div>
            <p className="text-sm font-medium">Selected products ({basket.length})</p>
            <ul className="mt-2 flex flex-wrap gap-2">
              {basket.map((slug) => {
                const p = getProduct(slug)
                if (!p) return null
                return (
                  <li key={slug} className="flex items-center gap-2 rounded-full border border-hairline py-1 pl-3 pr-1.5 text-xs">
                    <span>{p.name}</span>
                    <span className="font-mono text-steel">{formatDimsCm(p)}</span>
                    <button
                      type="button"
                      onClick={() => remove(slug)}
                      className="grid size-5 place-items-center rounded-full text-steel hover:bg-neutral-100 hover:text-ink"
                      aria-label={`Remove ${p.name}`}
                    >
                      <X className="size-3" aria-hidden />
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>
        )}

        <Field>
          <FieldLabel htmlFor="rfq-specs">Configured specs / selected products</FieldLabel>
          <Textarea
            id="rfq-specs"
            ref={specsRef}
            name="specs"
            rows={5}
            required={basket.length === 0}
            placeholder="Part name, dimensions, material, sheet thickness, finish…"
            className="font-mono text-[13px] leading-relaxed"
            value={values.specs}
            onChange={set('specs')}
          />
          <FieldDescription>Configurator selections are filled in automatically.</FieldDescription>
        </Field>

        <div className="grid gap-6 sm:grid-cols-2">
          <Field>
            <FieldLabel htmlFor="rfq-qty">Quantity</FieldLabel>
            <Input id="rfq-qty" name="quantity" placeholder="e.g. 500 pcs / 50,000 pcs per year" value={values.quantity} onChange={set('quantity')} />
          </Field>
          <Field>
            <FieldLabel htmlFor="rfq-captcha">Verification code</FieldLabel>
            <Captcha
              refreshKey={captchaRefresh}
              value={captchaInput}
              onChange={setCaptchaInput}
              onChallengeChange={handleChallengeChange}
            />
          </Field>
        </div>

        <Field>
          <FieldLabel htmlFor="rfq-notes">Drawing notes</FieldLabel>
          <Textarea
            id="rfq-notes"
            name="notes"
            rows={3}
            placeholder="Drawing revision, tolerances, packaging, target delivery…"
            value={values.notes}
            onChange={set('notes')}
          />
          <FieldDescription>Send CAD drawings (DWG, DXF, STEP, PDF) to info@yaguangmetal.com after submitting.</FieldDescription>
        </Field>

        {error && <FieldError role="alert">{error}</FieldError>}

        <button
          type="submit"
          disabled={status === 'submitting'}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-brand px-8 text-sm font-medium text-white transition-colors hover:bg-brand-dark disabled:opacity-60 sm:w-fit"
        >
          {status === 'submitting' && <Spinner />}
          Submit inquiry
        </button>
      </FieldGroup>
    </form>
  )
}
