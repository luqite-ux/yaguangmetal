'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useCallback, useEffect, useState } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'

interface Slide {
  id: string
  src: string
  eyebrow: string
  title: string
  body: string
  cta: string
  href: string
  anchor?: boolean
  align: 'left' | 'right'
  tone: 'light' | 'dark'
  mobilePosition: string
}

const slides: Slide[] = [
  {
    id: 'factory',
    src: '/images/banner/1.jpg',
    eyebrow: 'Taizhou, Jiangsu · Est. 1988',
    title: 'Precision Metal Stamping Since 1988',
    body: '50,000 m² of stamping, tooling and coating capacity supplying refrigerator and air-conditioner platforms.',
    cta: 'Explore Products',
    href: '/products',
    align: 'left',
    tone: 'light',
    mobilePosition: '12% center',
  },
  {
    id: 'coil',
    src: '/images/banner/2.jpg',
    eyebrow: 'Vertically integrated',
    title: 'End-to-End Coil Slitting, Stamping & Powder Coating',
    body: 'From steel coil to finished assembly in one connected workflow, with press lines from 200T to 630T.',
    cta: 'Launch 3D Configurator',
    href: '#configurator-3d',
    anchor: true,
    align: 'right',
    tone: 'light',
    mobilePosition: '88% center',
  },
  {
    id: 'quality',
    src: '/images/banner/3.jpg',
    eyebrow: 'Measured, not assumed',
    title: 'ISO 9001 & RoHS Verified Stamping Quality',
    body: 'Order-based technical inspection and outgoing quality verification on every production lot.',
    cta: 'View Quality & Certificates',
    href: '/quality',
    align: 'right',
    tone: 'dark',
    mobilePosition: '92% center',
  },
]

export function HeroCarousel() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(mq.matches)
    const onChange = () => setReduced(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const go = useCallback((i: number) => setIndex((i + slides.length) % slides.length), [])

  useEffect(() => {
    if (paused || reduced) return
    const id = window.setInterval(() => setIndex((i) => (i + 1) % slides.length), 7000)
    return () => window.clearInterval(id)
  }, [paused, reduced])

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured capabilities"
      className="relative w-full overflow-hidden bg-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="relative h-[540px] sm:h-[560px] lg:h-[590px]">
        {slides.map((s, i) => {
          const active = i === index
          const dark = s.tone === 'dark'
          return (
            <div
              key={s.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${slides.length}`}
              aria-hidden={!active}
              className={cn(
                'absolute inset-0 transition-opacity duration-700',
                active ? 'z-10 opacity-100' : 'pointer-events-none z-0 opacity-0',
              )}
            >
              <Image
                src={s.src}
                alt=""
                fill
                priority={i === 0}
                sizes="100vw"
                className="object-cover md:!object-center"
                style={{ objectPosition: s.mobilePosition }}
              />
              {s.tone === 'light' && (
                <div
                  aria-hidden
                  className={cn(
                    'pointer-events-none absolute inset-0',
                    s.align === 'left'
                      ? 'bg-slate-950/35 sm:bg-transparent sm:bg-gradient-to-r sm:from-slate-950/65 sm:via-slate-950/30 sm:to-transparent'
                      : 'bg-slate-950/40 sm:bg-transparent sm:bg-gradient-to-l sm:from-slate-950/65 sm:via-slate-950/30 sm:to-transparent',
                  )}
                />
              )}
              <div
                className={cn(
                  'relative mx-auto flex h-full max-w-[1320px] items-center px-5 pb-16 lg:px-8',
                  s.align === 'right' ? 'justify-end' : 'justify-start',
                )}
              >
                <div className={cn('max-w-[560px]', s.align === 'right' && 'sm:text-left')}>
                  <p
                    className={cn(
                      'font-mono text-[11px] uppercase tracking-[0.2em]',
                      dark ? 'text-brand' : 'text-white/80',
                    )}
                  >
                    {s.eyebrow}
                  </p>
                  {i === 0 ? (
                    <h1
                      className={cn(
                        'mt-5 text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl',
                        dark ? 'text-[#0F172A]' : 'text-white [text-shadow:0_1px_24px_rgba(2,6,23,0.35)]',
                      )}
                    >
                      {s.title}
                    </h1>
                  ) : (
                    <h2
                      className={cn(
                        'mt-5 text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl',
                        dark ? 'text-[#0F172A]' : 'text-white [text-shadow:0_1px_24px_rgba(2,6,23,0.35)]',
                      )}
                    >
                      {s.title}
                    </h2>
                  )}
                  <p
                    className={cn(
                      'mt-5 max-w-md text-base leading-relaxed',
                      dark ? 'text-[#0F172A]/80' : 'text-white/85 [text-shadow:0_1px_16px_rgba(2,6,23,0.4)]',
                    )}
                  >
                    {s.body}
                  </p>
                  {(() => {
                    const cls = cn(
                      'group mt-8 inline-flex h-12 items-center gap-2 rounded-full px-7 text-sm font-medium transition-colors',
                      dark ? 'bg-[#0F172A] text-white hover:bg-brand' : 'bg-white text-[#0F172A] hover:bg-brand hover:text-white',
                    )
                    const inner = (
                      <>
                        {s.cta}
                        <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
                      </>
                    )
                    return s.anchor ? (
                      <a href={s.href} className={cls} tabIndex={active ? 0 : -1}>
                        {inner}
                      </a>
                    ) : (
                      <Link href={s.href} className={cls} tabIndex={active ? 0 : -1}>
                        {inner}
                      </Link>
                    )
                  })()}
                </div>
              </div>
            </div>
          )
        })}

        <div className="absolute inset-x-0 bottom-6 z-20">
          <div className="mx-auto flex max-w-[1320px] items-center justify-between px-5 lg:px-8">
            <div className="flex items-center gap-2 rounded-full bg-white/92 p-1.5 shadow-sm ring-1 ring-slate-200 backdrop-blur">
              <button
                type="button"
                onClick={() => go(index - 1)}
                className="grid size-9 place-items-center rounded-full text-[#0F172A] transition-colors hover:bg-slate-100"
                aria-label="Previous slide"
              >
                <ChevronLeft className="size-5" aria-hidden />
              </button>
              <div className="flex items-center gap-2 px-1" role="tablist" aria-label="Choose slide">
                {slides.map((s, i) => (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={i === index}
                    aria-label={`Go to slide ${i + 1}`}
                    onClick={() => go(i)}
                    className={cn(
                      'h-2 rounded-full transition-all',
                      i === index ? 'w-7 bg-brand' : 'w-2 bg-slate-300 hover:bg-slate-400',
                    )}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => go(index + 1)}
                className="grid size-9 place-items-center rounded-full text-[#0F172A] transition-colors hover:bg-slate-100"
                aria-label="Next slide"
              >
                <ChevronRight className="size-5" aria-hidden />
              </button>
            </div>
            <p className="hidden font-mono text-xs text-white/90 mix-blend-normal sm:block" aria-hidden>
              <span className={cn('rounded-full bg-white/92 px-3 py-1.5 text-[#0F172A] ring-1 ring-slate-200')}>
                {String(index + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
              </span>
            </p>
          </div>
        </div>
      </div>
      <div className="sr-only" aria-live={paused ? 'polite' : 'off'}>
        Slide {index + 1} of {slides.length}
      </div>
    </section>
  )
}
