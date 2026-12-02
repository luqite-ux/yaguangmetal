import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, CheckCircle2, Layers } from 'lucide-react'
import { SectionHeading } from '@/components/site/section-heading'
import { Reveal } from '@/components/motion/reveal'
import { CountUpNumber } from '@/components/motion/count-up'
import { r2Url } from '@/lib/media-r2'
import { equipment, faqEntries, plants, scaleStats, workshops, type FaqEntry } from '@/lib/site'
import { products as defaultProducts, productsInSeries, series as defaultSeries, type Product, type Series } from '@/lib/products'
import { certificates as defaultCerts, oemCases as defaultCases, type Certificate, type OemCase } from '@/lib/cases'
import { CertificateGallery } from '@/components/quality/certificate-gallery'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'

export function StatsBand() {
  return (
    <section id="manufacturing-footprint" aria-labelledby="scale-title" className="border-b border-hairline bg-white py-20 lg:py-28">
      <Reveal className="mx-auto max-w-[1320px] px-5 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-brand">Verified company scale</p>
            <h2 id="scale-title" className="mt-4 text-balance text-4xl font-semibold leading-[1.06] tracking-tight lg:text-5xl">
              Three decades of stamping, one connected campus.
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-steel">
              Coil slitting, die building, press stamping and powder coating run under one management system, so lead times and quality stay in one hand.
            </p>
            <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-lg border border-hairline bg-white">
              <Image
                src={r2Url('equipment/robotic-stamping-cell.jpg')}
                alt="Automated stamping press line with robotic arms on the Yaguang factory floor"
                fill
                sizes="(min-width:1024px) 520px, 100vw"
                className="object-cover"
              />
            </div>
          </div>

          <div>
            <dl className="grid grid-cols-2 border-t border-hairline">
              {scaleStats.map((s, i) => (
                <div
                  key={s.label}
                  className={`border-b border-hairline py-7 ${i % 2 === 0 ? 'pr-6' : 'border-l pl-6 sm:pl-8'} ${
                    i === scaleStats.length - 1 ? 'col-span-2 !border-l-0 !pl-0' : ''
                  }`}
                >
                  <dd className="font-mono text-4xl font-medium tracking-tight sm:text-5xl lg:text-6xl">
                    <CountUpNumber value={s.value} />
                    {'unit' in s && <span className="ml-1 text-2xl text-steel">{s.unit}</span>}
                  </dd>
                  <dt className="mt-3 text-sm font-medium">{s.label}</dt>
                  <p className="mt-1 text-xs leading-relaxed text-steel">{s.note}</p>
                </div>
              ))}
            </dl>
            <ul className="mt-8 grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {workshops.map((w) => (
                <li key={w.label} className="flex items-baseline gap-3 text-sm">
                  <span className="font-mono text-lg font-medium text-brand">
                    <CountUpNumber value={w.count} durationMs={850} />
                  </span>
                  <span>
                    {w.label}
                    <span className="block text-xs text-steel">{w.detail}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
    </section>
  )
}

export function SeriesShowcase({
  seriesList = defaultSeries,
  productList = defaultProducts,
}: {
  seriesList?: Series[]
  productList?: Product[]
}) {
  return (
    <section id="featured-products" aria-labelledby="series-title" className="border-b border-hairline bg-white py-20 lg:py-28">
      <Reveal className="mx-auto max-w-[1320px] px-5 lg:px-8">
        <SectionHeading
          eyebrow="Product catalog"
          title="Four series, twenty standard models."
          description="Stamped assemblies for refrigerators and air conditioners, tubular furniture frames and aluminum refrigeration parts."
        >
          <Link href="/products" className="inline-flex items-center gap-2 text-sm font-medium text-brand hover:underline">
            View all products <ArrowRight className="size-4" aria-hidden />
          </Link>
        </SectionHeading>
        <span id="series-title" className="sr-only">
          Product series
        </span>

        <ul className="mt-14 grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-4">
          {seriesList.map((s, i) => {
            const count = productsInSeries(s.id, productList).length
            return (
              <li key={s.id}>
                <Link href={`/products?series=${s.id}`} className="group block">
                  <div className="relative grid aspect-[4/3] place-items-center overflow-hidden rounded-lg border border-hairline bg-white">
                    {s.image ? (
                      <Image
                        src={s.image}
                        alt={s.title}
                        fill
                        sizes="(min-width:1024px) 320px, (min-width:768px) 45vw, 100vw"
                        className="object-contain p-1.5 transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    ) : (
                      <Layers className="size-14 text-neutral-300" strokeWidth={1} aria-hidden />
                    )}
                    <span className="absolute left-3.5 top-3 font-mono text-[11px] text-steel">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-semibold leading-snug tracking-tight group-hover:text-brand">{s.title}</h3>
                  <p className="mt-1 font-mono text-xs text-steel">
                    {count} {count === 1 ? 'model' : 'models'}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-steel">{s.blurb}</p>
                </Link>
              </li>
            )
          })}
        </ul>
      </Reveal>
    </section>
  )
}

export function CapabilityBand() {
  return (
    <section id="production-network" aria-labelledby="plants-title" className="border-b border-hairline bg-white py-20 lg:py-28">
      <Reveal className="mx-auto grid max-w-[1320px] gap-14 px-5 lg:grid-cols-2 lg:gap-24 lg:px-8">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-brand">Production network</p>
          <h2 id="plants-title" className="mt-4 text-balance text-4xl font-semibold leading-[1.06] tracking-tight lg:text-5xl">
            Six affiliated plants close to our customers.
          </h2>
          <ul className="mt-10 divide-y divide-hairline border-y border-hairline">
            {plants.map((p, i) => (
              <li key={p.name} className="flex items-baseline gap-5 py-4">
                <span className="font-mono text-xs text-steel">{String(i + 1).padStart(2, '0')}</span>
                <span className="flex-1 text-[15px] font-medium">{p.name}</span>
                <span className="hidden font-mono text-xs uppercase tracking-[0.1em] text-steel sm:block">{p.kind}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-brand">Campus & equipment</p>
          <h3 className="mt-4 text-2xl font-semibold tracking-tight">300+ metal processing machines across Jiangsu & Shandong.</h3>
          <div className="relative mt-6 aspect-[2/1] overflow-hidden rounded-lg border border-hairline bg-white">
            <Image
              src={r2Url('company/hq-gate.jpg')}
              alt="Jiangsu Yaguang Metal Products headquarters manufacturing campus gate"
              fill
              sizes="(min-width:1024px) 580px, 100vw"
              className="object-cover object-left"
            />
          </div>
          <ul className="mt-6 grid gap-x-8 sm:grid-cols-2">
            {equipment.map((e) => (
              <li key={e} className="border-t border-hairline py-3.5 text-sm">
                {e}
              </li>
            ))}
          </ul>
          <Link href="/about" className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-brand hover:underline">
            About Yaguang <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </Reveal>
    </section>
  )
}

export function ToolingMetrologyBand() {
  return (
    <section id="tooling-qc-metrology" aria-labelledby="metrology-title" className="border-b border-hairline bg-white py-20 lg:py-28">
      <Reveal className="mx-auto grid max-w-[1320px] items-center gap-12 px-5 lg:grid-cols-[1.05fr_1fr] lg:gap-20 lg:px-8">
        <div className="relative aspect-[16/10] overflow-hidden rounded-lg border border-hairline bg-white">
          <Image
            src={r2Url('company/mold-workshop.jpg')}
            alt="In-house Yaguang progressive die and mold workshop with overhead crane and tooling stations"
            fill
            sizes="(min-width:1024px) 620px, 100vw"
            className="object-cover object-center"
          />
        </div>
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-brand">Tooling & metrology</p>
          <h2 id="metrology-title" className="mt-4 text-balance text-3xl font-semibold leading-[1.08] tracking-tight lg:text-4xl">
            In-house mold building backed by laboratory metrology.
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-steel">
            Every new stamping program starts inside our dedicated die workshop and passes through first-article verification, optical measurement, and salt-spray coating validation prior to batch dispatch.
          </p>
          <ul className="mt-8 grid gap-4 border-t border-hairline pt-6 sm:grid-cols-2">
            {[
              ['±0.2–0.3 mm', 'Dimensional tolerance held across stamping runs'],
              ['20+ Engineers', 'CAD/DFM tooling and progressive die specialists'],
              ['6S Disciplined Floor', 'Dedicated inspection & salt-spray corrosion chambers'],
              ['Order-Based Audit', 'Outgoing lot verification tailored to each specification'],
            ].map(([metric, note]) => (
              <li key={metric} className="space-y-1">
                <p className="font-mono text-base font-semibold text-ink">{metric}</p>
                <p className="text-xs leading-relaxed text-steel">{note}</p>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  )
}

export function CasesPreview({ cases = defaultCases }: { cases?: OemCase[] }) {
  return (
    <section id="oem-case-programs" aria-labelledby="cases-title" className="border-b border-hairline bg-white py-20 lg:py-28">
      <Reveal className="mx-auto max-w-[1320px] px-5 lg:px-8">
        <SectionHeading
          eyebrow="OEM cases"
          title="Trusted by Tier-1 appliance brands."
          description="Long-term cooperative programs with global refrigerator and HVAC manufacturers, supported by verified supply-share milestones."
        >
          <Link href="/cases" className="inline-flex items-center gap-2 text-sm font-medium text-brand hover:underline">
            All OEM programs & assemblies <ArrowRight className="size-4" aria-hidden />
          </Link>
        </SectionHeading>
        <span id="cases-title" className="sr-only">
          OEM programs
        </span>
        <ul className="mt-14 grid border-t border-hairline sm:grid-cols-2 lg:grid-cols-3">
          {cases.map((c) => (
            <li
              key={c.id}
              className="flex flex-col border-b border-hairline py-8 sm:pr-6 lg:[&:not(:nth-child(3n+1))]:border-l lg:[&:not(:nth-child(3n+1))]:pl-6"
            >
              <div className="flex items-baseline justify-between gap-2">
                <p className="text-2xl font-semibold tracking-tight lg:text-3xl">{c.name}</p>
              </div>
              <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.12em] text-brand">{c.shareBadge}</p>
              <p className="mt-1 font-mono text-xs uppercase tracking-[0.08em] text-steel">{c.sector}</p>
              <p className="mt-3 text-sm leading-relaxed text-steel">{c.summary}</p>
              {c.gallery[0] && (
                <div className="relative mt-5 aspect-[16/9] overflow-hidden rounded-md border border-hairline bg-white">
                  <Image
                    src={c.gallery[0].imageUrl}
                    alt={c.gallery[0].title}
                    fill
                    sizes="(min-width:1024px) 380px, (min-width:640px) 45vw, 100vw"
                    className="object-contain p-3"
                  />
                </div>
              )}
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  )
}

export function CertificatesBand({ certs = defaultCerts }: { certs?: Certificate[] }) {
  return (
    <section id="certificates-trust" aria-labelledby="certs-title" className="border-b border-hairline bg-white py-20 lg:py-28">
      <Reveal className="mx-auto max-w-[1320px] px-5 lg:px-8">
        <SectionHeading
          eyebrow="Quality & certificates"
          title="Certified systems and partner honors."
          description={`All ${certs.length} registered quality certificates, production licenses, and OEM supplier awards are individually inspectable.`}
        >
          <Link href="/quality" className="inline-flex items-center gap-2 text-sm font-medium text-brand hover:underline">
            View all {certs.length} certificates <ArrowRight className="size-4" aria-hidden />
          </Link>
        </SectionHeading>
        <span id="certs-title" className="sr-only">
          Certificates
        </span>
        <CertificateGallery items={certs.slice(0, 8)} className="mt-12" />
      </Reveal>
    </section>
  )
}

const workflowSteps = [
  { step: '01', title: 'Drawing & DFM Review', detail: 'Submit 2D/3D CAD files or part samples; engineers verify gauge, tonnage fitment, and die complexity.' },
  { step: '02', title: 'Progressive Die Build', detail: 'In-house tooling shop builds and trialing dies with first-article dimensional inspection.' },
  { step: '03', title: '30-Day Sample Validation', detail: 'Pre-production sample batch for client fitment verification and coating checks (tooling arrangements transparent per project).' },
  { step: '04', title: '30-Day Batch Dispatch', detail: 'Automated 200T–630T stamping, electrostatic coating, outgoing inspection, and scheduled delivery from 500 pcs MOQ.' },
]

export function WorkflowFaqBand({ faqs = faqEntries.slice(0, 4) }: { faqs?: FaqEntry[] }) {
  return (
    <section id="oem-workflow-faq" aria-labelledby="workflow-title" className="bg-white py-20 lg:py-28">
      <Reveal className="mx-auto max-w-[1320px] px-5 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-brand">Cooperation process</p>
            <h2 id="workflow-title" className="mt-4 text-balance text-3xl font-semibold leading-[1.08] tracking-tight lg:text-4xl">
              Four structured stages from CAD drawing to scheduled supply.
            </h2>
            <ol className="mt-8 space-y-6 border-t border-hairline pt-8">
              {workflowSteps.map((s) => (
                <li key={s.step} className="flex gap-4">
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full border border-hairline bg-white font-mono text-[11px] font-semibold text-ink">
                    {s.step}
                  </span>
                  <div>
                    <h3 className="text-[15px] font-semibold text-ink">{s.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-steel">{s.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-brand">Procurement FAQ</p>
                <h3 className="mt-4 text-2xl font-semibold tracking-tight">Key sourcing questions.</h3>
              </div>
              <Link href="/faq" className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-brand hover:underline">
                All FAQs <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
            <Accordion type="single" collapsible className="mt-8 border-t border-hairline">
              {faqs.map((f, idx) => (
                <AccordionItem key={f.q} value={`home-faq-${idx}`} className="border-hairline">
                  <AccordionTrigger className="py-4 text-left text-[15px] font-medium hover:no-underline">
                    <span className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-brand/80" aria-hidden />
                      <span>{f.q}</span>
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="pl-6.5 text-sm leading-relaxed text-steel">{f.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
