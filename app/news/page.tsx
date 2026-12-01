import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Newspaper } from 'lucide-react'
import { SectionHeading } from '@/components/site/section-heading'

export const metadata: Metadata = {
  title: 'News',
  description: 'Technical stamping guides, metallurgy updates, and verified announcements from Jiangsu Yaguang Metal Products Co., Ltd.',
}

export default function NewsPage() {
  return (
    <div className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-[1320px] px-5 lg:px-8">
        <SectionHeading
          as="h1"
          eyebrow="News"
          title="Engineering updates & technical dispatches."
          description="Official capability announcements, stamping process guides, and quality updates published from our verified company portal."
        />

        <div className="mt-16 rounded-xl border border-hairline bg-white p-10 text-center sm:p-16">
          <div className="mx-auto flex size-12 items-center justify-center rounded-full border border-hairline text-steel">
            <Newspaper className="size-5" aria-hidden />
          </div>
          <h2 className="mt-5 text-xl font-semibold tracking-tight text-ink">No technical bulletins published yet</h2>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-steel">
            Published articles from the enterprise portal will appear here automatically. In the meantime, browse our 20 canonical metal stamping assemblies or request capability specifications directly.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/products"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-ink px-6 text-sm font-medium text-ink transition-colors hover:bg-ink hover:text-white"
            >
              Browse Products <ArrowRight className="size-4" aria-hidden />
            </Link>
            <a
              href="#rfq-form"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-brand px-6 text-sm font-medium text-white transition-colors hover:bg-brand-dark"
            >
              Request Technical Brief
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
