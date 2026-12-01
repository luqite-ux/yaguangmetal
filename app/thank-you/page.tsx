import type { Metadata } from 'next'
import Link from 'next/link'
import { CheckCircle2, ArrowRight } from 'lucide-react'
import { company } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Inquiry Received',
  description: 'Thank you for contacting Jiangsu Yaguang Metal Products Co., Ltd.',
  robots: { index: false, follow: false },
}

export default async function ThankYouPage({
  searchParams,
}: {
  searchParams: Promise<{ ref?: string }>
}) {
  const { ref } = await searchParams

  return (
    <div className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-2xl px-5 text-center lg:px-8">
        <CheckCircle2 className="mx-auto size-12 text-brand" aria-hidden />
        <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-brand">Inquiry submitted</p>
        <h1 className="mt-3 text-balance text-4xl font-semibold tracking-tight text-ink">
          Thank you. Your RFQ has been received.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-steel">
          Our OEM engineering and export sales team will review your requested sheet gauge, finish, and part specifications and respond directly by email.
        </p>
        {ref && (
          <p className="mt-6 font-mono text-sm text-ink">
            Reference ID: <span className="rounded border border-hairline bg-white px-2.5 py-1">{ref}</span>
          </p>
        )}
        <p className="mt-6 text-xs text-steel">
          You may also email 2D/3D CAD files directly to{' '}
          <a href={`mailto:${company.email}`} className="font-medium text-ink underline underline-offset-4 hover:text-brand">
            {company.email}
          </a>
          .
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link
            href="/products"
            className="inline-flex h-11 items-center gap-2 rounded-full bg-brand px-6 text-sm font-medium text-white transition-colors hover:bg-brand-dark"
          >
            Continue Browsing Products <ArrowRight className="size-4" aria-hidden />
          </Link>
          <Link
            href="/"
            className="inline-flex h-11 items-center rounded-full border border-hairline px-6 text-sm font-medium text-ink transition-colors hover:border-ink"
          >
            Return Home
          </Link>
        </div>
      </div>
    </div>
  )
}
