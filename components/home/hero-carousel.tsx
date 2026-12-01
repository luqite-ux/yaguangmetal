'use client'

import type { CSSProperties } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useCallback, useEffect, useState } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { heroBanners } from '@/lib/site'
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

const defaultSlides: Slide[] = [
  {
    id: 'factory',
    src: heroBanners[0],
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
    src: heroBanners[1],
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
    src: heroBanners[2],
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

export interface HeroOverride {
  eyebrow?: string
  title?: string
  body?: string
  primary_label?: string
  secondary_label?: string
  titleStyle?: CSSProperties
}

export function HeroCarousel({ banners, heroOverride }: { banners?: string[]; heroOverride?: HeroOverride }) {
  const slides = defaultSlides.map((s, idx) => ({
    ...s,
    src: banners?.[idx] || s.src,
    ...(idx === 0 && heroOverride
      ? {
          eyebrow: heroOverride.eyebrow || s.eyebrow,
          title: heroOverride.title || s.title,
          body: heroOverride.body || s.body,
          cta: heroOverride.primary_label || s.cta,
        }
      : {}),
    ...(idx === 1 && heroOverride?.secondary_label
      ? {
          cta: heroOverride.secondary_label,
        }
      : {}),
  }))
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

  const go = useCallback((i: number) => setIndex((i + slides.length) % slides.length), [slides.length])

  useEffect(() => {
    if (paused || reduced) return
    const id = window.setInterval(() => setIndex((i) => (i + 1) % slides.length), 7000)
    return () => window.clearInterval(id)
  }, [paused, reduced, slides.length])

  return (
    <section
      id="hero-carousel"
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
                alt={s.title}
                width={1920}
                height={800}
                loading="eager"
                fetchPriority={i === 0 ? 'high' : 'low'}
                priority={i === 0}
                sizes="100vw"
                className="absolute inset-0 h-full w-full object-cover md:!object-center"
                style={{ objectPosition: s.mobilePosition }}
              />
              <div
                aria-hidden
                className={cn(
                  'pointer-events-none absolute inset-0',
                  s.tone === 'light'
                    ? s.align === 'left'
                      ? 'bg-neutral-950/35 sm:bg-transparent sm:bg-gradient-to-r sm:from-neutral-950/65 sm:via-neutral-950/30 sm:to-transparent'
                      : 'bg-neutral-950/40 sm:bg-transparent sm:bg-gradient-to-l sm:from-neutral-950/65 sm:via-neutral-950/30 sm:to-transparent'
                    : 'bg-white/75 sm:bg-transparent sm:bg-gradient-to-l sm:from-white/85 sm:via-white/45 sm:to-transparent',
                )}
              />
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
                      dark ? 'text-brand' : 'text-white/85',
                    )}
                  >
                    {s.eyebrow}
                  </p>
                  {i === 0 ? (
                    <h1
                      style={heroOverride?.titleStyle}
                      className={cn(
                        'mt-5 text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl',
                        heroOverride?.titleStyle && 'hq-typo',
                        dark ? 'text-ink' : 'text-white [text-shadow:0_1px_24px_rgba(17,17,17,0.35)]',
                      )}
                    >
                      {s.title}
                    </h1>
                  ) : (
                    <h2
                      className={cn(
                        'mt-5 text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl',
                        dark ? 'text-ink' : 'text-white [text-shadow:0_1px_24px_rgba(17,17,17,0.35)]',
                      )}
                    >
                      {s.title}
                    </h2>
                  )}
                  <p
                    className={cn(
                      'mt-5 max-w-md text-base leading-relaxed',
                      dark ? 'text-ink/80' : 'text-white/90 [text-shadow:0_1px_16px_rgba(17,17,17,0.4)]',
                    )}
                  >
                    {s.body}
                  </p>
                  {(() => {
                    const cls = cn(
                      'group mt-8 inline-flex h-12 items-center gap-2 rounded-full px-7 text-sm font-medium transition-colors',
                      dark ? 'bg-ink text-white hover:bg-brand' : 'bg-white text-ink hover:bg-brand hover:text-white',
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
            <div className="flex items-center gap-2 rounded-full bg-white/92 p-1.5 shadow-sm ring-1 ring-neutral-200 backdrop-blur">
              <button
                type="button"
                onClick={() => go(index - 1)}
                className="grid size-9 place-items-center rounded-full text-ink transition-colors hover:bg-neutral-100"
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
                      i === index ? 'w-7 bg-brand' : 'w-2 bg-neutral-300 hover:bg-neutral-400',
                    )}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => go(index + 1)}
                className="grid size-9 place-items-center rounded-full text-ink transition-colors hover:bg-neutral-100"
                aria-label="Next slide"
              >
                <ChevronRight className="size-5" aria-hidden />
              </button>
            </div>
            <p className="hidden font-mono text-xs text-white/90 sm:block" aria-hidden>
              <span className="rounded-full bg-white/92 px-3 py-1.5 text-ink ring-1 ring-neutral-200">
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
