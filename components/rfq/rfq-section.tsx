import { Mail, MapPin, Phone } from 'lucide-react'
import { company } from '@/lib/site'
import { RfqForm } from './rfq-form'

export function RfqSection() {
  return (
    <section id="rfq-form" data-section-id="rfq-conversion" className="border-t border-hairline bg-white py-20 lg:py-28" aria-labelledby="rfq-title">
      <div className="mx-auto grid max-w-[1320px] gap-14 px-5 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:px-8">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-brand">Request for quotation</p>
          <h2 id="rfq-title" className="mt-4 text-balance text-4xl font-semibold leading-[1.08] tracking-tight lg:text-5xl">
            Send us your drawing or configuration.
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-steel">
            Share part specifications, sheet thickness, finish and annual volume. Our engineering team replies with
            tooling feasibility and a priced offer.
          </p>

          <dl className="mt-10 space-y-5 border-t border-hairline pt-8 text-sm">
            <div className="flex gap-4">
              <Mail className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden />
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-steel">Email</dt>
                <dd className="mt-1">
                  <a href={`mailto:${company.email}`} className="font-medium hover:text-brand">
                    {company.email}
                  </a>
                </dd>
              </div>
            </div>
            <div className="flex gap-4">
              <Phone className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden />
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-steel">Telephone / Mobile</dt>
                <dd className="mt-1">
                  <a href={company.phoneHref} className="font-mono font-medium hover:text-brand">
                    {company.phone}
                  </a>
                </dd>
              </div>
            </div>
            <div className="flex gap-4">
              <MapPin className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden />
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-steel">Factory address</dt>
                <dd className="mt-1 max-w-xs leading-relaxed text-steel">{company.address}</dd>
              </div>
            </div>
          </dl>
        </div>

        <RfqForm />
      </div>
    </section>
  )
}
