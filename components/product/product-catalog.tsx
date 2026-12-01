'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import { ProductImage } from '@/components/product/product-image'
import { AddToQuoteButton } from '@/components/product/add-to-quote-button'
import {
  formatDimsCm,
  formatWeight,
  materialLabels,
  products,
  series,
  type MaterialClass,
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
        active ? 'border-ink bg-ink text-white' : 'border-slate-300 bg-white text-steel hover:border-ink hover:text-ink',
      )}
    >
      {children}
    </button>
  )
}

export function ProductCatalog({ initialSeries }: { initialSeries: SeriesFilter }) {
  const [seriesFilter, setSeriesFilter] = useState<SeriesFilter>(initialSeries)
  const [materialFilter, setMaterialFilter] = useState<MaterialFilter>('all')

  const filtered = useMemo(
    () =>
      products.filter(
        (p) =>
          (seriesFilter === 'all' || p.series === seriesFilter) &&
          (materialFilter === 'all' || p.material === materialFilter),
      ),
    [seriesFilter, materialFilter],
  )

  return (
    <div>
      <div className="flex flex-col gap-6 border-y border-hairline py-6">
        <div role="group" aria-label="Filter by product series" className="flex flex-wrap gap-2">
          <Chip active={seriesFilter === 'all'} onClick={() => setSeriesFilter('all')}>
            All series ({products.length})
          </Chip>
          {series.map((s) => (
            <Chip key={s.id} active={seriesFilter === s.id} onClick={() => setSeriesFilter(s.id)}>
              {s.short} ({products.filter((p) => p.series === s.id).length})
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
        Showing {filtered.length} of {products.length} models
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
                <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-brand">
                  {series.find((s) => s.id === p.series)?.short}
                </p>
                <h3 className="mt-1 text-lg font-semibold leading-snug tracking-tight group-hover:text-brand">{p.name}</h3>
              </Link>
              <dl className="mt-3 space-y-1 font-mono text-xs text-steel">
                <div className="flex justify-between gap-4">
                  <dt>Size</dt>
                  <dd className="text-ink">{formatDimsCm(p)}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt>Weight</dt>
                  <dd className="text-ink">{formatWeight(p.weightG)}</dd>
                </div>
              </dl>
              <div className="mt-4">
                <AddToQuoteButton slug={p.slug} name={p.name} />
              </div>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-24">
        <h2 className="text-2xl font-semibold tracking-tight">Specification table</h2>
        <p className="mt-2 text-sm text-steel">Dimensions are length x width x height, as supplied for each canonical model.</p>
        <div className="mt-6 overflow-x-auto border-y border-hairline">
          <table className="w-full min-w-[760px] text-left text-sm">
            <caption className="sr-only">Yaguang canonical product models and specifications</caption>
            <thead>
              <tr className="border-b border-hairline font-mono text-[11px] uppercase tracking-[0.12em] text-steel">
                <th scope="col" className="py-3 pr-4 font-medium">Model</th>
                <th scope="col" className="py-3 pr-4 font-medium">Series</th>
                <th scope="col" className="py-3 pr-4 font-medium">Material</th>
                <th scope="col" className="py-3 pr-4 font-medium">Dimensions (cm)</th>
                <th scope="col" className="py-3 pr-4 font-medium">Weight</th>
                <th scope="col" className="py-3 font-medium">Note</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <tr key={p.slug} className="border-b border-hairline last:border-0">
                  <th scope="row" className="py-3 pr-4 font-medium">
                    <Link href={`/products/${p.slug}`} className="hover:text-brand">
                      {p.name}
                    </Link>
                  </th>
                  <td className="py-3 pr-4 text-steel">{series.find((s) => s.id === p.series)?.short}</td>
                  <td className="py-3 pr-4 text-steel">{materialLabels[p.material]}</td>
                  <td className="py-3 pr-4 font-mono text-xs">{p.dimsCm.map((n) => n.toFixed(1)).join(' x ')}</td>
                  <td className="py-3 pr-4 font-mono text-xs">{formatWeight(p.weightG)}</td>
                  <td className="py-3 font-mono text-xs text-steel">
                    {p.tolerance ? `Tolerance ${p.tolerance}` : p.tube ? `Tube ${p.tube}` : '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
