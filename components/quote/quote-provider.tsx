'use client'

import { createContext, useCallback, useContext, useMemo, useState } from 'react'

interface Prefill {
  text: string
  nonce: number
}

interface QuoteContextValue {
  basket: string[]
  toggle: (slug: string) => void
  remove: (slug: string) => void
  clear: () => void
  has: (slug: string) => boolean
  prefill: Prefill
  setPrefill: (text: string) => void
}

const QuoteContext = createContext<QuoteContextValue | null>(null)

export function QuoteProvider({ children }: { children: React.ReactNode }) {
  const [basket, setBasket] = useState<string[]>([])
  const [prefill, setPrefillState] = useState<Prefill>({ text: '', nonce: 0 })

  const toggle = useCallback((slug: string) => {
    setBasket((prev) => (prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]))
  }, [])
  const remove = useCallback((slug: string) => {
    setBasket((prev) => prev.filter((s) => s !== slug))
  }, [])
  const clear = useCallback(() => setBasket([]), [])
  const setPrefill = useCallback((text: string) => {
    setPrefillState((prev) => ({ text, nonce: prev.nonce + 1 }))
  }, [])

  const value = useMemo<QuoteContextValue>(
    () => ({
      basket,
      toggle,
      remove,
      clear,
      has: (slug: string) => basket.includes(slug),
      prefill,
      setPrefill,
    }),
    [basket, toggle, remove, clear, prefill, setPrefill],
  )

  return <QuoteContext.Provider value={value}>{children}</QuoteContext.Provider>
}

export function useQuote() {
  const ctx = useContext(QuoteContext)
  if (!ctx) throw new Error('useQuote must be used inside QuoteProvider')
  return ctx
}
