'use client'

import Image from 'next/image'
import { useState } from 'react'
import { cn } from '@/lib/utils'

export function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const list = images.length ? images : ['/placeholder.svg']
  const [activeIdx, setActiveIdx] = useState(0)
  const current = list[Math.min(activeIdx, list.length - 1)]

  return (
    <div className="space-y-4">
      <div className="relative aspect-square overflow-hidden rounded-lg border border-hairline bg-white lg:aspect-[4/3]">
        <Image
          src={current}
          alt={`${name} — studio view ${activeIdx + 1}`}
          fill
          priority
          sizes="(min-width:1024px) 700px, 100vw"
          className="object-contain p-5"
        />
      </div>

      {list.length > 1 && (
        <div className="flex items-center gap-3" role="group" aria-label="Product angles">
          {list.map((src, i) => {
            const selected = i === activeIdx
            return (
              <button
                key={`${src}-${i}`}
                type="button"
                onClick={() => setActiveIdx(i)}
                aria-pressed={selected}
                aria-label={`View angle ${i + 1}`}
                className={cn(
                  'relative aspect-square w-20 overflow-hidden rounded-md border bg-white p-1.5 transition-colors',
                  selected ? 'border-brand ring-1 ring-brand' : 'border-hairline hover:border-ink',
                )}
              >
                <Image src={src} alt={`${name} thumbnail ${i + 1}`} fill sizes="80px" className="object-contain p-1" />
              </button>
            )
          })}
          <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-steel">
            {activeIdx + 1} / {list.length} Angles
          </span>
        </div>
      )}
    </div>
  )
}
