import { NextResponse } from 'next/server'
import { getCaptchaRuntimeContext, verifyCaptchaSubmission } from '@/lib/inquiry-captcha-runtime'

interface RfqPayload {
  name?: string
  company?: string
  email?: string
  phone?: string
  country?: string
  subject?: string
  specs?: string
  quantity?: string
  notes?: string
  products?: string[]
  message?: string
  captchaScope?: string
  captchaToken?: string
  captchaAnswer?: string
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function POST(request: Request) {
  let body: RfqPayload
  try {
    body = (await request.json()) as RfqPayload
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request payload.' }, { status: 400 })
  }

  const company = (body.company ?? '').trim()
  const contactName = (body.name ?? company).trim()
  const email = (body.email ?? '').trim()
  const phone = (body.phone ?? '').trim()
  const specs = (body.specs ?? body.message ?? '').trim()
  const captchaScope = (body.captchaScope ?? '').trim()
  const captchaToken = (body.captchaToken ?? '').trim()
  const captchaAnswer = (body.captchaAnswer ?? '').trim()

  if (!company || company.length > 200) {
    return NextResponse.json({ ok: false, error: 'Company name is required.' }, { status: 422 })
  }
  if (!emailPattern.test(email) || email.length > 200) {
    return NextResponse.json({ ok: false, error: 'A valid email address is required.' }, { status: 422 })
  }
  if (!phone || phone.length > 60) {
    return NextResponse.json({ ok: false, error: 'Phone or WhatsApp number is required.' }, { status: 422 })
  }
  if (!specs && !(body.products && body.products.length)) {
    return NextResponse.json({ ok: false, error: 'Please specify parts or configuration details for quoting.' }, { status: 422 })
  }
  if (!captchaScope || !captchaToken || !captchaAnswer) {
    return NextResponse.json({ ok: false, error: 'Please enter the 4-character verification code.' }, { status: 422 })
  }

  let captchaContext: ReturnType<typeof getCaptchaRuntimeContext>
  try {
    captchaContext = getCaptchaRuntimeContext()
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Verification service unavailable. Please email info@yaguangmetal.com.' },
      { status: 503 },
    )
  }

  const verified = await verifyCaptchaSubmission({
    ...captchaContext,
    scope: captchaScope,
    token: captchaToken,
    answer: captchaAnswer,
  })

  if (!verified.ok) {
    return NextResponse.json(
      {
        ok: false,
        error:
          verified.code === 'expired'
            ? 'Verification code expired. Please refresh and try again.'
            : 'Verification code did not match. Please refresh and try again.',
      },
      { status: 422 },
    )
  }

  const structuredLines = [
    ...(body.products?.length ? [`Selected Products: ${body.products.join(', ')}`] : []),
    ...(body.quantity?.trim() ? [`Target Quantity: ${body.quantity.trim()}`] : []),
    ...(specs ? [`Specifications:\n${specs}`] : []),
    ...(body.notes?.trim() ? [`Notes:\n${body.notes.trim()}`] : []),
  ]
  const fullMessage = structuredLines.join('\n\n')

  if (captchaContext.mode === 'supabase') {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!.trim().replace(/\/+$/, '')
    const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY!.trim()
    const tenantId = process.env.NEXT_PUBLIC_TENANT_ID!.trim()
    const adminUrl = (process.env.NEXT_PUBLIC_ADMIN_URL?.trim() || 'https://admin.globle-trade.com').replace(/\/+$/, '')

    const insertRes = await fetch(`${supabaseUrl}/rest/v1/inquiries`, {
      method: 'POST',
      headers: {
        apikey: serviceRoleKey,
        authorization: `Bearer ${serviceRoleKey}`,
        'content-type': 'application/json',
        Prefer: 'return=minimal',
      },
      body: JSON.stringify({
        tenant_id: tenantId,
        name: contactName,
        email,
        phone,
        company,
        country: (body.country ?? '').trim() || null,
        subject: (body.subject ?? '').trim() || `Website RFQ (${body.products?.[0] || 'Custom Stamping'})`,
        message: fullMessage,
        source: 'website',
        status: 'new',
      }),
      cache: 'no-store',
    })

    if (!insertRes.ok) {
      return NextResponse.json(
        { ok: false, error: 'Failed to submit inquiry. Please email info@yaguangmetal.com.' },
        { status: 500 },
      )
    }

    // Trigger notification asynchronously on admin center only after DB persist succeeds
    void fetch(`${adminUrl}/api/public/inquiries`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        tenantId,
        name: contactName,
        email,
        phone,
        company,
        message: fullMessage,
        skipInsert: true,
      }),
    }).catch(() => {})
  }

  const reference = `YG-${Date.now().toString(36).toUpperCase()}`
  return NextResponse.json({ ok: true, reference })
}
