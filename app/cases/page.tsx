import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { SectionHeading } from '@/components/site/section-heading'
import { oemCases } from '@/lib/cases'

export const metadata: Metadata = {
  title: 'OEM Cases',
  description:
    'Cooperative OEM programs with LG Electronics, Haier, Hisense, Midea, Samsung, Aucma, Sanyo and Frestech.',
}

export default function CasesPage() {
  return (
    <div className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-[1320px] px-5 lg:px-8">
        <SectionHeading
          as="h1"
          eyebrow="OEM cases"
          title="Programs built with the world's appliance leaders."
          description="Eight cooperative Tier-1 OEM relationships spanning refrigerators and air conditioners, supplied from our Taizhou, Huzhou and Yangzhou plants."
        />

        <ul className="mt-16 border-t border-hairline">
          {oemCases.map((c, i) => (
            <li
              key={c.id}
              className="grid gap-4 border-b border-hairline py-8 md:grid-cols-[80px_1.2fr_1.5fr] md:items-baseline md:gap-8"
            >
              <span className="font-mono text-xs text-slate-400">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h2 className="text-3xl font-semibold tracking-tight">{c.name}</h2>
                <p className="mt-1 font-mono text-xs uppercase tracking-[0.12em] text-steel">{c.sector}</p>
              </div>
              <ul className="space-y-1.5 text-[15px] text-steel">
                {c.programs.map((p) => (
                  <li key={p} className="flex gap-3">
                    <span aria-hidden className="mt-2.5 h-px w-4 shrink-0 bg-brand" />
                    {p}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>

        <div className="mt-16 grid gap-8 rounded-lg border border-hairline p-8 lg:grid-cols-[1fr_auto] lg:items-center lg:p-10">
          <div>
            <h2 className="text-xl font-semibold tracking-tight">Annual supply scale</h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-steel">
              Annual supply volumes per program are confidential. We share them under NDA with qualified buyers at
              the quotation stage, together with capacity planning for your launch.
            </p>
          </div>
          <Link
            href="#rfq-form"
            className="inline-flex h-12 items-center gap-2 rounded-full bg-ink px-7 text-sm font-medium text-white hover:bg-brand"
          >
            Request Quote <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </div>
    </div>
  )
}
