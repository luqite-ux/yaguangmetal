import type { Metadata } from 'next'
import { Mail, MapPin, Phone } from 'lucide-react'
import { SectionHeading } from '@/components/site/section-heading'
import { company } from '@/lib/site'
import { getTenantSettingsData } from '@/lib/data-loader'
import { getSiteContentSafe, siteContentMetadata } from '@/lib/site-content/site-content'

export async function generateMetadata(): Promise<Metadata> {
  const override = await siteContentMetadata('/contact', 'en')
  return {
    title: 'Contact',
    description: 'Contact Jiangsu Yaguang Metal Products Co., Ltd. in Taizhou, Jiangsu for OEM stamping quotations.',
    ...override,
  }
}

export default async function ContactPage() {
  const [settings, snapshot] = await Promise.all([getTenantSettingsData(), getSiteContentSafe('en')])
  const items = [
    { icon: Mail, label: 'Email', value: settings.email, href: `mailto:${settings.email}` },
    { icon: Phone, label: 'Telephone / Mobile', value: settings.phone, href: `tel:${settings.phone.replace(/[^+\d]/g, '')}` },
    { icon: MapPin, label: 'Factory address', value: settings.address || company.address },
  ]

  const body = (
    <div className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-[1320px] px-5 lg:px-8">
        <SectionHeading
          as="h1"
          eyebrow="Contact"
          title="Talk to our sales engineering team."
          description="Send drawings, quantities and target finish through the inquiry form below, or reach us directly."
        />
        <ul className="mt-14 grid border-t border-hairline md:grid-cols-3">
          {items.map(({ icon: Icon, label, value, href }) => (
            <li key={label} className="border-b border-hairline py-8 md:border-b-0 md:border-l md:px-8 md:first:border-l-0 md:first:pl-0">
              <Icon className="size-5 text-brand" aria-hidden />
              <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-steel">{label}</p>
              {href ? (
                <a href={href} className="mt-2 block text-lg font-medium hover:text-brand">
                  {value}
                </a>
              ) : (
                <address className="mt-2 text-lg font-medium not-italic leading-snug">{value}</address>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )

  return snapshot ? <div data-hq-content-version={snapshot.version}>{body}</div> : body
}
