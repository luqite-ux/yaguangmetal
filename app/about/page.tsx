import type { Metadata } from 'next'
import Image from 'next/image'
import { SectionHeading } from '@/components/site/section-heading'
import { equipment, plants, scaleStats, workshops } from '@/lib/site'

export const metadata: Metadata = {
  title: 'About',
  description:
    'Jiangsu Yaguang Metal Products: precision sheet-metal stamping since 1988, with a 50,000 m² campus, 600 workers and six affiliated plants.',
}

export default function AboutPage() {
  return (
    <div className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-[1320px] px-5 lg:px-8">
        <SectionHeading
          as="h1"
          eyebrow="About Yaguang"
          title="Stamping metal for appliance makers since 1988."
          description="Jiangsu Yaguang Metal Products Co., Ltd. is a precision sheet-metal stamping and appliance hardware manufacturer based in Taizhou, Jiangsu."
        />

        <div className="relative mt-14 aspect-[16/8] overflow-hidden rounded-lg border border-hairline">
          <Image
            src="/images/factory/robotic-stamping-line.png"
            alt="Robot-assisted stamping press line on the Yaguang factory floor"
            fill
            priority
            sizes="(min-width:1320px) 1280px, 100vw"
            className="object-cover"
          />
        </div>

        <dl className="mt-12 grid grid-cols-2 border-t border-hairline lg:grid-cols-5">
          {scaleStats.map((s) => (
            <div key={s.label} className="border-b border-hairline py-6 pr-4 lg:border-b-0">
              <dd className="font-mono text-4xl font-medium tracking-tight">
                {s.value}
                {'unit' in s && <span className="ml-1 text-lg text-steel">{s.unit}</span>}
              </dd>
              <dt className="mt-2 text-sm font-medium">{s.label}</dt>
            </div>
          ))}
        </dl>

        <div className="mt-24 grid gap-14 lg:grid-cols-2 lg:gap-24">
          <section aria-labelledby="story">
            <h2 id="story" className="text-2xl font-semibold tracking-tight">Our story</h2>
            <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-steel">
              <p>
                Founded in 1988, Yaguang grew from a regional stamping shop into a vertically integrated supplier
                for refrigerator and air-conditioner programs. Today 600 workers and more than 20 R&D engineers
                operate over 300 metal processing machines on a 50,000 m² campus.
              </p>
              <p>
                We slit and level our own coil, build our own dies, stamp on 200T–630T presses and finish parts in our
                own powder-coating workshop, so one team is accountable for each part from steel coil to dispatch.
              </p>
            </div>
          </section>
          <section aria-labelledby="workshops">
            <h2 id="workshops" className="text-2xl font-semibold tracking-tight">Workshops</h2>
            <ul className="mt-5 divide-y divide-hairline border-y border-hairline">
              {workshops.map((w) => (
                <li key={w.label} className="flex items-baseline gap-5 py-4">
                  <span className="font-mono text-2xl font-medium text-brand">{w.count}</span>
                  <span className="text-[15px]">
                    <span className="font-medium">{w.label}</span>
                    <span className="block text-sm text-steel">{w.detail}</span>
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="mt-24 grid gap-14 lg:grid-cols-2 lg:gap-24">
          <section aria-labelledby="network">
            <h2 id="network" className="text-2xl font-semibold tracking-tight">Six affiliated plants</h2>
            <ul className="mt-5 divide-y divide-hairline border-y border-hairline">
              {plants.map((p) => (
                <li key={p.name} className="flex items-baseline justify-between gap-4 py-3.5 text-[15px]">
                  <span className="font-medium">{p.name}</span>
                  <span className="font-mono text-xs uppercase tracking-[0.1em] text-steel">{p.kind}</span>
                </li>
              ))}
            </ul>
          </section>
          <section aria-labelledby="equipment">
            <h2 id="equipment" className="text-2xl font-semibold tracking-tight">Core equipment</h2>
            <ul className="mt-5 grid sm:grid-cols-2">
              {equipment.map((e) => (
                <li key={e} className="border-t border-hairline py-4 pr-4 text-sm">{e}</li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  )
}
