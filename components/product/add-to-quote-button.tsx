'use client'

import { Check, Plus } from 'lucide-react'
import { useQuote } from '@/components/quote/quote-provider'
import { cn } from '@/lib/utils'

interface AddToQuoteButtonProps {
  slug: string
  name: string
  variant?: 'compact' | 'full'
  className?: string
}

export function AddToQuoteButton({ slug, name, variant = 'compact', className }: AddToQuoteButtonProps) {
  const { has, toggle } = useQuote()
  const selected = has(slug)
  return (
    <button
      type="button"
      onClick={() => toggle(slug)}
      aria-pressed={selected}
      aria-label={`${selected ? 'Remove' : 'Add'} ${name} ${selected ? 'from' : 'to'} quote basket`}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-full border text-sm font-medium transition-colors',
        variant === 'full' ? 'h-12 px-7' : 'h-9 px-4',
        selected
          ? 'border-brand bg-brand text-white hover:bg-brand-dark'
          : 'border-slate-300 bg-white text-ink hover:border-ink',
        className,
      )}
    >
      {selected ? <Check className="size-4" aria-hidden /> : <Plus className="size-4" aria-hidden />}
      {selected ? 'In quote basket' : 'Add to quote'}
    </button>
  )
}
