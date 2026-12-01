import { getCaptchaRuntimeContext, issueCaptchaChallenge } from '@/lib/inquiry-captcha-runtime'

export const dynamic = 'force-dynamic'

const FORM_SCOPE_PATTERN = /^[A-Za-z0-9_-]{16,160}$/
const NO_STORE_HEADERS = { 'Cache-Control': 'no-store, max-age=0' }

export async function GET(request: Request) {
  const scope = new URL(request.url).searchParams.get('scope')?.trim() ?? ''
  if (!FORM_SCOPE_PATTERN.test(scope)) {
    return Response.json(
      { error: 'Invalid verification scope request.' },
      { status: 400, headers: NO_STORE_HEADERS },
    )
  }

  try {
    const context = getCaptchaRuntimeContext()
    const { svg, token, expiresAt } = await issueCaptchaChallenge({
      ...context,
      scope,
    })
    return Response.json({ svg, token, expiresAt }, { headers: NO_STORE_HEADERS })
  } catch {
    return Response.json(
      { error: 'Verification service temporarily unavailable. Please try again.' },
      { status: 503, headers: NO_STORE_HEADERS },
    )
  }
}
