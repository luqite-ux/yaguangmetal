'use client'

import Image from 'next/image'
import { useMemo, useState } from 'react'
import { Award, FileBadge2, Maximize2, ScrollText, ShieldCheck } from 'lucide-react'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import type { Certificate, CertCategory } from '@/lib/cases'
import { cn } from '@/lib/utils'

const icons: Record<CertCategory, typeof Award> = {
  'Management system': ShieldCheck,
  Licence: ScrollText,
  Credit: FileBadge2,
  'Partner honor': Award,
}

const filterCategories: ('All' | CertCategory)[] = ['All', 'Management system', 'Licence', 'Partner honor', 'Credit']

function CertFace({ cert, large }: { cert: Certificate; large?: boolean }) {
  const Icon = icons[cert.category]
  if (cert.image) {
    return (
      <Image
        src={cert.image}
        alt={cert.title}
        width={cert.imageWidth ?? 360}
        height={cert.imageHeight ?? 480}
        sizes={large ? '560px' : '280px'}
        className="h-full w-full object-contain"
      />
    )
  }
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 border border-dashed border-neutral-300 p-6 text-center">
      <Icon className={cn('text-neutral-300', large ? 'size-20' : 'size-12')} strokeWidth={1} aria-hidden />
      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-steel">Document scan on request</p>
    </div>
  )
}

export function CertificateGallery({
  items,
  className,
  showFilters = false,
}: {
  items: Certificate[]
  className?: string
  showFilters?: boolean
}) {
  const [active, setActive] = useState<Certificate | null>(null)
  const [catFilter, setCatFilter] = useState<'All' | CertCategory>('All')

  const visibleItems = useMemo(
    () => (catFilter === 'All' ? items : items.filter((c) => c.category === catFilter)),
    [items, catFilter],
  )

  return (
    <>
      {showFilters && (
        <div role="group" aria-label="Filter certificates by classification" className="mt-8 flex flex-wrap gap-2">
          {filterCategories.map((cat) => {
            const count = cat === 'All' ? items.length : items.filter((x) => x.category === cat).length
            if (cat !== 'All' && count === 0) return null
            const activeChip = catFilter === cat
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCatFilter(cat)}
                aria-pressed={activeChip}
                className={cn(
                  'rounded-full border px-4 py-2 text-xs font-medium transition-colors',
                  activeChip
                    ? 'border-ink bg-ink text-white'
                    : 'border-neutral-300 bg-white text-steel hover:border-ink hover:text-ink',
                )}
              >
                {cat} ({count})
              </button>
            )
          })}
        </div>
      )}

      <ul className={cn('grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4', className)}>
        {visibleItems.map((c) => (
          <li key={c.id}>
            <button
              type="button"
              onClick={() => setActive(c)}
              className="group block w-full text-left"
              aria-label={`Open ${c.title} — ${c.issuer}`}
            >
              <span className="relative block aspect-[3/4] overflow-hidden rounded-md border border-hairline bg-white p-3 transition-colors group-hover:border-ink">
                <CertFace cert={c} />
                <span className="absolute right-3 top-3 grid size-8 place-items-center rounded-full bg-white/95 text-ink opacity-0 ring-1 ring-neutral-200 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Maximize2 className="size-3.5" aria-hidden />
                </span>
              </span>
              <span className="mt-3.5 flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.14em]">
                <span className="text-brand">{c.category}</span>
                {c.year && <span className="text-steel">{c.year}</span>}
              </span>
              <span className="mt-1 block text-[15px] font-semibold leading-snug text-ink group-hover:text-brand">{c.title}</span>
              <span className="mt-1 block text-xs text-steel">{c.issuer}</span>
            </button>
          </li>
        ))}
      </ul>

      <Dialog open={!!active} onOpenChange={(o) => !o && setActive(null)}>
        <DialogContent className="max-w-2xl bg-white p-0 sm:max-w-2xl">
          {active && (
            <div className="grid gap-0 sm:grid-cols-[1.1fr_1fr]">
              <div className="aspect-[3/4] bg-white p-6">
                <CertFace cert={active} large />
              </div>
              <div className="flex flex-col justify-center border-t border-hairline p-6 sm:border-l sm:border-t-0 sm:p-8">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand">
                  {active.category}{active.year ? ` · ${active.year}` : ''}
                </p>
                <DialogTitle className="mt-3 text-xl font-semibold leading-snug tracking-tight text-ink">{active.title}</DialogTitle>
                <p className="mt-1 text-sm text-steel">{active.issuer}</p>
                <DialogDescription className="mt-5 text-sm leading-relaxed text-steel">{active.description}</DialogDescription>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}
