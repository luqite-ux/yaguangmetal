import type { Metadata } from 'next'
import Image from 'next/image'
import { CertificateGallery } from '@/components/quality/certificate-gallery'
import { SectionHeading } from '@/components/site/section-heading'
import { r2Url } from '@/lib/media-r2'
import { getTenantSettingsData } from '@/lib/data-loader'
import { getSiteContentSafe, siteContentMetadata } from '@/lib/site-content/site-content'

export async function generateMetadata(): Promise<Metadata> {
  const override = await siteContentMetadata('/quality', 'en')
  return {
    title: 'Quality & Certificates',
    description:
      'ISO 9001, RoHS, national production permits, credit honors, salt-spray testing laboratory, and 17 verified supplier certificates.',
    ...override,
  }
}

const checkpoints = [
  { step: '01', title: 'Incoming coil verification', body: 'Material grade, gauge and surface condition checked before slitting and leveling.' },
  { step: '02', title: 'First-article inspection', body: 'Dimensions measured via 2D optical projector and gauges before production release.' },
  { step: '03', title: 'In-process sampling', body: 'Press-side checks on holes, flanges, weld strength, and flatness at set intervals.' },
  { step: '04', title: 'Coating & salt-spray testing', body: 'Film thickness (QNix), gloss, and salt fog resistance verified inside our testing center.' },
  { step: '05', title: 'Outgoing quality verification', body: 'Golden sealed sample comparison and lot audit prior to packing and dispatch.' },
]

export default async function QualityPage() {
  const [settings, snapshot] = await Promise.all([getTenantSettingsData(), getSiteContentSafe('en')])
  const certificates = settings.certificates
  const qcItems = settings.qcGallery

  const body = (
    <div className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-[1320px] px-5 lg:px-8">
        <SectionHeading
          as="h1"
          eyebrow="Quality & certificates"
          title="ISO 9001 & RoHS verified stamping quality."
          description="Full-process ERP quality traceability, in-house environmental & optical metrology testing, and 17 individually verified certificates and OEM supplier honors."
        />

        <div className="mt-16 grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <div className="relative aspect-[2/1] overflow-hidden rounded-lg border border-hairline">
            <Image
              src={r2Url('quality/salt-spray-lab.jpg')}
              alt="Salt-spray corrosion testing laboratory with glazed inspection windows"
              fill
              sizes="(min-width:1024px) 700px, 100vw"
              className="object-cover object-[50%_88%]"
            />
          </div>
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">Dedicated testing center & laboratory metrology</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-steel">
              Coated and galvanized parts undergo salt-spray exposure, 2D optical projection, thermal cycling, tensile load verification, and sealed-sample auditing prior to batch release.
            </p>
            <dl className="mt-8 grid grid-cols-2 border-t border-hairline">
              <div className="border-b border-hairline py-4 pr-4">
                <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-steel">Tolerance</dt>
                <dd className="mt-1 font-mono text-lg">±0.2–0.3 mm</dd>
              </div>
              <div className="border-b border-l border-hairline py-4 pl-6">
                <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-steel">Registered Standards</dt>
                <dd className="mt-1 font-mono text-lg">ISO 9001 · RoHS</dd>
              </div>
            </dl>
          </div>
        </div>

        <section aria-labelledby="checkpoints" className="mt-24">
          <h2 id="checkpoints" className="text-2xl font-semibold tracking-tight">
            Five inspection checkpoints
          </h2>
          <ol className="mt-8 grid border-t border-hairline md:grid-cols-5">
            {checkpoints.map((c) => (
              <li key={c.step} className="border-b border-hairline py-6 md:border-b-0 md:border-l md:px-5 md:first:border-l-0 md:first:pl-0">
                <span className="font-mono text-xs text-brand">{c.step}</span>
                <h3 className="mt-2 text-[15px] font-semibold leading-snug">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-steel">{c.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="qc-lab" className="mt-24">
          <h2 id="qc-lab" className="text-2xl font-semibold tracking-tight">
            Inspection laboratory & metrology equipment
          </h2>
          <p className="mt-2 text-sm text-steel">Actual equipment inside Yaguang’s quality control and testing center.</p>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {qcItems.map((item) => (
              <li key={item.title} className="overflow-hidden rounded-lg border border-hairline bg-white">
                <div className="relative aspect-[4/3] w-full bg-white">
                  <Image src={item.image} alt={item.title} fill sizes="(min-width:1024px) 240px, 48vw" className="object-cover" />
                </div>
                <p className="border-t border-hairline px-3 py-2.5 text-xs font-medium text-ink">{item.title}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="all-certs" className="mt-24">
          <h2 id="all-certs" className="text-2xl font-semibold tracking-tight">
            All {certificates.length} Certificates & Partner Honors
          </h2>
          <p className="mt-2 text-sm text-steel">Every certificate, production license, credit plaque, and OEM supplier award displayed individually. Select any card to enlarge.</p>
          <CertificateGallery items={certificates} showFilters className="mt-10" />
        </section>
      </div>
    </div>
  )

  return snapshot ? <div data-hq-content-version={snapshot.version}>{body}</div> : body
}
