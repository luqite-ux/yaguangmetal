'use client'

import { ClipboardList, X } from 'lucide-react'
import { getProduct } from '@/lib/products'
import { useQuote } from './quote-provider'

export function QuoteTray() {
  const { basket, remove, clear } = useQuote()
  if (basket.length === 0) return null

  const items = basket.map((slug) => getProduct(slug)).filter(Boolean)

  return (
    <div
      role="region"
      aria-label="Quote basket"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-hairline bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85"
    >
      <div className="mx-auto flex max-w-[1320px] items-center gap-4 px-5 py-3 lg:px-8">
        <div className="flex shrink-0 items-center gap-2 text-sm font-medium">
          <ClipboardList className="size-4 text-brand" aria-hidden />
          <span>
            Quote basket <span className="font-mono text-steel">({basket.length})</span>
          </span>
        </div>
        <ul className="flex min-w-0 flex-1 items-center gap-2 overflow-x-auto py-1">
          {items.map((p) => (
            <li
              key={p!.slug}
              className="flex shrink-0 items-center gap-1.5 rounded-full border border-hairline bg-white py-1 pl-3 pr-1 text-xs text-ink"
            >
              <span className="max-w-[180px] truncate">{p!.name}</span>
              <button
                type="button"
                onClick={() => remove(p!.slug)}
                className="grid size-5 place-items-center rounded-full text-steel hover:bg-slate-100 hover:text-ink"
                aria-label={`Remove ${p!.name} from quote basket`}
              >
                <X className="size-3" aria-hidden />
              </button>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={clear}
          className="hidden shrink-0 text-xs text-steel underline-offset-4 hover:text-ink hover:underline sm:block"
        >
          Clear
        </button>
        <a
          href="#rfq-form"
          className="shrink-0 rounded-full bg-brand px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-dark"
        >
          Request quote
        </a>
      </div>
    </div>
  )
}
