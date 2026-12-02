'use client'

import { useEffect, useRef, useState } from 'react'

interface CountUpNumberProps {
  /** Formatted display value, e.g. "1988", "50,000", "300+", "54%", "30%+" */
  value: string | number
  className?: string
  durationMs?: number
}

interface ParsedMetric {
  prefix: string
  target: number
  decimals: number
  useComma: boolean
  suffix: string
}

function parseMetric(raw: string | number): ParsedMetric | null {
  const str = String(raw).trim()
  const match = str.match(/^([^0-9-]*)([0-9][0-9,]*(?:\.[0-9]+)?)(.*)$/)
  if (!match) return null
  const [, prefix, numPart, suffix] = match
  const cleaned = numPart.replace(/,/g, '')
  const target = Number(cleaned)
  if (!Number.isFinite(target)) return null
  const dotIdx = cleaned.indexOf('.')
  const decimals = dotIdx >= 0 ? cleaned.length - dotIdx - 1 : 0
  return {
    prefix,
    target,
    decimals,
    useComma: numPart.includes(','),
    suffix,
  }
}

function formatMetric(current: number, parsed: ParsedMetric): string {
  const fixed = parsed.decimals > 0 ? current.toFixed(parsed.decimals) : String(Math.round(current))
  if (!parsed.useComma) {
    return `${parsed.prefix}${fixed}${parsed.suffix}`
  }
  const [intPart, decPart] = fixed.split('.')
  const withCommas = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
  return `${parsed.prefix}${decPart !== undefined ? `${withCommas}.${decPart}` : withCommas}${parsed.suffix}`
}

/**
 * Viewport-triggered numeric count-up honoring:
 * - VIS-MOTION-FAIL-SAFE-CONTENT-VISIBILITY (SSR / no-JS renders final value immediately)
 * - VIS-MOTION-NO-PREMATURE-COMPLETION (only starts when IntersectionObserver detects genuine viewport entry)
 * - prefers-reduced-motion: reduce (renders final value statically without animation)
 */
export function CountUpNumber({ value, className, durationMs = 1100 }: CountUpNumberProps) {
  const rawStr = String(value)
  const ref = useRef<HTMLSpanElement>(null)
  const [display, setDisplay] = useState(rawStr)
  const [status, setStatus] = useState<'idle' | 'animating' | 'done' | 'reduced'>('idle')

  useEffect(() => {
    const el = ref.current
    const parsed = parseMetric(rawStr)
    if (!el || !parsed) {
      setDisplay(rawStr)
      return
    }

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (mq.matches) {
      setDisplay(rawStr)
      setStatus('reduced')
      return
    }

    let cancelled = false
    let started = false
    let rafId = 0

    const startVal = parsed.target >= 1900 && parsed.target <= 2100 && !parsed.useComma && !parsed.suffix ? Math.max(0, parsed.target - 38) : 0

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !started && !cancelled) {
            started = true
            observer.disconnect()
            setStatus('animating')
            const startTime = performance.now()

            const tick = (now: number) => {
              if (cancelled) return
              const elapsed = now - startTime
              const progress = Math.min(1, elapsed / durationMs)
              const eased = 1 - Math.pow(1 - progress, 3)
              const current = startVal + (parsed.target - startVal) * eased
              if (progress < 1) {
                setDisplay(formatMetric(current, parsed))
                rafId = window.requestAnimationFrame(tick)
              } else {
                setDisplay(rawStr)
                setStatus('done')
              }
            }

            setDisplay(formatMetric(startVal, parsed))
            rafId = window.requestAnimationFrame(tick)
          }
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -4% 0px' },
    )

    observer.observe(el)

    return () => {
      cancelled = true
      observer.disconnect()
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [rawStr, durationMs])

  return (
    <span ref={ref} data-motion-countup={status} className={className ? `tabular-nums ${className}` : 'tabular-nums'}>
      {display}
    </span>
  )
}
