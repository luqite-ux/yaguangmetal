import type { Metadata } from 'next'
import { Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google'
import { QuoteProvider } from '@/components/quote/quote-provider'
import { QuoteTray } from '@/components/quote/quote-tray'
import { SiteHeader } from '@/components/site/site-header'
import { SiteFooter } from '@/components/site/site-footer'
import { RfqSection } from '@/components/rfq/rfq-section'
import { AnalyticsListener } from '@/components/site/analytics-listener'
import { company } from '@/lib/site'
import { buildOrganizationAndWebsiteSchema, serializeJsonLd } from '@/lib/seo-schema'
import { indexableRobots } from '@/lib/seo-policy.mjs'
import './globals.css'

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-geist-sans',
  display: 'swap',
})
const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(company.url),
  title: {
    default: 'Jiangsu Yaguang Metal Products | OEM Stamping Since 1988',
    template: '%s | Yaguang Metal',
  },
  description:
    'Precision metal stamping, appliance hardware assemblies, aluminum drip trays, and tubular frames supplied by Jiangsu Yaguang Metal Products Co., Ltd.',
  robots: indexableRobots(),
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

const orgSchema = buildOrganizationAndWebsiteSchema({
  siteUrl: company.url,
  legalName: company.name,
  brandName: company.short,
  logoUrl: `${company.url}/images/brand/yaguang-logo.png`,
  email: company.email,
  telephone: company.phone,
  address: {
    streetAddress: 'Bianbei Village, Yuxi Town, Jiangyan District',
    addressLocality: 'Taizhou',
    addressRegion: 'Jiangsu',
    addressCountry: 'CN',
  },
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const tenantId = process.env.NEXT_PUBLIC_TENANT_ID?.trim()

  return (
    <html lang="en" className={`${jakarta.variable} ${jetbrains.variable}`}>
      <body className="min-h-screen bg-white font-sans text-ink antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(orgSchema) }}
        />
        <QuoteProvider>
          <AnalyticsListener />
          <SiteHeader />
          <main>{children}</main>
          <RfqSection />
          <SiteFooter />
          <QuoteTray />
        </QuoteProvider>
        {tenantId && (
          <script
            async
            src={`https://admin.globle-trade.com/api/public/analytics.js?tenantId=${encodeURIComponent(tenantId)}`}
          />
        )}
      </body>
    </html>
  )
}
