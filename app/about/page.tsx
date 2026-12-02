import type { Metadata } from 'next'
import Image from 'next/image'
import { SectionHeading } from '@/components/site/section-heading'
import { Reveal } from '@/components/motion/reveal'
import { CountUpNumber } from '@/components/motion/count-up'
import { r2Url } from '@/lib/media-r2'
import { scaleStats, workshops } from '@/lib/site'
import { getTenantSettingsData } from '@/lib/data-loader'
import { getSiteContentSafe, siteContentMetadata } from '@/lib/site-content/site-content'

export async function generateMetadata(): Promise<Metadata> {
  return siteContentMetadata('/about', 'en', {
    title: 'About',
    description:
      'Jiangsu Yaguang Metal Products Co., Ltd.: precision sheet-metal stamping since 1988, 50,000 m² campus, 600 workers, 300+ presses & machines, and 6 branch divisions.',
  })
}

export default async function AboutPage() {
  const [settings, snapshot] = await Promise.all([getTenantSettingsData(), getSiteContentSafe('en')])
  const branches = settings.branches
  const equipmentItems = settings.equipment

  const body = (
    <div className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-[1320px] px-5 lg:px-8">
        <SectionHeading
          as="h1"
          eyebrow="About Yaguang"
          title="Stamping metal for appliance makers since 1988."
          description="Jiangsu Yaguang Metal Products Co., Ltd. is a precision sheet-metal stamping and appliance hardware manufacturer headquartered in Jiangyan District, Taizhou, Jiangsu."
        />

        <div className="relative mt-14 aspect-[16/8] overflow-hidden rounded-lg border border-hairline bg-white">
          <Image
            src={r2Url('equipment/robotic-stamping-cell.jpg')}
            alt="Robot-assisted stamping press line on the Yaguang factory floor"
            fill
            priority
            sizes="(min-width:1320px) 1280px, 100vw"
            className="object-cover"
          />
        </div>

        <Reveal>
          <dl className="mt-12 grid grid-cols-2 border-t border-hairline lg:grid-cols-5">
            {scaleStats.map((s) => (
              <div key={s.label} className="border-b border-hairline py-6 pr-4 lg:border-b-0">
                <dd className="font-mono text-4xl font-medium tracking-tight">
                  <CountUpNumber value={s.value} />
                  {'unit' in s && <span className="ml-1 text-lg text-steel">{s.unit}</span>}
                </dd>
                <dt className="mt-2 text-sm font-medium">{s.label}</dt>
              </div>
            ))}
          </dl>
        </Reveal>

        <div className="mt-24 grid gap-14 lg:grid-cols-2 lg:gap-24">
          <section aria-labelledby="story">
            <h2 id="story" className="text-2xl font-semibold tracking-tight">Our story & systems</h2>
            <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-steel">
              <p>
                Founded in 1988, Jiangsu Yaguang Metal Products Co., Ltd. grew from a precision stamping operation into a vertically integrated appliance hardware group occupying 50,000 m² with 600 employees and over 20 R&D engineers.
              </p>
              <p>
                Every process—from steel coil slitting and leveling to progressive die stamping on 200T–630T lines, automated roll-forming, electrostatic powder coating, and inspection—operates under end-to-end ERP traceability and 6S floor discipline aligned with ISO 9001, ISO 14001, and IATF 16949 management systems.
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

        <section aria-labelledby="network" className="mt-24">
          <h2 id="network" className="text-2xl font-semibold tracking-tight">Six affiliated plants & logistics divisions</h2>
          <p className="mt-2 text-sm text-steel">Strategically positioned across Jiangsu, Zhejiang, and Shandong to serve Tier-1 appliance production lines JIT.</p>
          <ul className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {branches.map((p) => (
              <li key={p.name} className="overflow-hidden rounded-lg border border-hairline bg-white">
                <div className="relative aspect-[16/10] w-full bg-white">
                  <Image
                    src={p.image}
                    alt={p.name}
                    fill
                    sizes="(min-width:1024px) 400px, 48vw"
                    className={p.image.includes('hq-gate') ? 'object-cover object-left' : 'object-cover'}
                  />
                </div>
                <div className="border-t border-hairline p-4">
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.12em]">
                    <span className="text-brand">{p.kind}</span>
                    <span className="text-steel">{p.place}</span>
                  </div>
                  <h3 className="mt-1.5 text-base font-semibold text-ink">{p.name}</h3>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="equipment" className="mt-24">
          <h2 id="equipment" className="text-2xl font-semibold tracking-tight">Core machinery & automated lines</h2>
          <p className="mt-2 text-sm text-steel">Over 300 metalworking presses, roll-forming lines, robotic transfer cells, and automated powder-coating systems.</p>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {equipmentItems.map((e) => (
              <li key={e.title} className="overflow-hidden rounded-lg border border-hairline bg-white">
                <div className="relative aspect-[4/3] w-full bg-white">
                  <Image src={e.image} alt={e.title} fill sizes="(min-width:1024px) 300px, 48vw" className="object-cover" />
                </div>
                <div className="border-t border-hairline px-3.5 py-3">
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-brand">{e.group}</p>
                  <p className="mt-1 text-sm font-medium text-ink">{e.title}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )

  return snapshot ? <div data-hq-content-version={snapshot.version}>{body}</div> : body
}
