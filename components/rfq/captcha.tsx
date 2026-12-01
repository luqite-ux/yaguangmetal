'use client'

import { useCallback, useEffect, useState } from 'react'
import { RefreshCw } from 'lucide-react'
import {
  createInquiryCaptchaScope,
  createLatestCaptchaRequestController,
} from '@/lib/inquiry-captcha-scope'

interface CaptchaResponse {
  svg: string
  token: string
  expiresAt: number
}

interface CaptchaProps {
  refreshKey?: number
  value: string
  onChange: (value: string) => void
  onChallengeChange: (challenge: { scope: string; token: string } | null) => void
}

export function Captcha({ refreshKey = 0, value, onChange, onChallengeChange }: CaptchaProps) {
  const [scope] = useState(() => createInquiryCaptchaScope())
  const [requests] = useState(() => createLatestCaptchaRequestController())
  const [challenge, setChallenge] = useState<CaptchaResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const loadChallenge = useCallback(async () => {
    const req = requests.begin()
    setLoading(true)
    setError('')
    setChallenge(null)
    onChallengeChange(null)
    try {
      const response = await fetch(`/api/captcha?scope=${encodeURIComponent(scope)}`, {
        cache: 'no-store',
        signal: req.signal,
      })
      if (!response.ok) throw new Error('Verification service unavailable')
      const body = (await response.json()) as CaptchaResponse
      if (!body.svg || !body.token) throw new Error('Invalid verification challenge')
      if (!requests.isCurrent(req)) return
      setChallenge(body)
      onChallengeChange({ scope, token: body.token })
    } catch {
      if (!requests.isCurrent(req)) return
      setError('Could not load code. Click refresh.')
    } finally {
      if (requests.isCurrent(req)) setLoading(false)
    }
  }, [onChallengeChange, requests, scope])

  useEffect(() => {
    void loadChallenge()
    return () => requests.abortCurrent()
  }, [loadChallenge, refreshKey])

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center gap-2.5">
        <div className="flex h-11 w-[144px] items-center justify-center overflow-hidden rounded-md border border-hairline bg-white">
          {challenge ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={`data:image/svg+xml;charset=utf-8,${encodeURIComponent(challenge.svg)}`}
              alt="Four-character verification code"
              width={144}
              height={44}
              className="h-full w-full object-contain"
            />
          ) : (
            <span className="px-2 text-center font-mono text-[11px] text-steel">
              {loading ? 'Loading…' : 'Unavailable'}
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={() => void loadChallenge()}
          className="grid size-11 shrink-0 place-items-center rounded-md border border-hairline text-steel transition-colors hover:border-ink hover:text-ink"
          aria-label="Refresh verification code"
        >
          <RefreshCw className="size-4" aria-hidden />
        </button>
        <input
          id="rfq-captcha"
          name="captchaAnswer"
          type="text"
          required
          disabled={!challenge}
          minLength={4}
          maxLength={4}
          pattern="[0-9A-Za-z]{4}"
          autoComplete="off"
          placeholder="4 chars"
          className="h-11 w-28 rounded-md border border-input bg-background px-3 font-mono text-sm uppercase tracking-[0.22em] outline-none focus-visible:border-ink"
          value={value}
          onChange={(e) => onChange(e.target.value.replace(/[^0-9a-zA-Z]/g, '').toUpperCase().slice(0, 4))}
        />
      </div>
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  )
}
