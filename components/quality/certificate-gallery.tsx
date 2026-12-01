'use client'

import Image from 'next/image'
import { useState } from 'react'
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

function CertFace({ cert, large }: { cert: Certificate; large?: boolean }) {
  const Icon = icons[cert.category]
  if (cert.image) {
    return (
      <Image
        src={cert.image}
        alt={cert.title}
        width={cert.imageWidth ?? 160}
        height={cert.imageHeight ?? 213}
        sizes={large ? '480px' : '240px'}
        className="h-full w-full object-contain"
      />
    )
  }
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 border border-dashed border-slate-300 p-6 text-center">
      <Icon className={cn('text-slate-300', large ? 'size-20' : 'size-12')} strokeWidth={1} aria-hidden />
      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-400">Document scan on request</p>
    </div>
  )
}

export function CertificateGallery({ items, className }: { items: Certificate[]; className?: string }) {
  const [active, setActive] = useState<Certificate | null>(null)

  return (
    <>
      <ul className={cn('grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4', className)}>
        {items.map((c) => (
          <li key={c.id}>
            <button
              type="button"
              onClick={() => setActive(c)}
              className="group block w-full text-left"
              aria-label={`Open ${c.title} — ${c.issuer}`}
            >
              <span className="relative block aspect-[3/4] overflow-hidden rounded-md border border-hairline bg-white p-4 transition-colors group-hover:border-ink">
                <CertFace cert={c} />
                <span className="absolute right-3 top-3 grid size-8 place-items-center rounded-full bg-white/90 text-ink opacity-0 ring-1 ring-slate-200 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Maximize2 className="size-3.5" aria-hidden />
                </span>
              </span>
              <span className="mt-4 block font-mono text-[11px] uppercase tracking-[0.14em] text-brand">{c.category}</span>
              <span className="mt-1 block text-[15px] font-semibold leading-snug">{c.title}</span>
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
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand">{active.category}</p>
                <DialogTitle className="mt-3 text-xl font-semibold leading-snug tracking-tight">{active.title}</DialogTitle>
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
