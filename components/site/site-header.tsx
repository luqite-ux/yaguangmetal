'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { ArrowRight, ChevronDown, Menu } from 'lucide-react'
import { Sheet, SheetContent, SheetTitle, SheetTrigger, SheetClose } from '@/components/ui/sheet'
import { navLinks } from '@/lib/site'
import { productsInSeries, series } from '@/lib/products'
import { cn } from '@/lib/utils'

function isActive(pathname: string, href: string) {
  if (href === '/') return pathname === '/'
  return pathname === href || pathname.startsWith(href + '/')
}

export function SiteHeader() {
  const pathname = usePathname()
  const [megaOpen, setMegaOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileProducts, setMobileProducts] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const openedByHoverAtRef = useRef<number>(0)

  useEffect(() => {
    openedByHoverAtRef.current = 0
    setMegaOpen(false)
    setMobileOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!megaOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        openedByHoverAtRef.current = 0
        setMegaOpen(false)
        triggerRef.current?.focus()
      }
    }
    const onPointerDown = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        openedByHoverAtRef.current = 0
        setMegaOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('pointerdown', onPointerDown)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('pointerdown', onPointerDown)
    }
  }, [megaOpen])

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 border-b border-hairline bg-white"
      onMouseLeave={() => setMegaOpen(false)}
    >
      <div className="mx-auto flex h-[72px] max-w-[1320px] items-center justify-between gap-6 px-5 lg:px-8">
        <Link href="/" className="flex shrink-0 items-center gap-3" aria-label="Jiangsu Yaguang Metal Products — Home">
          <img
            src="/images/brand/yaguang-logo.svg"
            alt="Yaguang Metal logo"
            width={40}
            height={40}
            className="h-10 w-auto object-contain"
          />
          <span className="hidden leading-tight sm:block">
            <span className="block text-[15px] font-semibold tracking-tight text-ink">Yaguang Metal</span>
            <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-steel">
              Est. 1988 · Taizhou
            </span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navLinks.map((link) => {
              const active = isActive(pathname, link.href)
              if ('mega' in link && link.mega) {
                return (
                  <li
                    key={link.href}
                    className="flex items-center"
                    onMouseEnter={() => {
                      if (!megaOpen) {
                        openedByHoverAtRef.current = Date.now()
                        setMegaOpen(true)
                      }
                    }}
                  >
                    <Link
                      href={link.href}
                      className={cn(
                        'rounded-md py-2 pl-3 pr-1 text-sm transition-colors hover:text-brand',
                        active ? 'font-medium text-ink' : 'text-steel',
                      )}
                      aria-current={active ? 'page' : undefined}
                    >
                      {link.label}
                    </Link>
                    <button
                      ref={triggerRef}
                      type="button"
                      aria-expanded={megaOpen}
                      aria-controls="mega-menu"
                      aria-label="Toggle product categories"
                      onClick={() => {
                        if (openedByHoverAtRef.current && Date.now() - openedByHoverAtRef.current < 600) {
                          openedByHoverAtRef.current = 0
                          return
                        }
                        openedByHoverAtRef.current = 0
                        setMegaOpen((v) => !v)
                      }}
                      className="rounded-md p-1.5 text-steel hover:text-brand"
                    >
                      <ChevronDown className={cn('size-3.5 transition-transform', megaOpen && 'rotate-180')} aria-hidden />
                    </button>
                  </li>
                )
              }
              return (
                <li key={link.href} onMouseEnter={() => setMegaOpen(false)}>
                  <Link
                    href={link.href}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'relative rounded-md px-3 py-2 text-sm transition-colors hover:text-brand',
                      active ? 'font-medium text-ink' : 'text-steel',
                    )}
                  >
                    {link.label}
                    {active && <span className="absolute inset-x-3 -bottom-[13px] h-0.5 bg-brand" aria-hidden />}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#rfq-form"
            className="rounded-full bg-brand px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-dark sm:px-5"
          >
            Request Quote
          </a>

          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                className="grid size-10 place-items-center rounded-md border border-hairline text-ink lg:hidden"
                aria-label="Open menu"
              >
                <Menu className="size-5" aria-hidden />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[88vw] max-w-sm overflow-y-auto bg-white p-0">
              <SheetTitle className="sr-only">Site navigation</SheetTitle>
              <nav aria-label="Mobile" className="px-6 pb-10 pt-14">
                <ul className="divide-y divide-hairline">
                  {navLinks.map((link) => {
                    if ('mega' in link && link.mega) {
                      return (
                        <li key={link.href}>
                          <button
                            type="button"
                            onClick={() => setMobileProducts((v) => !v)}
                            aria-expanded={mobileProducts}
                            className="flex w-full items-center justify-between py-4 text-left text-lg font-medium"
                          >
                            {link.label}
                            <ChevronDown
                              className={cn('size-5 text-steel transition-transform', mobileProducts && 'rotate-180')}
                              aria-hidden
                            />
                          </button>
                          {mobileProducts && (
                            <ul className="space-y-1 pb-4 pl-3">
                              <li>
                                <SheetClose asChild>
                                  <Link href="/products" className="block py-2 text-sm font-medium text-brand">
                                    All 20 products
                                  </Link>
                                </SheetClose>
                              </li>
                              {series.map((s) => (
                                <li key={s.id}>
                                  <SheetClose asChild>
                                    <Link
                                      href={`/products?series=${s.id}`}
                                      className="flex items-baseline justify-between py-2 text-sm text-steel"
                                    >
                                      {s.title}
                                      <span className="font-mono text-xs">{productsInSeries(s.id).length}</span>
                                    </Link>
                                  </SheetClose>
                                </li>
                              ))}
                            </ul>
                          )}
                        </li>
                      )
                    }
                    return (
                      <li key={link.href}>
                        <SheetClose asChild>
                          <Link href={link.href} className="block py-4 text-lg font-medium">
                            {link.label}
                          </Link>
                        </SheetClose>
                      </li>
                    )
                  })}
                </ul>
                <SheetClose asChild>
                  <a
                    href="#rfq-form"
                    className="mt-8 flex items-center justify-center gap-2 rounded-full bg-brand py-3 text-sm font-medium text-white"
                  >
                    Request Quote <ArrowRight className="size-4" aria-hidden />
                  </a>
                </SheetClose>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      {megaOpen && (
        <div id="mega-menu" className="absolute inset-x-0 top-full hidden border-b border-hairline bg-white shadow-[0_24px_40px_-24px_rgba(15,23,42,0.18)] lg:block">
          <div className="mx-auto grid max-w-[1320px] grid-cols-[220px_1fr] gap-10 px-8 py-8">
            <div className="flex flex-col justify-between">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-steel">Product catalog</p>
                <p className="mt-3 text-2xl font-semibold leading-tight tracking-tight">
                  4 series.
                  <br />
                  20 standard models.
                </p>
              </div>
              <Link
                href="/products"
                onClick={() => setMegaOpen(false)}
                className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-brand"
              >
                Browse all products <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
            <ul className="grid grid-cols-4 gap-5">
              {series.map((s) => (
                <li key={s.id}>
                  <Link
                    href={`/products?series=${s.id}`}
                    onClick={() => setMegaOpen(false)}
                    className="group block"
                  >
                    <div className="relative grid aspect-[4/3] place-items-center overflow-hidden rounded-lg border border-hairline bg-white">
                      {s.image && (
                        <Image
                          src={s.image}
                          alt={s.title}
                          fill
                          sizes="240px"
                          className="object-contain p-3 transition-transform duration-500 group-hover:scale-105"
                        />
                      )}
                    </div>
                    <p className="mt-3 text-sm font-semibold leading-snug group-hover:text-brand">{s.title}</p>
                    <p className="mt-1 font-mono text-xs text-steel">{productsInSeries(s.id).length} models</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </header>
  )
}
