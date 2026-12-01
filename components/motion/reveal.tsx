'use client'

import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

interface RevealProps {
  children: React.ReactNode
  className?: string
  delay?: number
  id?: string
}

/**
 * Viewport-driven GSAP reveal section honoring VIS-MOTION-NO-PREMATURE-COMPLETION:
 * Only marks elements entered when IntersectionObserver reports genuine viewport entry
 * (never uses a global/15s timer to force un-entered elements complete).
 * Respects prefers-reduced-motion immediately without hiding content.
 */
export function Reveal({ children, className, delay = 0, id }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [state, setState] = useState<'pending' | 'entered' | 'reduced'>('pending')

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (mq.matches) {
      el.style.opacity = '1'
      el.style.transform = 'none'
      setState('reduced')
      return
    }

    let cancelled = false
    let played = false
    let cleanupGsap: (() => void) | undefined

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !played && !cancelled) {
            played = true
            observer.disconnect()
            void import('gsap').then(({ gsap }) => {
              if (cancelled) return
              const tween = gsap.fromTo(
                el,
                { opacity: 0, y: 24 },
                {
                  opacity: 1,
                  y: 0,
                  duration: 0.65,
                  delay,
                  ease: 'power3.out',
                  clearProps: 'transform,opacity',
                  onComplete: () => {
                    if (!cancelled) setState('entered')
                  },
                },
              )
              cleanupGsap = () => tween.kill()
            })
          }
        }
      },
      { threshold: 0.06, rootMargin: '0px 0px -4% 0px' },
    )

    observer.observe(el)

    return () => {
      cancelled = true
      observer.disconnect()
      cleanupGsap?.()
    }
  }, [delay])

  return (
    <div
      ref={ref}
      id={id}
      data-motion-reveal={state}
      className={cn(state === 'pending' && 'opacity-0 translate-y-6', className)}
    >
      {children}
    </div>
  )
}
