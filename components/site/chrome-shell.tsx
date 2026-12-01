'use client'

import { usePathname } from 'next/navigation'
import { SiteHeader } from '@/components/site/site-header'
import { SiteFooter } from '@/components/site/site-footer'
import { RfqSection } from '@/components/rfq/rfq-section'
import { QuoteTray } from '@/components/quote/quote-tray'

export function ChromeShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || '/'
  const standalone = pathname.startsWith('/admin') || pathname === '/service-expired'

  if (standalone) {
    return <main>{children}</main>
  }

  return (
    <>
      <SiteHeader />
      <main>{children}</main>
      <RfqSection />
      <SiteFooter />
      <QuoteTray />
    </>
  )
}
