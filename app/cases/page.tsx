import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { SectionHeading } from '@/components/site/section-heading'
import { Reveal } from '@/components/motion/reveal'
import { CountUpNumber } from '@/components/motion/count-up'
import { getTenantSettingsData } from '@/lib/data-loader'
import { getSiteContentSafe, siteContentMetadata } from '@/lib/site-content/site-content'

export async function generateMetadata(): Promise<Metadata> {
  return siteContentMetadata('/cases', 'en', {
    title: 'OEM Cases',
    description:
      'Cooperative OEM production programs with Haier, LG Electronics, Hisense, Midea, Samsung, Aucma, Sanyo, and Frestech across Taizhou, Huzhou, and Yangzhou plants.',
  })
}

export default async function CasesPage() {
  const [settings, snapshot] = await Promise.all([getTenantSettingsData(), getSiteContentSafe('en')])
  const cases = settings.cases

  const content = (
    <div className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-[1320px] px-5 lg:px-8">
        <SectionHeading
          as="h1"
          eyebrow="OEM cases"
          title="Programs built with global appliance leaders."
          description="Multi-plant OEM metal stamping cooperation spanning Haier (54% supply share), LG Electronics (30%+), Hisense (40% combined), Midea, Samsung, Sanyo, Frestech, and Aucma."
        />

        <Reveal>
          <dl className="mt-14 grid grid-cols-2 border-y border-hairline sm:grid-cols-4">
            {[
              ['54%', 'Haier Procurement Share', 'RMB 190M annual supply'],
              ['30%+', 'LG Procurement Share', 'RMB 240M + 10M annual supply'],
              ['40%', 'Hisense Combined Share', 'RMB 80M Huzhou AC + RMB 60M Yangzhou'],
              ['3%', 'Aucma Share', 'RMB 10M annual cold-chain hardware'],
            ].map(([stat, label, note], i) => (
              <div key={label} className={`py-6 ${i > 0 ? 'sm:border-l sm:border-hairline sm:pl-6' : 'pr-4'}`}>
                <dd className="font-mono text-3xl font-semibold tracking-tight text-brand lg:text-4xl">
                  <CountUpNumber value={stat} />
                </dd>
                <dt className="mt-2 text-sm font-medium text-ink">{label}</dt>
                <p className="mt-0.5 text-xs text-steel">{note}</p>
              </div>
            ))}
          </dl>
        </Reveal>

        <ul className="mt-16 divide-y divide-hairline border-b border-hairline">
          {cases.map((c, i) => (
            <li key={c.id} className="py-12 first:pt-0">
              <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-14">
                <div>
                  <div className="flex items-center gap-3 font-mono text-xs">
                    <span className="text-steel">{String(i + 1).padStart(2, '0')}</span>
                    <span className="text-brand">{c.shareBadge}</span>
                  </div>
                  <h2 className="mt-2 text-3xl font-semibold tracking-tight text-ink">{c.name}</h2>
                  <p className="mt-1 font-mono text-xs uppercase tracking-[0.12em] text-steel">{c.sector}</p>
                  <p className="mt-4 text-[15px] leading-relaxed text-steel">{c.summary}</p>
                  <ul className="mt-5 space-y-2 text-sm text-ink">
                    {c.programs.map((p) => (
                      <li key={p} className="flex gap-3">
                        <span aria-hidden className="mt-2.5 h-px w-4 shrink-0 bg-brand" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {c.gallery.length > 0 && (
                  <div className="grid gap-4 sm:grid-cols-2">
                    {c.gallery.slice(0, 4).map((g) => (
                      <figure key={g.imageUrl} className="overflow-hidden rounded-lg border border-hairline bg-white p-3">
                        <div className="relative aspect-[16/10] w-full">
                          <Image
                            src={g.imageUrl}
                            alt={g.title}
                            fill
                            sizes="(min-width:1024px) 320px, (min-width:640px) 45vw, 100vw"
                            className="object-contain"
                          />
                        </div>
                        <figcaption className="mt-2.5 border-t border-hairline pt-2 font-mono text-[11px] text-steel">
                          {g.title}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                )}
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-16 grid gap-8 rounded-lg border border-hairline p-8 lg:grid-cols-[1fr_auto] lg:items-center lg:p-10">
          <div>
            <h2 className="text-xl font-semibold tracking-tight">Plan your Tier-1 OEM stamping capacity</h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-steel">
              Share your target annual volume, bill of materials, and regional delivery hub to receive tooling timelines across our Taizhou, Huzhou, Yangzhou, and Qingdao operations.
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

  return snapshot ? <div data-hq-content-version={snapshot.version}>{content}</div> : content
}
