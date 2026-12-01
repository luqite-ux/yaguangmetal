import type { Metadata } from 'next'
import Image from 'next/image'
import { CertificateGallery } from '@/components/quality/certificate-gallery'
import { SectionHeading } from '@/components/site/section-heading'
import { certificates } from '@/lib/cases'

export const metadata: Metadata = {
  title: 'Quality & Certificates',
  description:
    'ISO 9001 and RoHS verified stamping quality, salt-spray testing, and partner honors from LG, Samsung, Midea and Frestech.',
}

const checkpoints = [
  { step: '01', title: 'Incoming coil verification', body: 'Material grade, gauge and surface condition checked before slitting and leveling.' },
  { step: '02', title: 'First-article inspection', body: 'Dimensions measured against the drawing before each production run is released.' },
  { step: '03', title: 'In-process sampling', body: 'Press-side checks on holes, flanges and flatness at defined intervals.' },
  { step: '04', title: 'Coating & salt-spray testing', body: 'Finish adhesion and corrosion resistance tested in our salt-spray laboratory.' },
  { step: '05', title: 'Outgoing quality verification', body: 'Order-based technical inspection before packing and dispatch.' },
]

export default function QualityPage() {
  return (
    <div className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-[1320px] px-5 lg:px-8">
        <SectionHeading
          as="h1"
          eyebrow="Quality & certificates"
          title="ISO 9001 & RoHS verified stamping quality."
          description="Management-system certification, in-house corrosion testing and order-based outgoing inspection."
        />

        <div className="mt-16 grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <div className="relative aspect-[2/1] overflow-hidden rounded-lg border border-hairline">
            <Image
              src="/images/quality/salt-spray-lab.jpg"
              alt="Salt-spray corrosion testing laboratory with glazed inspection windows"
              fill
              sizes="(min-width:1024px) 700px, 100vw"
              className="object-cover object-[50%_88%]"
            />
          </div>
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">In-house salt-spray laboratory</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-steel">
              Coated and galvanized parts are exposed to controlled salt fog so finish performance is verified
              before shipment rather than assumed.
            </p>
            <dl className="mt-8 grid grid-cols-2 border-t border-hairline">
              <div className="border-b border-hairline py-4 pr-4">
                <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-steel">Tolerance</dt>
                <dd className="mt-1 font-mono text-lg">±0.2–0.3 mm</dd>
              </div>
              <div className="border-b border-l border-hairline py-4 pl-6">
                <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-steel">Standards</dt>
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

        <section aria-labelledby="all-certs" className="mt-24">
          <h2 id="all-certs" className="text-2xl font-semibold tracking-tight">
            Certificates & partner honors
          </h2>
          <p className="mt-2 text-sm text-steel">Select any card to open it at full size.</p>
          <CertificateGallery items={certificates} className="mt-10" />
        </section>
      </div>
    </div>
  )
}
