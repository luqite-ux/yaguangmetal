import { randomBytes } from 'node:crypto'
import {
  createSupabaseCaptchaContextFromEnv,
  issueCaptchaChallenge,
  verifyCaptchaSubmission,
  type CaptchaChallengeStore,
} from './inquiry-captcha'

const globalForCaptcha = globalThis as typeof globalThis & {
  __yaguangCaptchaDevSecret?: string
  __yaguangCaptchaMemStore?: Map<string, { tokenHash: string; expiresAt: number }>
}

function getMemoryStore(): CaptchaChallengeStore {
  if (!globalForCaptcha.__yaguangCaptchaMemStore) {
    globalForCaptcha.__yaguangCaptchaMemStore = new Map()
  }
  const map = globalForCaptcha.__yaguangCaptchaMemStore
  return {
    issue(record) {
      for (const [k, v] of map.entries()) {
        if (v.expiresAt < Date.now()) map.delete(k)
      }
      const key = `${record.formScopeHash}:${record.challengeHash}`
      map.set(key, { tokenHash: record.tokenHash, expiresAt: record.expiresAt })
    },
    consume(record) {
      const key = `${record.formScopeHash}:${record.challengeHash}`
      const saved = map.get(key)
      if (!saved) return false
      map.delete(key)
      if (saved.expiresAt < (record.now ?? Date.now())) return false
      return !record.tokenHash || saved.tokenHash === record.tokenHash
    },
  }
}

export function getCaptchaRuntimeContext() {
  const hasSupabase =
    Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL?.trim()) &&
    Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY?.trim()) &&
    Boolean(process.env.NEXT_PUBLIC_TENANT_ID?.trim()) &&
    Boolean(process.env.CAPTCHA_SITE_SCOPE?.trim())

  if (hasSupabase) {
    const secret = process.env.CAPTCHA_SECRET?.trim()
    if (!secret) throw new Error('CAPTCHA_SECRET is required in backend-connected environments')
    return {
      secret,
      ...createSupabaseCaptchaContextFromEnv(process.env, fetch),
      mode: 'supabase' as const,
    }
  }

  if (process.env.VERCEL_ENV === 'production') {
    throw new Error('Supabase CAPTCHA configuration is incomplete in production')
  }

  // Template preview / pre-provisioning local runtime: still enforces full HMAC & atomic single-use store
  if (!globalForCaptcha.__yaguangCaptchaDevSecret) {
    globalForCaptcha.__yaguangCaptchaDevSecret =
      process.env.CAPTCHA_SECRET?.trim() || randomBytes(32).toString('base64url')
  }
  return {
    secret: globalForCaptcha.__yaguangCaptchaDevSecret,
    tenantId: process.env.NEXT_PUBLIC_TENANT_ID?.trim() || '00000000-0000-4000-8000-000000001643',
    siteScope: process.env.CAPTCHA_SITE_SCOPE?.trim() || 'yaguangmetal-preview',
    store: getMemoryStore(),
    mode: 'memory-preview' as const,
  }
}

export { issueCaptchaChallenge, verifyCaptchaSubmission }
