'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import { ProductImage } from '@/components/product/product-image'
import { AddToQuoteButton } from '@/components/product/add-to-quote-button'
import {
  formatDimsCm,
  formatWeight,
  materialLabels,
  products as defaultProducts,
  series as defaultSeries,
  type MaterialClass,
  type Product,
  type Series,
  type SeriesId,
} from '@/lib/products'
import { cn } from '@/lib/utils'

type SeriesFilter = SeriesId | 'all'
type MaterialFilter = MaterialClass | 'all'

const materialOptions: { id: MaterialFilter; label: string }[] = [
  { id: 'all', label: 'All materials' },
  { id: 'steel', label: materialLabels.steel },
  { id: 'aluminum', label: materialLabels.aluminum },
]

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        'rounded-full border px-4 py-2 text-sm transition-colors',
        active ? 'border-ink bg-ink text-white' : 'border-neutral-300 bg-white text-steel hover:border-ink hover:text-ink',
      )}
    >
      {children}
    </button>
  )
}

export function ProductCatalog({
  initialSeries,
  items = defaultProducts,
  categories = defaultSeries,
}: {
  initialSeries: SeriesFilter
  items?: Product[]
  categories?: Series[]
}) {
  const [seriesFilter, setSeriesFilter] = useState<SeriesFilter>(initialSeries)
  const [materialFilter, setMaterialFilter] = useState<MaterialFilter>('all')

  const filtered = useMemo(
    () =>
      items.filter(
        (p) =>
          (seriesFilter === 'all' || p.series === seriesFilter) &&
          (materialFilter === 'all' || p.material === materialFilter),
      ),
    [items, seriesFilter, materialFilter],
  )

  return (
    <div>
      <div className="flex flex-col gap-6 border-y border-hairline py-6">
        <div role="group" aria-label="Filter by product series" className="flex flex-wrap gap-2">
          <Chip active={seriesFilter === 'all'} onClick={() => setSeriesFilter('all')}>
            All series ({items.length})
          </Chip>
          {categories.map((s) => (
            <Chip key={s.id} active={seriesFilter === s.id} onClick={() => setSeriesFilter(s.id)}>
              {s.short} ({items.filter((p) => p.series === s.id).length})
            </Chip>
          ))}
        </div>
        <div role="group" aria-label="Filter by material" className="flex flex-wrap items-center gap-2">
          <span className="mr-2 font-mono text-[11px] uppercase tracking-[0.16em] text-steel">Material</span>
          {materialOptions.map((m) => (
            <Chip key={m.id} active={materialFilter === m.id} onClick={() => setMaterialFilter(m.id)}>
              {m.label}
            </Chip>
          ))}
        </div>
      </div>

      <p className="mt-6 font-mono text-xs text-steel" role="status">
        Showing {filtered.length} of {items.length} models · MOQ 500 pcs
      </p>

      {filtered.length === 0 ? (
        <p className="py-20 text-center text-steel">No models match these filters.</p>
      ) : (
        <ul className="mt-6 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <li key={p.slug} className="flex flex-col">
              <Link href={`/products/${p.slug}`} className="group block">
                <ProductImage
                  product={p}
                  sizes="(min-width:1024px) 400px, (min-width:640px) 45vw, 100vw"
                  className="rounded-lg border border-hairline transition-colors group-hover:border-ink"
                />
                <div className="mt-4 flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.14em]">
                  <span className="text-brand">{categories.find((s) => s.id === p.series)?.short}</span>
                  {p.model && <span className="text-steel">{p.model}</span>}
                </div>
                <h3 className="mt-1 text-lg font-semibold leading-snug tracking-tight group-hover:text-brand">{p.name}</h3>
              </Link>
              <dl className="mt-3 grid grid-cols-2 border-t border-hairline pt-3 font-mono text-xs text-steel">
                <div>
                  <dt className="sr-only">Dimensions</dt>
                  <dd>{formatDimsCm(p)}</dd>
                </div>
                <div className="text-right">
                  <dt className="sr-only">Weight & gauge</dt>
                  <dd>{p.thickness ? `${p.thickness} · ` : ''}{formatWeight(p.weightG)}</dd>
                </div>
              </dl>
              <div className="mt-4 flex items-center gap-3 pt-1">
                <AddToQuoteButton slug={p.slug} name={p.name} />
                <Link
                  href={`/products/${p.slug}`}
                  className="rounded-full border border-hairline px-4 py-1.5 text-xs font-medium text-ink transition-colors hover:border-ink"
                >
                  Specs
                </Link>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
